import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import {
  calendarInvite,
  detectLanguage,
  greetingName,
  openSlots,
  readDraft,
  scoreLead,
  slotLabel,
  type AgentLead,
} from '../api/_agent.js';
import { openBooking, sealBooking } from '../api/_bookingToken.js';
import { POST as book } from '../api/book.js';
import { POST as submit } from '../api/lead.js';

type Sent = { to: string; subject: string; text: string; html: string; attachments?: { content: string }[] };

let emails: Sent[] = [];
let geminiAsked: string[] = [];
let geminiSays: string | null = null;
let visitor = 0;

const settled = async (count: number) => {
  for (let i = 0; i < 100 && emails.length < count; i++) await new Promise((r) => setTimeout(r, 10));
};

beforeEach(() => {
  Object.assign(process.env, {
    RESEND_API_KEY: 'test-key',
    LEAD_NOTIFY_EMAIL: 'team@example.com',
    GEMINI_API_KEY: 'test-key',
    SPEED_TO_LEAD: 'on',
  });
  emails = [];
  geminiAsked = [];
  geminiSays = null;
  globalThis.fetch = async (url, init) => {
    if (String(url).includes('resend.com')) {
      emails.push(JSON.parse(String(init?.body)));
      return Response.json({ id: '1' });
    }
    if (String(url).includes('googleapis.com')) {
      geminiAsked.push(String(init?.body));
      if (geminiSays === null) return new Response('', { status: 429 });
      return Response.json({ candidates: [{ content: { parts: [{ text: geminiSays }] } }] });
    }
    throw new Error(`Unexpected request to ${String(url)}`);
  };
});

const post = (path: string, body: object, headers: Record<string, string> = {}) =>
  new Request(`https://www.vysonai.com${path}`, {
    method: 'POST',
    headers: { 'x-forwarded-for': `10.0.0.${++visitor}`, ...headers },
    body: JSON.stringify(body),
  });

const enquiry = (more: object = {}) => ({
  source: 'contact-page',
  name: 'Dr. Arvind Rao',
  company: 'Smile Dental',
  email: `lead${++visitor}@example.com`,
  mobile: '+919876543210',
  mobile_country: 'IN',
  mobile_display: '+91 98765 43210',
  business_type: 'Healthcare & clinics',
  solution_interest: 'Business automation & AI agents',
  message: 'Shaam ko patients ke call miss ho jaate hai, mujhe koi solution chahiye. Call 9876543210',
  ...more,
});

const lead = enquiry() as unknown as AgentLead;
const reply = 'Shaam ko call miss hona matlab patient kahin aur chala jaata hai. AI receptionist call utha sakta hai.';

test('replies in the language of the lead, tells the team and books a scored call', async () => {
  geminiSays = JSON.stringify({ kind: 'customer', summary: 'Misses evening calls', reply });
  const response = await submit(post('/api/lead', enquiry()));
  const { ok, booking } = await response.json();
  assert.equal(ok, true);
  await settled(3);
  const [alert, answer, note] = emails;
  assert.match(alert.subject, /^New lead: Dr. Arvind Rao/);
  assert.match(answer.to, /^lead/);
  assert.match(answer.text, /^Hi Dr. Arvind,/);
  assert.ok(answer.text.includes(reply) && answer.text.includes(`https://www.vysonai.com${booking}`));
  assert.match(note.subject, /^Replied to Dr. Arvind Rao in \d+ sec/);

  assert.ok(!/Arvind|Smile Dental|98765|example\.com/.test(geminiAsked[0]), 'personal details stay out of the AI request');

  const token = booking.split('#')[1];
  const view = await (await book(post('/api/book', { token }))).json();
  assert.equal(view.name, 'Dr. Arvind');
  assert.ok(!JSON.stringify(view).includes('points'));
  emails = [];
  const answers = { timeline: 'Within a month', budget: 'Above ₹75,000', authority: 'I will' };
  const done = await (await book(post('/api/book', { token, slot: view.slots[1], answers }))).json();
  assert.deepEqual(done, { ok: true, slot: view.slots[1], confirmed: true });
  assert.match(emails[0].subject, /^Hot lead 10\/10, call /);
  assert.equal(emails[1].to, answer.to);
  assert.ok(!/score|Hot/i.test(emails[1].text));
  const invite = Buffer.from(emails[1].attachments![0].content, 'base64').toString();
  assert.ok(invite.includes(`DTSTART:${view.slots[1].replace(/[-:]|\.\d{3}/g, '')}`));
});

