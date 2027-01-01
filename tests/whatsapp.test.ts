import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { beforeEach, test } from 'node:test';
import { POST as submit } from '../api/lead.js';
import { GET, POST as receive } from '../api/whatsapp.js';

type Sent = {
  to: string;
  type: string;
  text?: { body: string };
  template?: { name: string; language: { code: string }; components: { parameters: { text?: string; payload?: string }[] }[] };
  interactive?: {
    body: { text: string };
    action: { buttons?: { reply: { id: string; title: string } }[]; sections?: { rows: { id: string; title: string }[] }[] };
  };
};

const NUMBER = '919876543210';
let sent: Sent[] = [];
let emails: { to: string; subject: string; text: string; attachments?: object[] }[] = [];
let database = new Map<string, string>();
let geminiAsked = 0;
let geminiSays: object | null = null;
let whatsappRefuses = false;
let emailWorks = true;
let messages = 0;
let visitor = 0;

/** Does what Redis does, for the few commands in use. */
function redis([command, key, value, ...rest]: string[]) {
  switch (command) {
    case 'GET':
      return database.get(key) ?? null;
    case 'SET':
      if (rest.includes('NX') && database.has(key)) return null;
      database.set(key, value);
      return 'OK';
    case 'DEL':
      return Number(database.delete(key));
    case 'INCR':
      database.set(key, String(Number(database.get(key) ?? 0) + 1));
      return Number(database.get(key));
    case 'EXPIRE':
      return 1;
  }
  throw new Error(`Unexpected command ${command}`);
}

beforeEach(() => {
  Object.assign(process.env, {
    RESEND_API_KEY: 'test-key',
    LEAD_NOTIFY_EMAIL: 'team@example.com',
    GEMINI_API_KEY: 'test-key',
    SPEED_TO_LEAD: 'on',
    WHATSAPP_AGENT: 'on',
    WHATSAPP_TOKEN: 'test-token',
    WHATSAPP_PHONE_NUMBER_ID: '111',
    WHATSAPP_APP_SECRET: 'test-secret',
    WHATSAPP_VERIFY_TOKEN: 'test-verify',
    KV_REST_API_URL: 'https://store.example.com',
    KV_REST_API_TOKEN: 'test-key',
  });
  sent = [];
  emails = [];
  database = new Map();
  geminiAsked = 0;
  geminiSays = null;
  whatsappRefuses = false;
  emailWorks = true;
  globalThis.fetch = async (url, init) => {
    const body = JSON.parse(String(init?.body));
    if (String(url).includes('store.example.com')) return Response.json({ result: redis(body.map(String)) });
    if (String(url).includes('graph.facebook.com')) {
      if (whatsappRefuses) return Response.json({ error: { code: 131031 } }, { status: 403 });
      sent.push(body);
      return Response.json({ messages: [{ id: `out-${sent.length}` }] });
    }
    if (String(url).includes('resend.com')) {
      if (!emailWorks) return new Response('', { status: 500 });
      emails.push(body);
      return Response.json({ id: '1' });
    }
    if (String(url).includes('googleapis.com')) {
      geminiAsked++;
      if (!geminiSays) return new Response('', { status: 429 });
      return Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify(geminiSays) }] } }] });
    }
    throw new Error(`Unexpected request to ${String(url)}`);
  };
});

const until = async (done: () => boolean) => {
  for (let i = 0; i < 300 && !done(); i++) await new Promise((r) => setTimeout(r, 10));
  assert.ok(done(), 'took too long');
};
const pause = () => new Promise((r) => setTimeout(r, 60));

const enquire = () =>
  submit(
    new Request('https://www.vysonai.com/api/lead', {
      method: 'POST',
      headers: { 'x-forwarded-for': `10.1.0.${++visitor}` },
      body: JSON.stringify({
        source: 'contact-page',
        name: 'Dr. Arvind Rao',
        company: 'Smile Dental',
        email: `wa${visitor}@example.com`,
        mobile: `+${NUMBER}`,
        business_type: 'Healthcare & clinics',
        solution_interest: 'Business automation & AI agents',
        message: 'Shaam ko patients ke call miss ho jaate hai, mujhe solution chahiye',
      }),
    }),
  );

