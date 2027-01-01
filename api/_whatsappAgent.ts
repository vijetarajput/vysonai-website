/**
 * Speed to Lead on WhatsApp: sends the first message to a new lead, answers what they write,
 * and tells the team. What it says is decided in _chatAgent.ts. Runs only when WHATSAPP_AGENT
 * is "on" and every setting is there. When WhatsApp cannot reach a lead, they get the email.
 */
import {
  bookedMail,
  bookingMail,
  business,
  calendarInvite,
  greetingName,
  invitedMail,
  personMail,
  stoppedMail,
  addedMail,
  waitingMail,
  type AgentLead,
} from './_agent.js';
import { answerChat, asksForPersonOrStop, fixedText, startChat, type Chat, type Message } from './_chatAgent.js';
import { askGemini } from './_gemini.js';
import { mayUseGeminiForNumber, withoutContactDetails } from './_privacy.js';
import { FROM, agentIsOn, replyToLead, tellTeam } from './_reply.js';
import { sendEmail } from './_send.js';
import { claim, count, inTurn, load, save, storeIsSet } from './_store.js';
import { sendMessage, sendTemplate, type Incoming } from './_whatsapp.js';

const DAY = 24 * 60 * 60;
const KEEP = 30 * DAY;
/** This long after it handed a lead to a person, the agent answers again. */
const PERSON_FOR = DAY * 1000;
const HOUR = 60 * 60 * 1000;
const KEEP_STOP = 365 * DAY;
/** Each first message costs money, so a flood of false enquiries must not send thousands. */
const FIRST_MESSAGES_A_DAY = 100;

type Saved = {
  id: string;
  chat: Chat;
  useAi: boolean;
  /** When a person was asked to take over, and when the lead was last told so. */
  handedAt?: number;
  toldAt?: number;
  /** Set until the lead has answered the first message. */
  invite?: { messageId: string; bookingUrl: string; receivedAt: number };
};

export const whatsappIsOn = () =>
  agentIsOn() &&
  process.env.WHATSAPP_AGENT === 'on' &&
  ['WHATSAPP_TOKEN', 'WHATSAPP_PHONE_NUMBER_ID', 'WHATSAPP_APP_SECRET', 'WHATSAPP_VERIFY_TOKEN'].every(
    (name) => process.env[name],
  ) &&
  storeIsSet();

const chatKey = (number: string) => `wa:chat:${number}`;
const stopKey = (number: string) => `wa:stop:${number}`;

/** Returns false when the lead has to get the email instead. */
export async function inviteLead(options: {
  lead: AgentLead;
  bookingUrl: string;
  useAi: boolean;
  receivedAt: number;
}): Promise<boolean> {
  const { lead, bookingUrl, receivedAt } = options;
  const number = lead.mobile.replace(/\D/g, '');
  try {
    return await inTurn(chatKey(number), async () => {
      if (await load(stopKey(number))) return false;
      // Someone else could keep typing this number into the form.
      if (!(await claim(`wa:invited:${number}`, DAY))) return false;
      const today = new Date(receivedAt).toISOString().slice(0, 10);
      if ((await count(`wa:sent:${today}`, 2 * DAY)) > FIRST_MESSAGES_A_DAY) {
        console.error('WhatsApp: the daily limit of first messages is reached');
        return false;
      }
      const { chat, messages } = startChat(lead, receivedAt);
      const messageId = await sendTemplate(number, messages[0], chat.language, greetingName(lead.name));
      if (!messageId) return false;
      const useAi = options.useAi && mayUseGeminiForNumber(number);
      await save(
        chatKey(number),
        { id: crypto.randomUUID(), chat, useAi, invite: { messageId, bookingUrl, receivedAt } } satisfies Saved,
        KEEP,
      );
      await tellTeam(lead, invitedMail(lead));
      return true;
    });
  } catch {
    console.error('WhatsApp: the first message failed');
    return false;
  }
}

export async function handleIncoming(incoming: Incoming): Promise<void> {
  if (incoming.kind === 'failed') return handleFailure(incoming);
  // Meta sends the same message again when it is not sure that it arrived.
  if (!(await claim(`wa:seen:${incoming.id}`, 2 * DAY))) return;
  await inTurn(chatKey(incoming.from), () => answer(incoming));
}

/** WhatsApp says only later that a message could not be delivered. Then the email goes out. */
async function handleFailure({ id, to, code }: Extract<Incoming, { kind: 'failed' }>): Promise<void> {
  console.error(`WhatsApp: a message was not delivered, code ${code}`);
  const record = await inTurn(chatKey(to), async () => {
    const saved = await load<Saved>(chatKey(to));
    if (saved?.invite?.messageId !== id) return undefined;
    await save(chatKey(to), { ...saved, invite: undefined }, KEEP);
    return saved;
  });
  if (!record?.invite) return;
  const { bookingUrl, receivedAt } = record.invite;
  await replyToLead({ lead: record.chat.lead, bookingUrl, useAi: record.useAi, receivedAt });
}

