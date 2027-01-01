import {
  DEFAULT_COUNTRY,
  isValidEmail,
  normalizeEmail,
  validatePhone,
} from '@/lib/formValidation';
import type { EnquiryPayload } from '@/lib/submitEnquiry';

export type BookingField = 'name' | 'company' | 'mobile' | 'email' | 'solution' | 'extra';
export type BookingAnswers = Partial<Record<BookingField, string>>;

type Step = {
  field: BookingField;
  /** What the assistant says, given the answers so far. */
  question: (answers: BookingAnswers) => string;
  /** Asks again after the visitor's own question was answered. */
  again: string;
  inputType: 'text' | 'tel' | 'email';
  autoComplete: string;
  placeholder: string;
  maxLength: number;
  choices?: string[];
};

const NOT_SURE = 'Not sure yet';

export const firstName = (answers: BookingAnswers) => (answers.name ?? '').split(/\s+/)[0];

export const NOTHING_EXTRA = "No, that's all";

/** The questions of the booking form, in the order the assistant asks them. */
export const BOOKING_STEPS: Step[] = [
  {
    field: 'name',
    question: () =>
      "Sure, I'd be happy to arrange a call! First, please tell me your full name by typing it here, so I get the spelling right.",
    again: 'Now, to arrange your call, please type your full name.',
    inputType: 'text',
    autoComplete: 'name',
    placeholder: 'Type your full name',
    maxLength: 60,
  },
  {
    field: 'company',
    question: (answers) =>
      `Nice to meet you, ${firstName(answers)}! And what is your company name? Please type it here. If you do not have one, type 'None'.`,
    again: "Now, back to your call. What is your company name? If you do not have one, type 'None'.",
    inputType: 'text',
    autoComplete: 'organization',
    placeholder: "Company name, or 'None'",
    maxLength: 80,
  },
  {
    field: 'mobile',
    question: (answers) =>
      `${answers.company === 'None' ? 'No problem at all.' : 'Great, thank you.'} Which mobile number can we reach you on? Please type it here, so I do not note down a wrong number.`,
    again: 'Now, back to your call. Which mobile number can we reach you on?',
    inputType: 'tel',
    autoComplete: 'tel',
    placeholder: '98765 43210',
    maxLength: 22,
  },
  {
    field: 'email',
    question: () =>
      'Got it. And your email address? Please type this one too, so I do not miss a letter.',
    again: 'Now, back to your call. What is your email address?',
    inputType: 'email',
    autoComplete: 'email',
    placeholder: 'you@company.com',
    maxLength: 100,
  },
  {
    field: 'solution',
    question: (answers) =>
      `Perfect, thank you ${firstName(answers)}. Now tell me, what kind of solution are you looking for?`,
    again: 'Now, back to your call. What kind of solution are you looking for?',
    inputType: 'text',
    autoComplete: 'off',
    placeholder: 'Type your answer',
    maxLength: 300,
    choices: ['Website or web app', 'CRM & ERP system', 'Automation & AI agents', NOT_SURE],
  },
  {
    field: 'extra',
    question: (answers) =>
      `${answers.solution === NOT_SURE ? "That's okay, our team will guide you." : "Alright, I've noted that."} Is there anything extra you want me to know before the call?`,
    again: 'Is there anything else you want me to know before the call?',
    inputType: 'text',
    autoComplete: 'off',
    placeholder: 'Type your answer',
    maxLength: 1000,
    choices: [NOTHING_EXTRA],
  },
];

/** For a visitor who already gave their details in this chat and asks for a call again. */
const CHANGE_DETAILS = 'Change my details';
export const FOLLOW_UP_CHOICES = [NOTHING_EXTRA, CHANGE_DETAILS];

export const followUpQuestion = (answers: BookingAnswers) =>
  `Your call request is already with our team, ${firstName(answers)}, so you do not need to share your details again. Is there anything you want me to add for them?`;

