/**
 * The booking link carries the enquiry itself, encrypted, so no database is needed. The key
 * comes from RESEND_API_KEY: replacing that key makes links in older emails stop working.
 */
import type { AgentLead, Language } from './_agent.js';

export type Booking = { id: string; lead: AgentLead; language: Language; sentAt: number };

const VALID_MS = 14 * 24 * 60 * 60 * 1000;

async function encryptionKey(): Promise<CryptoKey> {
  const secret = process.env.RESEND_API_KEY;
  if (!secret) throw new Error('RESEND_API_KEY is not set');
  const bytes = (text: string) => new TextEncoder().encode(text);
  const material = await crypto.subtle.importKey('raw', bytes(secret), 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(), info: bytes('vysonai booking link') },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

export async function sealBooking(booking: Booking): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const lead = { ...booking.lead, message: booking.lead.message.slice(0, 400) };
  const data = new TextEncoder().encode(JSON.stringify({ ...booking, lead }));
  const sealed = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await encryptionKey(), data);
  return Buffer.concat([iv, new Uint8Array(sealed)]).toString('base64url');
}

/** Returns undefined when the link was changed, is damaged or is older than two weeks. */
export async function openBooking(token: string, now = Date.now()): Promise<Booking | undefined> {
  try {
    const bytes = Uint8Array.from(Buffer.from(token, 'base64url'));
    const data = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: bytes.slice(0, 12) },
      await encryptionKey(),
      bytes.slice(12),
    );
    const booking = JSON.parse(new TextDecoder().decode(data)) as Booking;
    return now - booking.sentAt <= VALID_MS ? booking : undefined;
  } catch {
    return undefined;
  }
}
