/**
 * POST /api/book: the page behind the booking link of the Speed to Lead reply.
 * With only { token } it returns the open times and the questions. With { token, slot,
 * answers } it books the call: both sides get an email with a calendar invite, and the
 * team also gets the lead's score. The score is never sent to the visitor.
 */
import {
  bookedMail,
  bookingMail,
  business,
  calendarInvite,
  greetingName,
  openSlots,
  questions,
  readAnswers,
} from './_agent.js';
import { openBooking } from './_bookingToken.js';
import { rateLimiter, visitorIp } from './_rateLimit.js';
import { FROM, agentIsOn, tellTeam } from './_reply.js';
import { sendEmail } from './_send.js';

const MAX_BODY_CHARS = 12 * 1024;
const isViewLimited = rateLimiter(40);
const isBookingLimited = rateLimiter(4);

const json = (body: object, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request): Promise<Response> {
  if (!agentIsOn()) return json({ ok: false, code: 'OFF' }, 404);
  const ip = visitorIp(request);
  if (isViewLimited(ip)) return json({ ok: false, code: 'RATE_LIMITED' }, 429);

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return json({ ok: false }, 413);
  let body: { token?: unknown; slot?: unknown; answers?: unknown };
  try {
    body = JSON.parse(raw) ?? {};
  } catch {
    return json({ ok: false }, 400);
  }

  const booking = typeof body.token === 'string' ? await openBooking(body.token) : undefined;
  if (!booking) return json({ ok: false, code: 'BAD_LINK' }, 400);
  const { lead, language, id } = booking;

  const now = Date.now();
  const slots = openSlots(now);
  if (body.slot === undefined) {
    return json({
      ok: true,
      name: greetingName(lead.name),
      mobile: lead.mobile,
      slots,
      questions: questions.map(({ id: key, label, options }) => ({
        id: key,
        label,
        options: options.map((option) => option.label),
      })),
    });
  }

  const slot = slots.find((open) => open === body.slot);
  if (!slot) return json({ ok: false, code: 'SLOT_GONE', slots }, 409);
  if (isBookingLimited(id)) return json({ ok: false, code: 'RATE_LIMITED' }, 429);

  const attachments = [
    {
      filename: 'call.ics',
      content: Buffer.from(calendarInvite(lead, slot, id, now)).toString('base64'),
      content_type: 'text/calendar; charset=utf-8; method=REQUEST',
    },
  ];
  // The team has to know about the call. Without that, it is not booked.
  const told = await tellTeam(lead, bookingMail(lead, slot, readAnswers(body.answers)), attachments);
  if (!told) return json({ ok: false, code: 'FAILED' }, 502);
  const confirmed = await sendEmail({
    from: FROM,
    to: lead.email,
    reply_to: business.email,
    ...bookedMail(lead, slot, language),
    attachments,
  }).catch(() => false);
  return json({ ok: true, slot, confirmed });
}