const webhook = (value: object, secret = 'test-secret') => {
  const body = JSON.stringify({
    object: 'whatsapp_business_account',
    entry: [{ id: '1', changes: [{ field: 'messages', value: { metadata: { phone_number_id: '111' }, ...value } }] }],
  });
  return receive(
    new Request('https://www.vysonai.com/api/whatsapp', {
      method: 'POST',
      headers: { 'x-hub-signature-256': `sha256=${createHmac('sha256', secret).update(body).digest('hex')}` },
      body,
    }),
  );
};

const incoming = (message: object, from = NUMBER) =>
  webhook({
    contacts: [{ wa_id: from, profile: { name: 'Arvind' } }],
    messages: [{ from, id: `in-${++messages}`, timestamp: '1', ...message }],
  });

const unlocked = () => ![...database.keys()].some((key) => key.endsWith(':lock'));

/** Sends one message and waits until the agent has finished with it. */
async function say(message: object | string, from?: string) {
  await incoming(typeof message === 'string' ? { type: 'text', text: { body: message } } : message, from);
  await pause();
  await until(unlocked);
}

const choices = () => {
  const action = sent.at(-1)?.interactive?.action;
  return action?.buttons?.map(({ reply }) => reply) ?? action?.sections?.[0].rows ?? [];
};
const press = (index: number) => {
  const choice = choices()[index];
  return say({ type: 'interactive', interactive: { type: 'button_reply', button_reply: choice } });
};
const pressYes = () => say({ type: 'button', button: { payload: 'yes', text: 'Haan, poochhiye' } });
const saved = () => JSON.parse(database.get(`wa:chat:${NUMBER}`) ?? 'null');

test('writes to a new lead, asks its questions and books a scored call', async () => {
  const { booking } = await (await enquire()).json();
  await until(() => emails.length === 2 && unlocked());
  assert.ok(booking);
  const { template, to } = sent[0];
  assert.equal(to, NUMBER);
  assert.equal(template?.name, 'enquiry_questions_hinglish');
  assert.deepEqual(template?.components.map(({ parameters }) => parameters[0].text ?? parameters[0].payload), ['Dr. Arvind', 'yes', 'no']);
  assert.match(emails[1].subject, /^WhatsApp sent to Dr. Arvind Rao/);

  await pressYes();
  await press(0);
  await press(2);
  await press(0);
  await press(1);
  await press(0);
  assert.match(sent.at(-1)!.text!.body, /^Ho gaya\. Aapki call/);
  assert.match(emails[2].subject, /^Hot lead 10\/10, call /);
  assert.match(emails[3].to, /^wa\d+@example\.com$/);
  assert.equal(emails[3].attachments?.length, 1);
  assert.equal(emails.length, 4);
  assert.equal(geminiAsked, 0);
});

