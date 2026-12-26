/** Talks to Meta's WhatsApp Cloud API. Phone numbers and message texts are never logged. */
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { ChatLanguage, Message } from './_chatAgent.js';

const API = 'https://graph.facebook.com/v25.0';

/**
 * The first message to a lead must be a template that Meta has approved. Each one has the text
 * of `invite` in _chatAgent.ts, with {{1}} for the name, and two quick reply buttons.
 * Meta has no language code for Hinglish, so that template is filed under Hindi.
 */
const TEMPLATES: Record<ChatLanguage, { name: string; code: string; noName: string }> = {
  english: { name: 'enquiry_questions', code: 'en', noName: 'there' },
  hinglish: { name: 'enquiry_questions_hinglish', code: 'hi', noName: 'ji' },
  hindi: { name: 'enquiry_questions', code: 'hi', noName: 'जी' },
};

/** Returns the id of the message, or undefined when WhatsApp refused it. */
async function send(to: string, content: object): Promise<string | undefined> {
  const response = await fetch(`${API}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', recipient_type: 'individual', to, ...content }),
    signal: AbortSignal.timeout(10_000),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error(`WhatsApp failed with ${response.status}, code ${body.error?.code}`);
    return undefined;
  }
  return body.messages?.[0]?.id;
}

export function sendTemplate(to: string, message: Message, language: ChatLanguage, name: string) {
  const template = TEMPLATES[language];
  return send(to, {
    type: 'template',
    template: {
      name: template.name,
      language: { code: template.code },
      components: [
        { type: 'body', parameters: [{ type: 'text', text: name || template.noName }] },
        ...(message.buttons ?? []).map(({ id }, index) => ({
          type: 'button',
          sub_type: 'quick_reply',
          index: String(index),
          parameters: [{ type: 'payload', payload: id }],
        })),
      ],
    },
  });
}

/** Works only within 24 hours of the lead's last message. */
export function sendMessage(to: string, { text, buttons, list }: Message) {
  if (!buttons && !list) return send(to, { type: 'text', text: { body: text } });
  return send(to, {
    type: 'interactive',
    interactive: {
      type: buttons ? 'button' : 'list',
      body: { text },
      action: buttons
        ? { buttons: buttons.map((reply) => ({ type: 'reply', reply })) }
        : { button: list!.button, sections: [{ rows: list!.rows }] },
    },
  });
}

/** Only Meta knows the app secret, so nobody else can sign a request. */
export function isFromMeta(raw: string, signature: string | null): boolean {
  const expected = Buffer.from(`sha256=${createHmac('sha256', process.env.WHATSAPP_APP_SECRET!).update(raw).digest('hex')}`);
  const given = Buffer.from(signature ?? '');
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export type Incoming =
  | { kind: 'message'; id: string; from: string; name: string; text: string; choice?: string; readable: boolean }
  | { kind: 'failed'; id: string; to: string; code?: number };

type Raw = {
  id?: string;
  from?: string;
  type?: string;
  text?: { body?: string };
  button?: { payload?: string; text?: string };
  interactive?: Record<'button_reply' | 'list_reply', { id?: string; title?: string } | undefined>;
};

/** Reads what Meta sent. Other numbers, read receipts and reactions are left out. */
export function readWebhook(raw: string): Incoming[] {
  const found: Incoming[] = [];
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return found;
  }
  for (const entry of body?.entry ?? []) {
    for (const { field, value } of entry.changes ?? []) {
      if (field !== 'messages' || value?.metadata?.phone_number_id !== process.env.WHATSAPP_PHONE_NUMBER_ID) continue;
      for (const { id, status, recipient_id, errors } of value.statuses ?? []) {
        if (status === 'failed' && id && recipient_id) {
          found.push({ kind: 'failed', id, to: recipient_id, code: errors?.[0]?.code });
        }
      }
      for (const message of (value.messages ?? []) as Raw[]) {
        // WhatsApp leaves the number out for some people with a username. We need it for the call.
        if (!message.id || !message.from) {
          console.error('WhatsApp: a message without a phone number was left out');
          continue;
        }
        if (['reaction', 'system', 'unsupported'].includes(message.type ?? '')) continue;
        const reply = message.interactive?.button_reply ?? message.interactive?.list_reply;
        const text = message.text?.body ?? message.button?.text ?? reply?.title ?? '';
        found.push({
          kind: 'message',
          id: message.id,
          from: message.from,
          name: value.contacts?.[0]?.profile?.name ?? '',
          text,
          choice: message.button?.payload ?? reply?.id,
          readable: text !== '',
        });
      }
    }
  }
  return found;
}
