import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import type { CountryCode } from 'libphonenumber-js';
import {
  COUNTRIES,
  DEFAULT_COUNTRY,
  EMAIL_ERROR,
  PHONE_ERROR,
  getCountryOption,
  normalizeEmail,
  validateEmailField,
  validatePhone,
  validatePhoneField,
} from '@/lib/formValidation';
import { ENQUIRY_FAILURE_MESSAGE, ENQUIRY_SUCCESS_MESSAGE, submitEnquiry } from '@/lib/submitEnquiry';

type Props = {
  id?: string;
  className?: string;
  compact?: boolean;
};

type FormErrors = {
  name?: string;
  company?: string;
  email?: string;
  mobile?: string;
  business_type?: string;
  solution_interest?: string;
};

const businessTypes = [
  'Interior & design studio',
  'Jewellery & retail',
  'Professional services',
  'Manufacturing & distribution',
  'Healthcare & clinics',
  'Real estate',
  'E-commerce',
  'Other',
];

const interestOptions = [
  'AI-enabled website or web app',
  'CRM & ERP system',
  'Business automation & AI agents',
  'Not sure yet — advise me',
];

const baseInput =
  'w-full rounded-md border bg-white px-4 py-3 text-[14px] text-slate-900 placeholder:text-slate-400 dark:bg-night-950 dark:text-white dark:placeholder:text-slate-500 outline-none transition box-border';
const okInput = 'border-slate-200 focus:border-blue-500 dark:border-white/15 dark:focus:border-blue-400';
const badInput = 'border-red-400 bg-red-50/40 dark:bg-red-950/40 focus:border-red-500';
const labelClass = 'mb-2 block text-[11px] tracking-[0.14em] uppercase text-slate-500 dark:text-slate-300 font-mono';

const fieldClass = (invalid?: string) => `${baseInput} ${invalid ? badInput : okInput}`;

const errorId = (id: string, field: string) => `${id}-${field}-error`;

