import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { AgentLead } from '../api/_agent.js';
import { answerChat, startChat, type Chat, type Input, type Message, type Turn } from '../api/_chatAgent.js';
import { withoutContactDetails } from '../api/_privacy.js';

const NOW = Date.parse('2026-12-28T04:00:00Z');
const lead = (message: string): AgentLead => ({
  name: 'Dr. Arvind Rao',
  company: 'Smile Dental',
  email: 'lead@example.com',
  mobile: '+919876543210',
  business_type: 'Healthcare & clinics',
  solution_interest: 'Business automation & AI agents',
  message,
});
const HINGLISH = 'Shaam ko patients ke call miss ho jaate hai, mujhe solution chahiye';

const choices = (message?: Message) => message?.buttons ?? message?.list?.rows ?? [];

/** Plays a chat. Strings are typed, numbers press that option of the last message. */
async function play(message: string, inputs: (string | number)[], ai: object | null = null) {
  const start = startChat(lead(message), NOW);
  let chat: Chat = start.chat;
  const sent: Message[] = [...start.messages];
  const asked: string[] = [];
  let turn: Turn | undefined;
  for (const said of inputs) {
    const option = typeof said === 'number' ? choices(sent.at(-1))[said] : undefined;
    const input: Input = option ? { id: option.id, text: option.title } : { text: String(said) };
    turn = await answerChat({
      chat,
      input,
      now: NOW,
      clean: withoutContactDetails,
      askAi: async (instructions, text) => {
        asked.push(instructions + text);
        return ai ? JSON.stringify(ai) : undefined;
      },
    });
    chat = turn.chat;
    sent.push(...turn.messages);
  }
  return { chat, sent, asked, turn: turn! };
}

test('qualifies and books with buttons alone, in each language', async () => {
  for (const [message, invite] of [
    [HINGLISH, /^Namaste Dr. Arvind/],
    ['We miss many patient calls in the evening', /^Hi Dr. Arvind/],
    ['शाम को मरीजों के कॉल छूट जाते हैं', /^नमस्ते/],
  ] as const) {
    const { sent, turn, asked } = await play(message, [0, 0, 2, 0, 1, 1]);
    assert.match(sent[0].text, invite);
    assert.equal(sent[0].template, true);
    assert.equal(turn.event, 'booked');
    assert.equal(turn.chat.slot, '2026-12-29T06:30:00.000Z');
    assert.equal(turn.score?.total, 10);
    assert.equal(asked.length, 0);
    for (const { buttons, list } of sent) {
      assert.ok(!buttons || (buttons.length <= 3 && buttons.every(({ title }) => title.length <= 20)));
      assert.ok(!list || (list.rows.length <= 10 && list.rows.every(({ title }) => title.length <= 24)));
    }
  }
});

test('asks for the problem only when the form did not say it', async () => {
  const short = await play('', ['yes', 'We lose leads from ads']);
  assert.match(short.sent[1].text, /main problem/);
  assert.equal(short.chat.step, 'timeline');
  assert.match(short.chat.lead.message, /We lose leads/);
  assert.equal((await play(HINGLISH, ['haan'])).chat.step, 'timeline');
});

test('answers a side question and comes back to its own question', async () => {
  const { sent, chat, asked } = await play(HINGLISH, [0, 'kitna time lagega? mera number 9876543210'], {
    choice: '',
    reply: 'Aam taur par 2 se 4 hafte lagte hain.',
    person: false,
  });
  assert.equal(chat.step, 'timeline');
  assert.match(sent.at(-2)!.text, /2 se 4 hafte/);
  assert.equal(choices(sent.at(-1)).length, 3);
  assert.ok(!/98765|Arvind|Smile Dental/.test(asked[0]));
});

test('understands a typed answer, with and without AI', async () => {
  assert.equal((await play(HINGLISH, [0, 'agle hafte'], { choice: 'timeline:0', reply: '' })).chat.answers.timeline, 'Within a month');
  assert.equal((await play(HINGLISH, [0, '2'])).chat.answers.timeline, 'In 1 to 3 months');
  assert.equal((await play(HINGLISH, [0, 'x'], { choice: 'budget:2', reply: '' })).chat.step, 'timeline');
});