test('sends the email when WhatsApp refuses the message, or reports later that it failed', async () => {
  whatsappRefuses = true;
  await enquire();
  await until(() => emails.length === 3);
  assert.match(emails[1].text, /book-call#/);

  whatsappRefuses = false;
  database.clear();
  emails = [];
  await enquire();
  await until(() => emails.length === 2 && unlocked());
  const failed = { statuses: [{ id: 'out-1', status: 'failed', recipient_id: NUMBER, errors: [{ code: 131031 }] }] };
  await webhook(failed);
  await until(() => emails.length === 4);
  assert.match(emails[2].to, /^wa\d+@example\.com$/);
  assert.match(emails[2].text, /book-call#/);
  await webhook(failed);
  await pause();
  assert.equal(emails.length, 4);
});

test('writes first only once a day to one number', async () => {
  await enquire();
  await until(() => emails.length === 2 && unlocked());
  await enquire();
  await until(() => emails.length === 5);
  assert.equal(sent.length, 1);
});

test('answers someone who writes first, and books without an email address', async () => {
  await say('hello, website banwani hai');
  assert.match(sent[0].interactive!.body.text, /^Namaste Arvind/);
  await press(0);
  assert.match(sent.at(-1)!.text!.body, /kaunsi problem/);
  await say('Purani website bahut slow hai');
  for (const index of [0, 0, 0, 1, 0]) await press(index);
  assert.match(sent.at(-1)!.text!.body, /^Ho gaya/);
  assert.equal(emails.length, 1);
  assert.equal(emails[0].to, 'team@example.com');
  assert.equal(emails[0].attachments, undefined);
  assert.doesNotMatch(emails[0].text, /not given booked|not sure yet/i);
});

test('handles a repeated message once and two quick messages in turn', async () => {
  await say('hello, website banwani hai');
  const message = { from: NUMBER, id: 'same', type: 'text', text: { body: 'haan' } };
  await Promise.all([webhook({ messages: [message] }), webhook({ messages: [message] })]);
  await pause();
  assert.equal(sent.length, 2);
  await Promise.all([
    incoming({ type: 'text', text: { body: 'Website slow hai' } }),
    incoming({ type: 'text', text: { body: '1' } }),
  ]);
  await until(() => saved().answers === undefined && saved().chat.step !== 'need' && sent.length >= 5);
  await until(unlocked);
  assert.equal(saved().chat.answers.timeline, 'Within a month');
});

test('hands over to a person, passes on later messages and stops when asked', async () => {
  await say('hello, website banwani hai');
  await say('mujhe insaan se baat karni hai');
  assert.match(sent.at(-1)!.text!.body, /isi number par contact/);
  assert.match(emails[0].text, new RegExp(`wa\\.me/${NUMBER}`));
  await say('kab call karenge?');
  assert.match(emails[1].text, /kab call karenge/);
  assert.match(sent[2].text!.body, /team ko mil gaya/);
  await say('hello?');
  assert.match(emails[2].text, /hello/);
  assert.equal(sent.length, 3);
  await say('stop');
  assert.equal(saved().chat.step, 'stopped');

  database.clear();
  await say('hello, website banwani hai');
  await say('STOP');
  const count = sent.length;
  await say('stop');
  assert.equal(sent.length, count);
  emails = [];
  await enquire();
  await until(() => emails.length === 3);
  assert.equal(sent.length, count);
});

test('does not confirm a call that the team was not told about', async () => {
  await say('We need a new website for our shop');
  for (const index of [0, 0, 0, 0, 1]) await press(index);
  const before = saved();
  emailWorks = false;
  await press(0);
  assert.match(sent.at(-1)!.interactive!.body.text, /did not work/);
  assert.deepEqual(saved(), before);
  emailWorks = true;
  await press(0);
  assert.match(sent.at(-1)!.text!.body, /^Done/);
});

test('says that it reads only text, and uses AI only where that is allowed', async () => {
  await say('We need a new website for our shop');
  await say({ type: 'audio', audio: {} });
  assert.match(sent.at(-1)!.interactive!.body.text, /only read text/);
  geminiSays = { choice: '', reply: 'A website usually takes 3 to 6 weeks.', person: false };
  await say('How long does it take?');
  assert.equal(geminiAsked, 1);
  assert.match(sent.at(-2)!.text!.body, /3 to 6 weeks/);
  await say('We need a new website for our shop', '447911123456');
  await say('How long does it take?', '447911123456');
  assert.equal(geminiAsked, 1);
});

test('accepts only signed requests for our number, and nothing while it is off', async () => {
  const text = { messages: [{ from: NUMBER, id: 'x', type: 'text', text: { body: 'hi' } }] };
  assert.equal((await webhook(text, 'wrong')).status, 401);
  await webhook({ ...text, metadata: { phone_number_id: '222' } });
  await pause();
  assert.equal(sent.length, 0);

  const check = (token: string) =>
    GET(new Request(`https://www.vysonai.com/api/whatsapp?hub.mode=subscribe&hub.verify_token=${token}&hub.challenge=42`));
  assert.equal(await check('test-verify').text(), '42');
  assert.equal(check('wrong').status, 403);

  process.env.WHATSAPP_AGENT = '';
  assert.equal((await webhook(text)).status, 404);
  assert.equal(check('test-verify').status, 403);
  await enquire();
  await until(() => emails.length === 3);
  assert.equal(sent.length, 0);
});