export default function AuditForm({ id = 'audit-form', className = '' }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState<CountryCode>(DEFAULT_COUNTRY);
  const [errors, setErrors] = useState<FormErrors>({});

  const submittingRef = useRef(false);

  const selectedCountry = getCountryOption(country);

  const focusField = (field: keyof FormErrors) => {
    const domIds: Record<keyof FormErrors, string> = {
      name: `${id}-name`,
      company: `${id}-company`,
      email: `${id}-email`,
      mobile: `${id}-mobile`,
      business_type: `${id}-business-type`,
      solution_interest: `${id}-interest`,
    };
    requestAnimationFrame(() => document.getElementById(domIds[field])?.focus());
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (errors.email && !validateEmailField(value)) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    if (errors.mobile && !validatePhoneField(value, country)) {
      setErrors((prev) => ({ ...prev, mobile: undefined }));
    }
  };

  const handleCountryChange = (next: CountryCode) => {
    setCountry(next);
    if (errors.mobile && !validatePhoneField(phone, next)) {
      setErrors((prev) => ({ ...prev, mobile: undefined }));
    }
  };

  const completeSuccess = (form: HTMLFormElement) => {
    form.reset();
    setStatus('success');
    setErrorMsg('');
    setMessage('');
    setEmail('');
    setPhone('');
    setCountry(DEFAULT_COUNTRY);
    setErrors({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    // Anti-spam: quietly accept without sending anything.
    const trap = String(formData.get('company_alt') || '').trim();
    if (trap) {
      setStatus('success');
      setErrors({});
      setErrorMsg('');
      return;
    }

    const name = String(formData.get('name') || '').trim();
    const company = String(formData.get('company') || '').trim();
    const businessType = String(formData.get('business_type') || '').trim();
    const interest = String(formData.get('solution_interest') || '').trim();

    const nextErrors: FormErrors = {};
    if (!name) nextErrors.name = 'Please enter your name.';
    if (!company) nextErrors.company = 'Please enter your company name.';

    const emailError = validateEmailField(email);
    if (emailError) nextErrors.email = emailError;

    const phoneError = validatePhoneField(phone, country);
    if (phoneError) nextErrors.mobile = phoneError;

    if (!businessType) nextErrors.business_type = 'Please select your business type.';
    if (!interest) nextErrors.solution_interest = 'Please select a solution.';

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      setErrorMsg('');
      const order: (keyof FormErrors)[] = [
        'name',
        'company',
        'email',
        'mobile',
        'business_type',
        'solution_interest',
      ];
      const first = order.find((key) => nextErrors[key]);
      if (first) focusField(first);
      return;
    }

    const phoneResult = validatePhone(phone, country);
    const normalizedEmail = normalizeEmail(email);
    const messageText = String(formData.get('message') || '').trim();

    submittingRef.current = true;
    setStatus('sending');
    setErrorMsg('');

    try {
      const result = await submitEnquiry({
        source: id.startsWith('contact') ? 'contact-page' : 'home-page',
        name,
        company,
        email: normalizedEmail,
        mobile: phoneResult.e164,
        mobile_country: country,
        mobile_display: phoneResult.formatted,
        business_type: businessType,
        solution_interest: interest,
        message: messageText,
        consent: 'yes',
      });

      if (result.ok === true) {
        completeSuccess(form);
        return;
      }

      if (result.code === 'INVALID_EMAIL') {
        setErrors((prev) => ({ ...prev, email: EMAIL_ERROR }));
        focusField('email');
      } else if (result.code === 'INVALID_PHONE') {
        setErrors((prev) => ({ ...prev, mobile: PHONE_ERROR }));
        focusField('mobile');
      }

      setStatus('error');
      setErrorMsg(result.message || ENQUIRY_FAILURE_MESSAGE);
    } catch {
      setStatus('error');
      setErrorMsg(ENQUIRY_FAILURE_MESSAGE);
    } finally {
      submittingRef.current = false;
    }
  };

  if (status === 'success') {
    return (
      <div
        id={id}
        className={`relative rounded-[24px] border border-blue-200 bg-white dark:border-white/10 dark:bg-night-900 p-8 md:p-10 ${className}`}
      >
        <span className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center mb-6">
          <i className="ri-check-line w-6 h-6 flex items-center justify-center text-white text-xl"></i>
        </span>
        <p className="text-[10px] tracking-[0.3em] uppercase text-blue-700 dark:text-blue-300 font-mono mb-4">Request received</p>
        <h3
          className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-slate-950 dark:text-white tracking-tight mb-3"
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
        >
          Thank you for contacting VYSON AI!
        </h3>
        <p className="text-[14px] leading-[1.8] text-slate-600 dark:text-slate-300 max-w-[440px]">
          {ENQUIRY_SUCCESS_MESSAGE.replace('Thank you for contacting VYSON AI! ', '')}
        </p>
        <p className="mt-4 flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-400">
          <i className="ri-shield-check-line w-3.5 h-3.5 flex items-center justify-center mt-0.5"></i>
          <span>
            Your enquiry has been saved to our records. If it is urgent, write to{' '}
            <a href="mailto:viijetar@vysonai.com" className="text-blue-700 dark:text-blue-300 hover:underline">
              viijetar@vysonai.com
            </a>
            .
          </span>
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-7 inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-slate-500 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition cursor-pointer font-mono"
        >
          Send another request
          <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
        </button>
      </div>
    );
  }

  return (
    <form
      id={id}
      method="POST"
      noValidate
      onSubmit={handleSubmit}
      className={`relative rounded-[24px] border border-slate-200 bg-white dark:border-white/10 dark:bg-night-900 dark:[color-scheme:dark] p-6 md:p-8 box-border ${className}`}
    >
      {/* Spam trap */}
      <div className="form-alt-field" aria-hidden="true">
        <label htmlFor={`${id}-company-alt`}>Company website</label>
        <input
          id={`${id}-company-alt`}
          name="company_alt"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          readOnly
        />
      </div>

      <p className="text-[10px] tracking-[0.3em] uppercase text-blue-700 dark:text-blue-300 font-mono mb-4">
        <span className="inline-block w-6 h-px bg-blue-700/70 align-middle mr-3"></span>
        Free 30-minute Solution Discovery Call
      </p>
      <h3
        className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-slate-950 dark:text-white tracking-tight"
        style={{ fontFamily: '"Cormorant Garamond", serif' }}
      >
        Book your 30 minutes.
      </h3>
      <p className="mt-2 text-[13.5px] leading-[1.75] text-slate-600 dark:text-slate-300">
        A short conversation about how your business runs today — and what could be simpler.
      </p>

      <div className="mt-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="min-w-0">
            <label htmlFor={`${id}-name`} className={labelClass}>
              Your name <span className="text-blue-600 dark:text-blue-400">*</span>
            </label>
            <input
              id={`${id}-name`}
              name="name"
              type="text"
              required
              maxLength={60}
              autoComplete="name"
              placeholder="e.g. Rahul Sharma"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? errorId(id, 'name') : undefined}
              onChange={() => {
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              className={fieldClass(errors.name)}
            />
            {errors.name && (
              <p id={errorId(id, 'name')} role="alert" className="mt-1.5 text-[11.5px] leading-snug text-red-600 dark:text-red-300">
                {errors.name}
              </p>
            )}
          </div>
          <div className="min-w-0">
            <label htmlFor={`${id}-company`} className={labelClass}>
              Company name <span className="text-blue-600 dark:text-blue-400">*</span>
            </label>
            <input
              id={`${id}-company`}
              name="company"
              type="text"
              required
              maxLength={80}
              autoComplete="organization"
              placeholder="e.g. Meridian Studio"
              aria-invalid={errors.company ? true : undefined}
              aria-describedby={errors.company ? errorId(id, 'company') : undefined}
              onChange={() => {
                if (errors.company) setErrors((prev) => ({ ...prev, company: undefined }));
              }}
              className={fieldClass(errors.company)}
            />
            {errors.company && (
              <p id={errorId(id, 'company')} role="alert" className="mt-1.5 text-[11.5px] leading-snug text-red-600 dark:text-red-300">
                {errors.company}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="min-w-0">
            <label htmlFor={`${id}-email`} className={labelClass}>
              Business email <span className="text-blue-600 dark:text-blue-400">*</span>
            </label>
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              required
              maxLength={100}
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => handleEmailChange(e.target.value)}
              onBlur={() => {
                setErrors((prev) => ({ ...prev, email: validateEmailField(email) }));
              }}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? errorId(id, 'email') : undefined}
              className={fieldClass(errors.email)}
            />
            {errors.email && (
              <p id={errorId(id, 'email')} role="alert" className="mt-1.5 text-[11.5px] leading-snug text-red-600 dark:text-red-300">
                {errors.email}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <label htmlFor={`${id}-mobile`} className={labelClass}>
              Mobile number <span className="text-blue-600 dark:text-blue-400">*</span>
            </label>
            <div
              className={`flex items-stretch w-full rounded-md border bg-white dark:bg-night-950 transition box-border ${
                errors.mobile ? 'border-red-400 bg-red-50/40 dark:bg-red-950/40 focus-within:border-red-500' : 'border-slate-200 focus-within:border-blue-500 dark:border-white/15 dark:focus-within:border-blue-400'
              }`}
            >
              <div className="relative shrink-0">
                <select
                  aria-label="Country code"
                  value={country}
                  onChange={(e) => handleCountryChange(e.target.value as CountryCode)}
                  title={selectedCountry.name}
                  className="h-full w-[92px] appearance-none rounded-l-md border-r border-slate-200 dark:border-white/15 bg-transparent pl-3 pr-6 text-[13px] text-slate-800 dark:text-white outline-none cursor-pointer"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.iso2} value={c.iso2}>
                      {c.flag} +{c.dial}
                    </option>
                  ))}
                </select>
                <i className="ri-arrow-down-s-line absolute right-1.5 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center text-slate-400 pointer-events-none"></i>
              </div>
              <input
                id={`${id}-mobile`}
                name="mobile"
                type="tel"
                inputMode="tel"
                required
                maxLength={22}
                autoComplete="tel"
                placeholder={country === 'IN' ? '98765 43210' : 'Phone number'}
                value={phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                onBlur={() => {
                  setErrors((prev) => ({ ...prev, mobile: validatePhoneField(phone, country) }));
                }}
                aria-invalid={errors.mobile ? true : undefined}
                aria-describedby={errors.mobile ? errorId(id, 'mobile') : undefined}
                className="flex-1 min-w-0 bg-transparent px-3 py-3 text-[14px] text-slate-900 placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500 outline-none"
              />
            </div>
            {errors.mobile ? (
              <p id={errorId(id, 'mobile')} role="alert" className="mt-1.5 text-[11.5px] leading-snug text-red-600 dark:text-red-300">
                {errors.mobile}
              </p>
            ) : (
              <p className="mt-1.5 text-[11px] leading-snug text-slate-400">
                Include your country code if it differs from {selectedCountry.name}.
              </p>
            )}
          </div>
        </div>

        <div className="min-w-0">
          <label htmlFor={`${id}-business-type`} className={labelClass}>
            What type of business do you operate? <span className="text-blue-600 dark:text-blue-400">*</span>
          </label>
          <select
            id={`${id}-business-type`}
            name="business_type"
            required
            defaultValue=""
            aria-invalid={errors.business_type ? true : undefined}
            aria-describedby={errors.business_type ? errorId(id, 'business_type') : undefined}
            onChange={() => {
              if (errors.business_type) setErrors((prev) => ({ ...prev, business_type: undefined }));
            }}
            className={`${fieldClass(errors.business_type)} cursor-pointer`}
          >
            <option value="" disabled>
              Select your business type
            </option>
            {businessTypes.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          {errors.business_type && (
            <p
              id={errorId(id, 'business_type')}
              role="alert"
              className="mt-1.5 text-[11.5px] leading-snug text-red-600 dark:text-red-300"
            >
              {errors.business_type}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor={`${id}-interest`} className={labelClass}>
            What kind of solution are you looking for? <span className="text-blue-600 dark:text-blue-400">*</span>
          </label>
          <select
            id={`${id}-interest`}
            name="solution_interest"
            required
            defaultValue=""
            aria-invalid={errors.solution_interest ? true : undefined}
            aria-describedby={errors.solution_interest ? errorId(id, 'solution_interest') : undefined}
            onChange={() => {
              if (errors.solution_interest) setErrors((prev) => ({ ...prev, solution_interest: undefined }));
            }}
            className={`${fieldClass(errors.solution_interest)} cursor-pointer`}
          >
            <option value="" disabled>
              Select a solution
            </option>
            {interestOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {errors.solution_interest && (
            <p
              id={errorId(id, 'solution_interest')}
              role="alert"
              className="mt-1.5 text-[11.5px] leading-snug text-red-600 dark:text-red-300"
            >
              {errors.solution_interest}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor={`${id}-message`} className={labelClass}>
            Message <span className="text-slate-400 normal-case tracking-normal">(optional)</span>
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={4}
            maxLength={500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what takes up most of your day, or where you feel the business is held back."
            className={`${baseInput} ${okInput} resize-y`}
          ></textarea>
          <p className="mt-1 text-right text-[10px] text-slate-400 font-mono tabular-nums">{message.length}/500</p>
        </div>

        <div className="flex items-start gap-3 text-[12.5px] leading-[1.7] text-slate-600 dark:text-slate-300">
          <input
            id={`${id}-consent`}
            type="checkbox"
            name="consent"
            value="yes"
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-blue-700 cursor-pointer"
          />
          <p className="min-w-0">
            <label htmlFor={`${id}-consent`} className="cursor-pointer">
              I am happy to be contacted about the discovery call on email or phone.
            </label>{' '}
            <span className="text-slate-500 dark:text-slate-400">
              Read our{' '}
              <Link
                to="/privacy-policy"
                className="text-blue-700 underline decoration-blue-200 underline-offset-2 hover:decoration-blue-700 dark:text-blue-300 dark:decoration-blue-300/40 dark:hover:decoration-blue-300 transition-colors cursor-pointer"
              >
                Privacy Policy
              </Link>{' '}
              to see how we handle your details.
            </span>
          </p>
        </div>

        {status === 'error' && (
          <p
            role="alert"
            className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-[12.5px] leading-relaxed text-red-700 dark:border-red-400/40 dark:bg-red-950/50 dark:text-red-200"
          >
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-blue-700 px-6 py-3.5 text-[14px] font-medium text-white hover:bg-slate-900 dark:hover:bg-blue-500 transition cursor-pointer whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Book my free discovery call'}
          {status !== 'sending' && (
            <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
          )}
        </button>

        <p className="flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-400">
          <i className="ri-lock-2-line w-3.5 h-3.5 flex items-center justify-center mt-0.5"></i>
          <span>Your details stay private and are used only to arrange the call.</span>
        </p>
      </div>
    </form>
  );
}