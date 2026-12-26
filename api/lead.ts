/**
 * POST /api/lead: delivers a website enquiry by email (Resend) and, when
 * configured, to Telegram and an n8n webhook. Settings live in Vercel's
 * environment variables; see .env.example. Personal data is never logged.
 * With SPEED_TO_LEAD=on, the visitor also gets a reply and a booking link, see _reply.ts,
 * and with WHATSAPP_AGENT=on a WhatsApp chat instead of the email, see _whatsappAgent.ts.
 */
import { waitUntil } from '@vercel/functions';
import { detectLanguage, escapeHtml } from './_agent.js';
import { sealBooking } from './_bookingToken.js';
import { mayUseGemini } from './_privacy.js';
import { rateLimiter, visitorIp } from './_rateLimit.js';
import { agentIsOn, replyToLead, siteUrl } from './_reply.js';
import { sendEmail, sendTelegram } from './_send.js';
import { inviteLead, whatsappIsOn } from './_whatsappAgent.js';

const TIMEOUT_MS = 10_000;
const MAX_BODY_CHARS = 10 * 1024;
// vysonai.com must stay verified in Resend, or every email is refused.
const FROM = '🔔 New Website Lead <website@vysonai.com>';
const FAILURE = 'Something went wrong. Please email us at contact@vysonai.com.';

const LIMITS = {
  name: 120,
  company: 160,
  email: 254,
  mobile: 20,
  mobile_country: 2,
  mobile_display: 40,
  business_type: 80,
  solution_interest: 300,
  message: 3000,
  source: 60,
} as const;

type Lead = Record<keyof typeof LIMITS, string>;

const json = (body: object, status = 200) => Response.json(body, { status });

const isRateLimited = rateLimiter(5);
// One address gets at most two replies, whoever fills in the form.
const isReplyLimited = rateLimiter(2);

// The demo websites also post here, and their visitors are not our leads.
const REPLY_TO_SOURCES = new Set(['home-page', 'contact-page', 'AI chatbot']);

function rows(lead: Lead): [string, string][] {
  const time = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date());
  return [
    ['Name', lead.name],
    ['Company', lead.company],
    ['Mobile', lead.mobile_display || lead.mobile],
    ['WhatsApp', `https://wa.me/${lead.mobile.replace(/\D/g, '')}`],
    ['Email', lead.email],
    // The chatbot does not ask for the business type.
    ...(lead.business_type ? [['Business type', lead.business_type] as [string, string]] : []),
    ['Interested in', lead.solution_interest],
    ['Message', lead.message || 'Not shared'],
    ['Page', lead.source || 'Unknown'],
    ['Time', `${time} IST`],
  ];
}

const emailTeam = (lead: Lead) =>
  sendEmail({
    from: FROM,
    to: process.env.LEAD_NOTIFY_EMAIL ?? '',
    reply_to: lead.email,
    subject: `New lead: ${lead.name} (${lead.solution_interest.slice(0, 80)})`,
    text: rows(lead).map(([label, value]) => `${label}: ${value}`).join('\n'),
    html: rows(lead)
      .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`)
      .join(''),
  });

const telegramTeam = (lead: Lead) =>
  sendTelegram(['New lead', ...rows(lead).map(([label, value]) => `${label}: ${value}`)].join('\n'));

/** Optional extra copy. Its result never changes what the visitor sees. */
async function sendN8n(lead: Lead): Promise<boolean> {
  const url = process.env.N8N_WEBHOOK_URL;
  if (!url) return false;
  const secret = process.env.N8N_WEBHOOK_SECRET;
  // Keeps the field names the previous website sent, plus the new ones.
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(secret ? { 'x-webhook-secret': secret } : {}),
    },
    body: JSON.stringify({
      name: lead.name,
      company: lead.company,
      whatsapp: lead.mobile,
      country: lead.mobile_country,
      email: lead.email,
      business_type: lead.business_type,
      interests: [lead.solution_interest],
      message: lead.message,
      consent: true,
      page: lead.source,
      source: 'https://www.vysonai.com',
      submittedAt: new Date().toISOString(),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) console.error(`Lead delivery: n8n failed with ${response.status}`);
  return response.ok;
}

export async function POST(request: Request): Promise<Response> {
  const receivedAt = Date.now();
  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return json({ ok: false, message: FAILURE }, 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, message: FAILURE }, 400);
  }

  const lead = {} as Lead;
  for (const field of Object.keys(LIMITS) as (keyof Lead)[]) {
    const value = body[field];
    lead[field] = typeof value === 'string' ? value.trim().slice(0, LIMITS[field]) : '';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return json({ ok: false, code: 'INVALID_EMAIL' }, 400);
  }
  if (!/^\+[1-9]\d{6,14}$/.test(lead.mobile)) {
    return json({ ok: false, code: 'INVALID_PHONE' }, 400);
  }
  if (!lead.name || !lead.company || !lead.solution_interest) {
    return json({ ok: false, message: FAILURE }, 400);
  }

  if (isRateLimited(visitorIp(request))) return json({ ok: false, code: 'RATE_LIMITED' }, 429);

  const [email, telegram, n8n] = await Promise.allSettled([
    emailTeam(lead),
    telegramTeam(lead),
    sendN8n(lead),
  ]);
  // The rejection reason can contain a URL with a token, so only the channel is logged.
  if (email.status === 'rejected') console.error('Lead delivery: email network error');
  if (telegram.status === 'rejected') console.error('Lead delivery: telegram network error');
  if (n8n.status === 'rejected') console.error('Lead delivery: n8n network error');

  const delivered = [email, telegram].some((r) => r.status === 'fulfilled' && r.value);
  if (!delivered) return json({ ok: false, message: FAILURE }, 502);
  return json({ ok: true, code: 'OK', ...(await startReply(request, lead, receivedAt)) });
}

/** The visitor's answer does not wait for the email, and a problem here never loses the lead. */
async function startReply(request: Request, lead: Lead, receivedAt: number): Promise<{ booking?: string }> {
  if (!agentIsOn() || !REPLY_TO_SOURCES.has(lead.source)) return {};
  if (isReplyLimited(lead.email.toLowerCase())) return {};
  try {
    const token = await sealBooking({
      id: crypto.randomUUID(),
      lead: {
        name: lead.name,
        company: lead.company,
        email: lead.email,
        mobile: lead.mobile,
        business_type: lead.business_type,
        solution_interest: lead.solution_interest,
        message: lead.message,
      },
      language: detectLanguage(lead.message),
      sentAt: receivedAt,
    });
    // After the #, so that the enquiry never reaches server logs or analytics.
    const booking = `/book-call#${token}`;
    const options = { lead, bookingUrl: `${siteUrl()}${booking}`, useAi: mayUseGemini(request), receivedAt };
    // WhatsApp comes first, and the email goes out when WhatsApp is off or fails.
    const answer = async () => {
      if (!whatsappIsOn() || !(await inviteLead(options))) await replyToLead(options);
    };
    waitUntil(answer().catch(() => console.error('Speed to Lead: the reply failed')));
    return { booking };
  } catch {
    console.error('Speed to Lead: the reply could not be started');
    return {};
  }
}