async function answer(incoming: Extract<Incoming, { kind: 'message' }>): Promise<void> {
  const { from, text, choice, readable } = incoming;
  const key = chatKey(from);
  const now = Date.now();
  const say = async (messages: Message[]) => {
    for (const message of messages) {
      if (!(await sendMessage(from, message))) throw new Error('WhatsApp refused the answer');
    }
  };

  let record = await load<Saved>(key);
  // Someone who asked for no more messages and writes again wants to talk.
  const stopped = record ? record.chat.step === 'stopped' : await load(stopKey(from));
  if (stopped && asksForPersonOrStop(text) === 'stop') return;
  // The call is over, so this is a new conversation.
  const { slot } = record?.chat ?? {};
  const over = record?.chat.step === 'booked' && !!slot && Date.parse(slot) + PERSON_FOR < now;
  if (!record || record.chat.step === 'stopped' || over) {
    const lead: AgentLead = (over && record ? { ...record.chat.lead, message: text.slice(0, 600) } : record?.chat.lead) ?? {
      name: incoming.name.slice(0, 120),
      company: '',
      email: '',
      mobile: `+${from}`,
      business_type: '',
      solution_interest: 'Wrote on WhatsApp first',
      message: text.slice(0, 600),
    };
    const { chat, messages } = startChat(lead, now, true);
    record = { id: crypto.randomUUID(), chat, useAi: mayUseGeminiForNumber(from) };
    if (!asksForPersonOrStop(text)) {
      await say(messages);
      await save(key, record, KEEP);
      return;
    }
  }

  const { lead } = record.chat;
  if (record.chat.step === 'person' && asksForPersonOrStop(text) !== 'stop') {
    if (now - (record.handedAt ?? 0) < PERSON_FOR) {
      await tellTeam(lead, waitingMail(lead, readable ? text : 'a photo, a voice message or a file'));
      // Silence looks like a lost message, and the same answer every time looks like a machine.
      if (now - (record.toldAt ?? 0) < HOUR) return;
      await say([fixedText(record.chat, 'waiting', now)]);
      await save(key, { ...record, toldAt: now } satisfies Saved, KEEP);
      return;
    }
    record = { ...record, chat: { ...record.chat, step: record.chat.slot ? 'booked' : 'invited', misses: 0 } };
  }
  if (!readable) return say([fixedText(record.chat, 'onlyText', now)]);

  const turn = await answerChat({
    chat: record.chat,
    input: { id: choice, text },
    now,
    clean: withoutContactDetails,
    askAi: async (instructions, input) =>
      record.useAi ? askGemini({ instructions, input, schema: answerSchema, timeoutMs: 10_000 }) : undefined,
  });

  if (turn.event === 'stopped') await save(stopKey(from), true, KEEP_STOP);
  if (turn.event && !(await tellTeamAbout(turn.event, record.id, turn.chat, text, now))) {
    // The team has to know about the call. Without that, it is not booked.
    if (turn.event !== 'stopped') return say([fixedText(record.chat, 'failed', now)]);
  }
  await say(turn.messages);
  const handedAt = turn.event === 'person' ? now : undefined;
  await save(key, { id: record.id, chat: turn.chat, useAi: record.useAi, handedAt } satisfies Saved, KEEP);
}

const answerSchema = {
  type: 'OBJECT',
  properties: { choice: { type: 'STRING' }, reply: { type: 'STRING' }, person: { type: 'BOOLEAN' } },
  required: ['choice', 'reply', 'person'],
};

async function tellTeamAbout(
  event: 'booked' | 'person' | 'stopped' | 'added',
  id: string,
  { lead, answers, slot, language }: Chat,
  said: string,
  now: number,
): Promise<boolean> {
  if (event === 'stopped') return tellTeam(lead, stoppedMail(lead));
  if (event === 'person') return tellTeam(lead, personMail(lead, answers, said));
  if (!slot) return false;
  if (event === 'added') return tellTeam(lead, addedMail(lead, slot, said));
  // A calendar invite needs an address, and someone who wrote to us first gave only a number.
  const attachments = lead.email
    ? [
        {
          filename: 'call.ics',
          content: Buffer.from(calendarInvite(lead, slot, id, now)).toString('base64'),
          content_type: 'text/calendar; charset=utf-8; method=REQUEST',
        },
      ]
    : undefined;
  if (!(await tellTeam(lead, bookingMail(lead, slot, answers), attachments))) return false;
  if (lead.email) {
    await sendEmail({
      from: FROM,
      to: lead.email,
      reply_to: business.email,
      ...bookedMail(lead, slot, language),
      attachments,
    }).catch(() => false);
  }
  return true;
}
