import {
  parsePhoneNumberFromString,
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from 'libphonenumber-js';

export type CountryOption = {
  iso2: CountryCode;
  name: string;
  dial: string;
  flag: string;
};

export const DEFAULT_COUNTRY: CountryCode = 'IN';

const PREFERRED_ORDER: CountryCode[] = [
  'IN',
  'AE',
  'AU',
  'CA',
  'DE',
  'FR',
  'GB',
  'IT',
  'MY',
  'NL',
  'NZ',
  'QA',
  'SA',
  'SG',
  'US',
  'ZA',
];

const flagFor = (iso2: string) =>
  iso2.replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));

type DisplayNamesLike = { of: (code: string) => string | undefined };

let regionNames: DisplayNamesLike | null = null;
try {
  const DisplayNamesCtor = (
    Intl as unknown as {
      DisplayNames?: new (locales: string[], options: { type: string }) => DisplayNamesLike;
    }
  ).DisplayNames;
  if (DisplayNamesCtor) {
    regionNames = new DisplayNamesCtor(['en'], { type: 'region' });
  }
} catch {
  regionNames = null;
}

const nameFor = (iso2: string): string => {
  try {
    return regionNames?.of(iso2) || iso2;
  } catch {
    return iso2;
  }
};

const allCountries: CountryOption[] = getCountries().map((iso2) => ({
  iso2,
  name: nameFor(iso2),
  dial: getCountryCallingCode(iso2),
  flag: flagFor(iso2),
}));

const preferred = PREFERRED_ORDER.map((iso2) => allCountries.find((c) => c.iso2 === iso2)).filter(
  (c): c is CountryOption => Boolean(c),
);

const rest = allCountries
  .filter((c) => !PREFERRED_ORDER.includes(c.iso2))
  .sort((a, b) => a.name.localeCompare(b.name, 'en'));

export const COUNTRIES: CountryOption[] = [...preferred, ...rest];

export const getCountryOption = (iso2: CountryCode): CountryOption =>
  COUNTRIES.find((c) => c.iso2 === iso2) ??
  ({ iso2, name: iso2, dial: getCountryCallingCode(iso2), flag: flagFor(iso2) } as CountryOption);

/* ------------------------------------------------------------------ */
/*  Email                                                              */
/* ------------------------------------------------------------------ */

export const EMAIL_ERROR = 'Please enter a valid email address.';
export const PHONE_ERROR = 'Please enter a valid mobile number.';

const LOCAL_PART = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const DOMAIN_PART =
  /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const TLD_PART = /^[A-Za-z]{2,63}$/;

/** Trims and lowercases an email so it can be stored consistently. */
export const normalizeEmail = (raw: string): string => raw.trim().toLowerCase();

/**
 * Strict format check: one @, a valid local part, a domain with at least one dot,
 * a real alphabetic TLD, and no consecutive dots anywhere.
 */
export const isValidEmail = (raw: string): boolean => {
  const email = raw.trim();
  if (!email || email.length > 254) return false;
  if (/\s/.test(email)) return false;
  if (email.includes('..')) return false;
  if (email.indexOf('@') !== email.lastIndexOf('@')) return false;

  const at = email.indexOf('@');
  if (at <= 0) return false;

  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  if (!local || !domain) return false;
  if (local.length > 64) return false;
  if (!LOCAL_PART.test(local)) return false;
  if (!DOMAIN_PART.test(domain)) return false;

  const tld = domain.slice(domain.lastIndexOf('.') + 1);
  return TLD_PART.test(tld);
};

export const validateEmailField = (raw: string): string | undefined => {
  if (!raw.trim()) return 'Please enter your business email.';
  return isValidEmail(raw) ? undefined : EMAIL_ERROR;
};

/* ------------------------------------------------------------------ */
/*  Phone                                                              */
/* ------------------------------------------------------------------ */

const ALLOWED_PHONE_CHARS = /^[0-9+\-().\s]+$/;

/** Keeps a leading + (if the user typed one) and strips every separator. */
export const normalizePhoneInput = (raw: string): string => {
  const trimmed = raw.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  return hasPlus ? `+${digits}` : digits;
};

export type PhoneValidation = {
  ok: boolean;
  e164: string;
  formatted: string;
  country?: CountryCode;
};

const failed: PhoneValidation = { ok: false, e164: '', formatted: '' };

export const validatePhone = (raw: string, selectedCountry: CountryCode): PhoneValidation => {
  const trimmed = raw.trim();
  if (!trimmed) return failed;
  if (!ALLOWED_PHONE_CHARS.test(trimmed)) return failed;

  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 4 || digits.length > 17) return failed;

  const candidate = normalizePhoneInput(trimmed);

  try {
    const parsed = parsePhoneNumberFromString(candidate, selectedCountry);
    if (!parsed) return failed;
    if (!parsed.isValid()) return failed;

    return {
      ok: true,
      e164: parsed.number,
      formatted: parsed.formatInternational(),
      country: parsed.country,
    };
  } catch {
    return failed;
  }
};

export const validatePhoneField = (raw: string, selectedCountry: CountryCode): string | undefined => {
  if (!raw.trim()) return 'Please enter your mobile number.';
  return validatePhone(raw, selectedCountry).ok ? undefined : PHONE_ERROR;
};