test('sends the standard text when the AI fails or writes something it must not', async () => {
  for (const said of [
    null,
    'not json',
    JSON.stringify({ kind: 'customer', summary: '', reply: 'We can build this website for you for only ₹5,000 this week.' }),
    JSON.stringify({ kind: 'customer', summary: '', reply: 'Please see all of the details on the page cheap-pills.xyz right now.' }),
  ]) {
    geminiSays = said;
    emails = [];
    await submit(post('/api/lead', enquiry()));
    await settled(3);
    assert.match(emails[1].text, /likhit estimate/);
    assert.match(emails[2].text, /standard text was sent/);
  }
});

test('does not answer spam, but tells the team', async () => {
  geminiSays = JSON.stringify({ kind: 'not_customer', summary: 'Sells SEO backlinks', reply: '' });
  await submit(post('/api/lead', enquiry()));
  await settled(2);
  assert.equal(emails.length, 2);
  assert.match(emails[1].subject, /^No reply sent/);
});

test('changes nothing while it is off, and ignores the demo websites', async () => {
  process.env.SPEED_TO_LEAD = '';
  assert.deepEqual(await (await submit(post('/api/lead', enquiry()))).json(), { ok: true, code: 'OK' });
  assert.equal((await book(post('/api/book', { token: 'x' }))).status, 404);
  process.env.SPEED_TO_LEAD = 'on';
  const demo = await submit(post('/api/lead', enquiry({ source: 'Interior demo website' })));
  assert.deepEqual(await demo.json(), { ok: true, code: 'OK' });
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(emails.length, 2);
});

test('does not use the free plan of Gemini where that is not allowed', async () => {
  await submit(post('/api/lead', enquiry(), { 'x-vercel-ip-country': 'GB' }));
  await settled(3);
  assert.equal(geminiAsked.length, 0);
  assert.equal(emails.length, 3);
});

test('answers one address at most twice', async () => {
  const same = enquiry();
  const bookings = [];
  for (let i = 0; i < 3; i++) bookings.push((await (await submit(post('/api/lead', same))).json()).booking);
  assert.ok(bookings[0] && bookings[1]);
  assert.equal(bookings[2], undefined);
});

test('refuses changed, old and unknown booking links and closed times', async () => {
  const token = await sealBooking({ id: 'a', lead, language: 'english', sentAt: Date.now() });
  assert.equal((await openBooking(token))?.lead.name, lead.name);
  assert.equal(await openBooking(`${token.slice(0, -2)}AA`), undefined);
  assert.equal(await openBooking(token, Date.now() + 15 * 24 * 3600_000), undefined);
  assert.equal((await book(post('/api/book', { token: 'x' }))).status, 400);
  assert.equal((await book(post('/api/book', { token, slot: '2020-01-01T05:30:00.000Z' }))).status, 409);
  assert.equal(emails.length, 0);
});

test('offers times in India time, never on Sunday or at short notice', () => {
  // Saturday 26 December 2026, 1:30 pm in India
  const slots = openSlots(Date.parse('2026-12-26T08:00:00Z'));
  assert.equal(slotLabel(slots[0]).replace(/\u202f/g, ' '), 'Sat, 26 Dec, 5:00 pm IST');
  assert.match(slotLabel(slots[1]), /Mon, 28 Dec, 11:00/);
  assert.equal(slots.length, 1 + 4 * 5);
});

test('recognises the language and the name', () => {
  assert.equal(detectLanguage('I need a website for my shop'), 'english');
  assert.equal(detectLanguage('mujhe website banwani hai'), 'hinglish');
  assert.equal(detectLanguage('मुझे वेबसाइट चाहिए'), 'hindi');
  assert.equal(detectLanguage('મારે વેબસાઇટ જોઈએ છે'), 'gujarati');
  assert.equal(detectLanguage(''), 'english');
  assert.equal(greetingName('riya shah'), 'riya');
  assert.equal(greetingName('अर्जुन मेहता'), 'अर्जुन');
  assert.equal(greetingName('win-money.xyz click'), '');
});

test('scores out of 10 and checks what the AI wrote', () => {
  assert.equal(scoreLead({ ...lead, solution_interest: 'Not sure yet — advise me', message: '' }, {}).total, 4);
  assert.equal(scoreLead(lead, { budget: '₹25,000 to ₹75,000', authority: 'I will' }).label, 'Hot');
  assert.equal(readDraft('null'), undefined);
  assert.equal(readDraft(JSON.stringify({ kind: 'customer', summary: '', reply: 'Too short' })), undefined);
});

test('writes calendar lines that every calendar can read', () => {
  const invite = calendarInvite({ ...lead, name: 'અર્જુન '.repeat(12) }, '2026-12-28T05:30:00.000Z', 'id', Date.now());
  for (const line of invite.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75, line);
});
