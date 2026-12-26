/**
 * Speed to Lead: answers a new enquiry by email within seconds and tells the team what it
 * sent. Runs only when SPEED_TO_LEAD is "on". The AI's text is checked before it is sent,
 * and the standard text goes out when the AI fails.
 */
import {
  business,
  detectLanguage,
  draftInput,
  draftInstructions,
  draftSchema,
  handledMail,
  readDraft,
  replyMail,
  templateDraft,
  type AgentLead,
  type Draft,
  type Language,
} from './_agent.js';
import { withoutContactDetails } from './_privacy.js';
import { sendEmail, sendTelegram } from './_send.js';

const API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';
export const FROM = `${business.name} <website@vysonai.com>`;

/** Links in emails from a preview deployment lead back to that preview. */
export const siteUrl = () =>
  process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : business.site;

export const agentIsOn = () => process.env.SPEED_TO_LEAD === 'on';

async function writeDraft(lead: AgentLead, language: Language): Promise<Draft | undefined> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return undefined;
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: draftInstructions(language) }] },
        contents: [{ role: 'user', parts: [{ text: draftInput(lead, withoutContactDetails) }] }],
        generationConfig: {
          maxOutputTokens: 1500,
          responseMimeType: 'application/json',
          responseSchema: draftSchema,
        },
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      console.error(`Speed to Lead: Gemini failed with ${response.status}`);
      return undefined;
    }
    const parts: { text?: string; thought?: boolean }[] =
      (await response.json()).candidates?.[0]?.content?.parts ?? [];
    const draft = readDraft(parts.filter((part) => !part.thought).map((part) => part.text ?? '').join(''));
    if (!draft) console.error('Speed to Lead: the AI reply did not pass the checks');
    return draft;
  } catch {
    console.error('Speed to Lead: Gemini could not be reached');
    return undefined;
  }
}

export async function replyToLead(options: {
  lead: AgentLead;
  bookingUrl: string;
  /** False where the visitor's words may not go to the free plan of Gemini. */
  useAi: boolean;
  receivedAt: number;
}): Promise<void> {
  const { lead, bookingUrl, useAi, receivedAt } = options;
  const language = detectLanguage(lead.message);
  const draft = (useAi && (await writeDraft(lead, language))) || templateDraft(language);

  let sent = false;
  if (draft.kind === 'customer') {
    const mail = replyMail(lead, draft, language, bookingUrl);
    sent = await sendEmail({ from: FROM, to: lead.email, reply_to: business.email, ...mail }).catch(() => false);
  }
  const seconds = Math.max(1, Math.round((Date.now() - receivedAt) / 1000));
  await tellTeam(lead, handledMail(lead, draft, sent, seconds));
}

export async function tellTeam(
  lead: AgentLead,
  mail: { subject: string; text: string; html: string },
  attachments?: { filename: string; content: string; content_type: string }[],
): Promise<boolean> {
  const results = await Promise.allSettled([
    sendEmail({
      from: FROM,
      to: process.env.LEAD_NOTIFY_EMAIL ?? '',
      reply_to: lead.email,
      ...mail,
      ...(attachments ? { attachments } : {}),
    }),
    sendTelegram(`${mail.subject}\n\n${mail.text}`),
  ]);
  return results.some((result) => result.status === 'fulfilled' && result.value);
}
