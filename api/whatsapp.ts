/**
 * /api/whatsapp: Meta calls this address. GET is the check when the address is saved in the
 * Meta app. POST brings the messages people send to our WhatsApp number.
 */
import { waitUntil } from '@vercel/functions';
import { isFromMeta, readWebhook } from './_whatsapp.js';
import { handleIncoming, whatsappIsOn } from './_whatsappAgent.js';

export function GET(request: Request): Response {
  const query = new URL(request.url).searchParams;
  const known =
    whatsappIsOn() &&
    query.get('hub.mode') === 'subscribe' &&
    query.get('hub.verify_token') === process.env.WHATSAPP_VERIFY_TOKEN;
  return known
    ? new Response(query.get('hub.challenge'), { headers: { 'Content-Type': 'text/plain' } })
    : new Response(null, { status: 403 });
}

export async function POST(request: Request): Promise<Response> {
  if (!whatsappIsOn()) return new Response(null, { status: 404 });
  const raw = await request.text();
  if (!isFromMeta(raw, request.headers.get('x-hub-signature-256'))) return new Response(null, { status: 401 });
  // Meta wants its answer at once, and the AI needs a few seconds.
  waitUntil(
    (async () => {
      for (const incoming of readWebhook(raw)) {
        await handleIncoming(incoming).catch(() => console.error('WhatsApp: a message could not be handled'));
      }
    })(),
  );
  return new Response(null, { status: 200 });
}