const NO_COMPANY = /^['"‘“]?(none|no|nil|na|n\/a|nothing|nahi|nahin|-)[.'"’”]*$/i;
const NO_EXTRA =
  /^(no|none|nope|nothing|nahi|nahin|bas|no,? thanks?|no,? thank you|no,? that'?s (all|it)|nothing (else|extra))[.!]?$/i;

const NAME_INTRO = /^(?:(?:hi|hello|hey)[\s,]+)?(?:my (?:full )?name is|i am|i'm|this is|name\s*[:-]|mera naam|main)\s+/i;

const cleanName = (text: string) => {
  const name = text.replace(/’/g, "'").replace(NAME_INTRO, '');
  return name === text ? name : name.replace(/\s+(?:hai|hoon|hu|hun)[.!]?$/i, '');
};

/** Returns the cleaned answer, or the message to show when it can't be used. */
export function checkAnswer(
  field: BookingField,
  raw: string,
): { value: string } | { error: string } {
  const text = raw.trim();
  switch (field) {
    case 'name':
      return /\p{L}/u.test(text) ? { value: cleanName(text) } : { error: 'Please type your full name.' };
    case 'company':
      return text
        ? { value: NO_COMPANY.test(text) ? 'None' : text }
        : { error: "Please type your company name, or type 'None'." };
    case 'mobile': {
      const phone = validatePhone(text, DEFAULT_COUNTRY);
      return phone.ok
        ? { value: phone.formatted }
        : {
            error:
              'Hmm, that mobile number does not look right. Could you check it and type it again? Outside India, start with + and your country code.',
          };
    }
    case 'email':
      return isValidEmail(text)
        ? { value: normalizeEmail(text) }
        : { error: 'Hmm, that email address does not look right. Could you check it and type it again?' };
    case 'solution':
      return text ? { value: text } : { error: 'Please tell me what kind of solution you need.' };
    case 'extra':
      return { value: NO_EXTRA.test(text) ? '' : text };
  }
}

export function toEnquiry(answers: BookingAnswers): EnquiryPayload {
  const phone = validatePhone(answers.mobile ?? '', DEFAULT_COUNTRY);
  return {
    source: 'AI chatbot',
    name: answers.name ?? '',
    company: answers.company ?? '',
    email: answers.email ?? '',
    mobile: phone.e164,
    mobile_country: phone.country ?? DEFAULT_COUNTRY,
    mobile_display: phone.formatted,
    business_type: '',
    solution_interest: answers.solution ?? '',
    message: answers.extra ?? '',
    consent: 'yes',
  };
}

/* ------------------------------------------------------------------ */
/*  Noticing that the visitor wants a call                             */
/* ------------------------------------------------------------------ */

const MEETING = '(?:call|audit|meeting|appointment|consultation|demo)';
// "Call agent" or "call automation" is a service we sell, not a request for a call.
const NOT_A_PRODUCT =
  '(?!\\s+(?:agents?|cent(?:er|re)s?|bots?|automation|handling|answering|assistants?|systems?|recordings?))';

const WANTS_CALL = [
  new RegExp(
    `\\b(?:book|arrange|schedule|set\\s?up|fix|organi[sz]e|request)\\b.{0,30}\\b${MEETING}s?\\b${NOT_A_PRODUCT}`,
  ),
  new RegExp(
    `\\b(?:want|need|like)\\s+(?:to\\s+have\\s+)?(?:a|an|the)\\s+(?:(?:free|quick|short|phone|discovery|solution|\\d+|minute|min)[\\s-]+)*${MEETING}\\b${NOT_A_PRODUCT}`,
  ),
  /\b(?:call|ring|phone) me\b(?! when)|\bcall ?back\b/,
  /\b(?:talk|speak) (?:to|with) (?:a |an |your |the )?(?:human|person|someone|team|expert|founder|vii?jeta)\b/,
  // Hinglish: "call arrange karni hai", "mujhe call chahiye"
  new RegExp(
    `\\b${MEETING}\\b.{0,12}\\b(?:arrange|book|schedule|fix|set|karna|karni|karo|kar do|kariye|kijiye|karwa\\w*|karva\\w*|chahiye)\\b`,
  ),
  // Hindi and Gujarati
  /(?:कॉल|काल|मीटिंग|अपॉइंटमेंट).{0,15}(?:बुक|अरेंज|शेड्यूल|फिक्स|करना|करनी|करो|कर दो|करें|कीजिए|चाहिए)/,
  /(?:કૉલ|કોલ|મીટિંગ).{0,15}(?:બુક|ગોઠવ|શેડ્યૂલ|કરવો|કરવી|કરો|જોઈએ)/,
];

/** "Can your AI book appointments?" or "I don't want a call". */
const NOT_ASKING = [
  /\b(?:ai|bot|chatbot|agent|receptionist|crm|system|software|automation|it|customers?|clients?|patients?)\b.{0,30}\b(?:book|arrange|schedule|request|call back|callback)\b/,
  /\b(?:don'?t|do not|not|never|cancel|without)\b.{0,20}\b(?:want|need|call|book|arrange|schedule|meeting)\b/,
  /\b(?:call|meeting)\b.{0,12}\b(?:nahi|nahin|mat)\b/,
];

const OFFERS_CALL = new RegExp(
  `(?:\\b(?:book|arrange|schedule|set\\s?up)\\b.{0,50}\\b${MEETING}\\b|\\b${MEETING}\\b.{0,20}\\b(?:book|arrange|schedule)\\b).*\\?`,
  's',
);
const YES =
  /^(?:yes|yeah|yep|yup|sure|ok|okay|haan?|ha|ji|haan ji|ji haan|of course|definitely|please)(?:[\s,.!]+(?:please|sure|ok|okay|ji|do it|let'?s do it|thanks|thank you|book it|kar do))*[.!]?$/;

/** Takes the offer of a call out of a reply, for a visitor who already has one coming. */
export const withoutCallOffer = (reply: string): string =>
  reply
    .replace(/[^.!?\n]*\?/g, (question) => (OFFERS_CALL.test(question.toLowerCase()) ? '' : question))
    .trimEnd();

/** The reply to a bare yes or no after "anything else you would like to know?". */
export function replyAfterBooking(message: string): string | undefined {
  const text = message.toLowerCase().replace(/’/g, "'").trim();
  if (NO_EXTRA.test(text)) return 'Alright! Thank you for your time, and have a great day.';
  if (YES.test(text)) return 'Sure, please go ahead and ask me.';
  return undefined;
}

/** True for a bare "yes" to "anything extra?", which still leaves the answer open. */
export const isBareYes = (message: string) => YES.test(normalize(message));

const DETAIL = '(?:number|mobile|phone|e-?mail|name|company|details?)';
const CHANGE = '(?:change|correct|update|edit|wrong|galat|badal\\w*)';
const WANTS_CHANGE = new RegExp(`\\b${CHANGE}\\b.*\\b${DETAIL}\\b|\\b${DETAIL}\\b.*\\b${CHANGE}\\b`);

export const wantsToChangeDetails = (message: string) => WANTS_CHANGE.test(normalize(message));

/** True when the visitor's message asks for a call, or accepts the offer of one. */
export function wantsCall(message: string, previousReply = ''): boolean {
  const text = message.toLowerCase().replace(/’/g, "'").trim();
  if (YES.test(text) && OFFERS_CALL.test(previousReply.toLowerCase())) return true;
  if (NOT_ASKING.some((pattern) => pattern.test(text))) return false;
  return WANTS_CALL.some((pattern) => pattern.test(text));
}

/* ------------------------------------------------------------------ */
/*  Noticing a question in the middle of the booking                   */
/* ------------------------------------------------------------------ */

// "Will Smith" and "Can Yilmaz" are names, so these words only count before "you", "it" and so on.
const ASKS =
  /^(?:(?:and|but|so|ok|okay|first|wait|hi|hello|hey|please|sir|actually)[\s,]+)*(?:what|what'?s|which|why|when|where|who|whose|how (?:much|many|long|soon|fast|do|does|did|can|is|are|will|would|to|about)|(?:can|could|do|does|did|is|are|will|would|should|have|has) (?:you|u|i|we|it|this|that|there|they|the|your|my|vyson|ai)|tell me|explain|i have (?:a |some )?(?:question|doubt|query)|(?:i|we) (?:want|need|would like) to (?:know|ask))\b/;

// Compared with whole words, because "कब" (when) also starts the name "कबीर".
const QUESTION_WORDS = new Set(
  (
    'kya kaise kaisa kaisi kaun kaunsa kaunsi konsa konsi kitna kitne kitni kab kyu kyun kyon kahan batao bataiye bataye batado ' +
    'shu ketla ketlu ketli kyare kevi kevu kayu ' +
    'क्या कैसे कैसा कैसी कौन कौनसा कौनसी कितना कितने कितनी कब क्यों क्यूं कहाँ कहां बताओ बताइए बताइये ' +
    'શું કેમ કેટલા કેટલું કેટલી કેટલો ક્યારે ક્યાં કેવી કેવું કેવા કોણ કઈ કયું કયા'
  ).split(' '),
);

/** A sentence such as "I need a website", where a name was asked for. */
const TALKS_ABOUT_WORK =
  /^(?:(?:i|we) (?:want|need|have|am looking|are looking|would like)|give me|show me|mujhe|muje|mane|hume|humein|hamein|hame)\b/;

const CANCELS =
  /^(?:cancel|stop|exit|quit|never ?mind|leave it|not now|rehne do|rahne do|(?:i )?(?:don'?t|do not) want (?:a |the |to )?(?:call|book|continue).*|(?:call )?(?:nahi|nahin) (?:chahiye|karna|karni))[.!]?$/;

const normalize = (raw: string) => raw.toLowerCase().replace(/’/g, "'").trim();

export const cancelsBooking = (raw: string) => CANCELS.test(normalize(raw));

/** True when the visitor asked us something instead of answering the booking question. */
export function asksSomething(field: BookingField, raw: string): boolean {
  if ((field === 'mobile' || field === 'email') && 'value' in checkAnswer(field, raw)) return false;
  const text = normalize(raw);
  const words = text.split(/[\s,.!?।]+/).filter(Boolean);
  if (/\?\s*$/.test(text) || ASKS.test(text)) return true;
  // The last two answers are free text, where "bataiye" or "I need" is a normal part of the answer.
  if (field === 'solution' || field === 'extra') return false;
  if (words.some((word) => QUESTION_WORDS.has(word))) return true;
  if (field !== 'name' && field !== 'company') return false;
  return (
    TALKS_ABOUT_WORK.test(text) ||
    wantsCall(text) ||
    (field === 'name' && cleanName(raw.trim()).split(/\s+/).length > 6)
  );
}
