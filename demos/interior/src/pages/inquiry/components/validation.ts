export type InquiryValues = {
  name: string;
  email: string;
  phone: string;
  city: string;
  project_type: string;
  budget: string;
  timeline: string;
  message: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryValues, string>>;

export const initialInquiryValues: InquiryValues = {
  name: '',
  email: '',
  phone: '',
  city: '',
  project_type: '',
  budget: '',
  timeline: '',
  message: '',
};

export const FIELD_ORDER: (keyof InquiryValues)[] = [
  'name',
  'email',
  'phone',
  'city',
  'project_type',
  'budget',
  'timeline',
  'message',
];

export const FIELD_IDS: Record<keyof InquiryValues, string> = {
  name: 'inq-name',
  email: 'inq-email',
  phone: 'inq-phone',
  city: 'inq-city',
  project_type: 'inq-type',
  budget: 'inq-budget',
  timeline: 'inq-timeline',
  message: 'inq-message',
};

export const MESSAGE_LIMIT = 500;
export const MESSAGE_MIN = 20;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

/** The number in the form the enquiry endpoint takes, or '' when it is not one. Ten digits means India. */
export function toMobile(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const mobile = phone.trim().startsWith('+') ? digits : digits.length === 10 ? `91${digits}` : '';
  return /^[1-9]\d{6,14}$/.test(mobile) ? `+${mobile}` : '';
}

/** Validates a single field so inline feedback stays consistent everywhere. */
export function validateField(field: keyof InquiryValues, values: InquiryValues): string | undefined {
  const value = values[field].trim();

  switch (field) {
    case 'name':
      if (!value) return 'Please tell us your name.';
      if (value.length < 2) return 'A name of at least two characters, please.';
      return undefined;

    case 'email':
      if (!value) return 'We need an email to reply to.';
      if (!EMAIL_RE.test(value)) return 'That email address does not look complete.';
      return undefined;

    case 'phone':
      if (!value) return 'We need a number to call you back.';
      if (!toMobile(value)) return 'Please check the number. Outside India, start with + and the country code.';
      return undefined;

    case 'city':
      if (value.length > 90) return 'Please keep the city under 90 characters.';
      return undefined;

    case 'project_type':
      if (!value) return 'Choose the type of project.';
      return undefined;

    case 'message':
      if (!value) return 'A few words about the space help us reply properly.';
      if (value.length < MESSAGE_MIN) return `Could you add a little more — ${MESSAGE_MIN} characters or so.`;
      return undefined;

    default:
      return undefined;
  }
}

export function validateInquiry(values: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {};
  FIELD_ORDER.forEach((field) => {
    const error = validateField(field, values);
    if (error) errors[field] = error;
  });
  return errors;
}

/** A short, human-readable reference so the sender can quote it in a reply. */
export function buildReference(): string {
  const year = new Date().getFullYear();
  const serial = String(Math.floor(1000 + Math.random() * 9000));
  return `AN-${year}-${serial}`;
}