test('never sends a price or a link that the AI made up', async () => {
  const { sent } = await play(HINGLISH, [0, 'price?'], { choice: '', reply: 'Sirf ₹5,000 lagega.' });
  assert.ok(sent.every(({ text }) => !text.includes('5,000 lagega')));
});

test('hands over to a person when asked, or when it does not understand', async () => {
  const asked = await play(HINGLISH, [0, 'mujhe insaan se baat karni hai']);
  assert.equal(asked.turn.event, 'person');
  const lost = await play(HINGLISH, [0, 'asdf', 'qwer', 'zxcv']);
  assert.equal(lost.turn.event, 'person');
  const after = await play(HINGLISH, [0, 'mujhe insaan se baat karni hai', 'hello?']);
  assert.equal(after.turn.messages.length, 0);
  const booked = await play(HINGLISH, [0, 0, 2, 0, 1, 1, 'time badalna hai'], { choice: '', reply: '', person: true });
  assert.equal(booked.turn.event, 'person');
});

test('stops at once when asked to, at any point', async () => {
  for (const inputs of [['STOP'], [0, 'message mat karo'], [0, 0, 2, 0, 1, 1, 'stop']]) {
    const { turn } = await play(HINGLISH, inputs);
    assert.equal(turn.event, 'stopped');
  }
  assert.equal((await play(HINGLISH, ['stop', 'hello'])).turn.messages.length, 0);
});

test('waits when the lead has no time now, and goes on later', async () => {
  const { sent, chat } = await play(HINGLISH, [1, 'haan']);
  assert.match(sent[1].text, /Koi baat nahi/);
  assert.equal(chat.step, 'timeline');
});

test('ignores a button from an older message', async () => {
  const start = startChat(lead(HINGLISH), NOW);
  const { chat, messages } = await answerChat({
    chat: { ...start.chat, step: 'budget' },
    input: { id: 'timeline:0', text: '1 mahine mein' },
    now: NOW,
    clean: (text) => text,
    askAi: async () => undefined,
  });
  assert.equal(chat.step, 'budget');
  assert.equal(choices(messages[0]).length, 4);
});

test('follows the language the lead writes in', async () => {
  const typed = await play('Hi', ['yes', 'Mujhe ai receptionist chahie'], { choice: '', reply: 'Theek hai.' });
  assert.equal(typed.chat.language, 'hinglish');
  assert.match(typed.asked[0], /in Hinglish/);
  assert.match(typed.sent.at(-1)!.text, /kab tak shuru/);
  assert.equal((await play(HINGLISH, [0, 'What is the price of it?'], { choice: '', reply: 'It depends.' })).chat.language, 'english');
  // One or two words do not say which language someone prefers.
  for (const short of ['price?', 'ok', 'next week', 'demo booking software']) {
    assert.equal((await play(HINGLISH, [0, short])).chat.language, 'hinglish');
  }
});

test('thanks someone who wrote first and does not speak of an enquiry', () => {
  const { chat, messages } = startChat(lead('Hi'), NOW, true);
  assert.match(messages[0].text, /thank you for writing/);
  assert.equal(messages[0].template, undefined);
  assert.equal(chat.step, 'invited');
});

test('stays in the chat after the booking and passes on what is added', async () => {
  const BOOKED = [0, 0, 2, 0, 1, 1];
  const hello = await play(HINGLISH, [...BOOKED, 'Hi']);
  assert.match(hello.sent.at(-1)!.text, /call .* ke liye book hai/);
  assert.equal(hello.turn.event, undefined);
  const thanks = await play(HINGLISH, [...BOOKED, 'Ok']);
  assert.match(thanks.sent.at(-1)!.text, /ko baat karte hain/);
  assert.equal(thanks.turn.event, undefined);
  const more = await play(HINGLISH, [...BOOKED, 'ek aur problem hai']);
  assert.equal(more.turn.event, 'added');
  assert.equal(more.chat.step, 'booked');
  assert.match(more.sent.at(-1)!.text, /team ko bhej diya/);
});
