import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  FIELD_IDS,
  FIELD_ORDER,
  MESSAGE_LIMIT,
  MESSAGE_MIN,
  buildReference,
  initialInquiryValues,
  toMobile,
  validateField,
  validateInquiry,
  type InquiryErrors,
  type InquiryValues,
} from './validation';
import { clearDraft, formatSavedAt, hasDraftContent, readDraft, writeDraft } from './draft';

/** The main website's enquiry endpoint, api/lead.ts, which emails the VYSON AI team. */
const SUBMIT_URL = '/api/lead';

const PROJECT_TYPES = ['Residential — full home', 'Residential — single room', 'Renovation / restoration', 'Hospitality / restaurant', 'Retail / office', 'Something else'];
const BUDGETS = ['Under ₹15 lakh', '₹15 – 40 lakh', '₹40 – 80 lakh', '₹80 lakh – 1.5 crore', 'Above ₹1.5 crore', 'Not sure yet'];
const TIMELINES = ['Ready to start', 'Within 3 months', '3 – 6 months', '6 – 12 months', 'Just exploring'];

const baseInput = 'w-full box-border rounded-md border bg-white px-4 py-3 text-sm text-foreground-950 placeholder:text-foreground-400 focus:outline-none focus:ring-1 transition-colors';
const inputCls = `${baseInput} border-background-300 focus:border-primary-500 focus:ring-primary-500/30`;
const inputErrorCls = `${baseInput} border-accent-400 bg-accent-50/40 focus:border-accent-600 focus:ring-accent-500/30`;
const labelCls = 'block text-[11px] uppercase tracking-[0.2em] text-foreground-600 mb-2';
const quietActionCls = 'mono whitespace-nowrap w-fit shrink-0 cursor-pointer rounded-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white';

type Status = 'idle' | 'submitting' | 'success' | 'error';

function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-accent-800">
      <span className="w-3.5 h-3.5 mt-px flex items-center justify-center shrink-0"><i className="ri-error-warning-line" /></span>
      <span>{children}</span>
    </p>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  className = '',
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className={labelCls}>
        {label}
        {hint && <span className="normal-case tracking-normal text-foreground-400"> ({hint})</span>}
      </label>
      {children}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}

function Select({
  id,
  name,
  value,
  onChange,
  onBlur,
  invalid,
  placeholder,
  options,
  describedBy,
}: {
  id: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  invalid: boolean;
  placeholder: string;
  options: string[];
  describedBy?: string;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={`${invalid ? inputErrorCls : inputCls} appearance-none pr-11 cursor-pointer`}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center text-foreground-500">
        <i className="ri-arrow-down-s-line" />
      </span>
    </div>
  );
}

export default function InquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const [values, setValues] = useState<InquiryValues>(initialInquiryValues);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof InquiryValues, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState<{ name: string; email: string; projectType: string; timeline: string; reference: string } | null>(null);

  const skipPersistRef = useRef(true);
  const [draftReady, setDraftReady] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [restored, setRestored] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [discarded, setDiscarded] = useState(false);

  // Restore a previous draft once, on mount.
  useEffect(() => {
    const draft = readDraft();
    if (draft) {
      setValues(draft.values);
      setSavedAt(draft.savedAt);
      setRestored(true);
    }
    setDraftReady(true);
  }, []);

  // Persist quietly while the visitor types.
  useEffect(() => {
    if (!draftReady || status === 'success' || !hasDraftContent(values)) return undefined;
    // Don't rewrite a draft we have just restored — the notice should stay put until they edit.
    if (skipPersistRef.current) {
      skipPersistRef.current = false;
      return undefined;
    }
    const timer = window.setTimeout(() => {
      writeDraft(values);
      setSavedAt(Date.now());
      setRestored(false);
    }, 600);
    return () => window.clearTimeout(timer);
  }, [values, draftReady, status]);

  const setField = (field: keyof InquiryValues, raw: string) => {
    const next = field === 'message' ? raw.slice(0, MESSAGE_LIMIT) : raw;
    const nextValues: InquiryValues = { ...values, [field]: next };
    setValues(nextValues);
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, nextValues) }));
    }
    if (formError) {
      setFormError('');
      setStatus('idle');
    }
    if (discarded) setDiscarded(false);
  };

  const blurField = (field: keyof InquiryValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }));
  };

  const resetForm = () => {
    setValues(initialInquiryValues);
    setErrors({});
    setTouched({});
    setFormError('');
    setSubmitted(null);
    setStatus('idle');
    setSavedAt(null);
    setRestored(false);
    setConfirmDiscard(false);
    setDiscarded(false);
    formRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  const discardDraft = () => {
    clearDraft();
    setValues(initialInquiryValues);
    setErrors({});
    setTouched({});
    setFormError('');
    setStatus('idle');
    setSavedAt(null);
    setRestored(false);
    setConfirmDiscard(false);
    setDiscarded(true);
    document.getElementById(FIELD_IDS.name)?.focus();
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const data = new FormData(event.currentTarget);

    // Anti-spam check: silently accept if a bot filled the auxiliary field.
    const trap = String(data.get('website_alt') ?? '').trim();
    if (trap.length > 0) {
      clearDraft();
      setSubmitted({
        name: values.name.trim() || 'there',
        email: values.email.trim(),
        projectType: values.project_type,
        timeline: values.timeline,
        reference: buildReference(),
      });
      setStatus('success');
      return;
    }

    const nextErrors = validateInquiry(values);
    setErrors(nextErrors);
    setTouched(FIELD_ORDER.reduce((acc, field) => ({ ...acc, [field]: true }), {} as Record<keyof InquiryValues, boolean>));

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus('error');
      setFormError('A few details still need attention — they are marked below.');
      document.getElementById(FIELD_IDS[firstInvalid])?.focus();
      return;
    }

    const payload = {
      source: 'Interior demo website',
      name: values.name.trim(),
      company: 'None',
      email: values.email.trim(),
      mobile: toMobile(values.phone),
      solution_interest: 'Website like the interior studio demo',
      message: [
        `Project type: ${values.project_type}`,
        `City: ${values.city.trim() || 'Not shared'}`,
        `Budget: ${values.budget || 'Not shared'}`,
        `Timeline: ${values.timeline || 'Not shared'}`,
        '',
        values.message.trim(),
      ].join('\n'),
    };

    setStatus('submitting');
    setFormError('');

    try {
      const response = await fetch(SUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        clearDraft();
        setSavedAt(null);
        setRestored(false);
        setSubmitted({
          name: values.name.trim() || 'there',
          email: values.email.trim(),
          projectType: values.project_type,
          timeline: values.timeline,
          reference: buildReference(),
        });
        setStatus('success');
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }

      setStatus('error');
      setFormError('We could not send your inquiry. Please try again in a moment.');
    } catch {
      setStatus('error');
      setFormError('We could not reach the studio just now. Please check your connection and try again.');
    }
  };

  if (status === 'success' && submitted) {
    const details = [
      { label: 'Reference', value: submitted.reference },
      { label: 'Reply to', value: submitted.email || '—' },
      { label: 'Project', value: submitted.projectType || 'Not specified' },
      { label: 'Ideal start', value: submitted.timeline || 'Not specified' },
    ];

    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="border border-foreground-950/10 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-4 focus-visible:ring-offset-background-50"
      >
        <div className="border-b border-foreground-950/10 px-6 py-8 md:px-10 md:py-12">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-accent-500 text-background-50 flex items-center justify-center text-base">
              <i className="ri-check-line" />
            </span>
            <p className="mono text-foreground-500">Inquiry received</p>
          </div>
          <h3 className="t-h3 mt-6 max-w-[620px]">
            <span className="block">Thank You!</span>
            <span className="block text-foreground-500">Your Vision Has Reached Us.</span>
          </h3>

          <div className="mt-6 max-w-[600px] space-y-4">
            <p className="t-body text-foreground-900">
              You&rsquo;ve just experienced a glimpse of what&rsquo;s possible with VYSON AI.
            </p>
            <p className="t-body text-foreground-700">
              Imagine this experience transformed around <strong className="font-medium text-foreground-950">YOUR</strong> brand — with
              breathtaking 3D environments, immersive interactions, cinematic animations, intelligent design and next-level digital
              experiences that make your business impossible to ignore.
            </p>
            <p className="t-body text-foreground-700">
              Whether you want a sophisticated business website or an extraordinary, fully immersive 3D digital experience, we&rsquo;re
              excited to explore what&rsquo;s possible for your brand.
            </p>
            <p className="t-body text-foreground-700">
              Your enquiry has been successfully submitted. Our team will review your requirements and send you an email soon with the
              next steps.
            </p>
          </div>

          <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-foreground-500">
            <span className="w-3.5 h-3.5 mt-px flex items-center justify-center shrink-0"><i className="ri-delete-bin-line" /></span>
            <span>Your saved draft has been removed from this browser. Keep the reference below if you write again.</span>
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 px-6 py-8 md:px-10">
          {details.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="mono text-foreground-500">{item.label}</dt>
              <dd className="mt-2 text-sm text-foreground-900 break-words">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 border-t border-foreground-950/10 px-6 py-6 md:px-10">
          <button
            type="button"
            onClick={resetForm}
            className="whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-md bg-primary-500 hover:bg-primary-600 text-background-50 px-6 py-3 text-sm tracking-wide cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            Send another inquiry
            <span className="w-4 h-4 flex items-center justify-center"><i className="ri-arrow-right-line" /></span>
          </button>
          <Link
            to="/projects"
            className="whitespace-nowrap inline-flex items-center justify-center rounded-md border border-foreground-950/15 px-6 py-3 text-sm text-foreground-900 hover:border-foreground-950/40 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            Browse selected projects
          </Link>
        </div>
      </div>
    );
  }

  const messageRemaining = MESSAGE_LIMIT - values.message.length;
  const messageTooShort = values.message.trim().length > 0 && values.message.trim().length < MESSAGE_MIN;
  const showDraftBar = Boolean(savedAt) || discarded;

  return (
    <form
      ref={formRef}
      id="project-inquiry"
      onSubmit={onSubmit}
      noValidate
      className="border border-foreground-950/10 bg-white p-6 md:p-10"
    >
      {showDraftBar && (
        <div className="mb-6 flex flex-col gap-3 border-b border-foreground-950/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-xs leading-relaxed text-foreground-600" role="status" aria-live="polite">
            <span className="w-3.5 h-3.5 mt-px flex items-center justify-center shrink-0">
              <i className={discarded ? 'ri-check-line' : 'ri-save-3-line'} />
            </span>
            <span>
              {discarded
                ? 'Saved draft discarded — nothing is kept in this browser.'
                : `${restored ? 'Draft restored' : 'Draft saved'} on this device ${savedAt ? formatSavedAt(savedAt) : ''}. It is sent only when you press send.`}
            </span>
          </p>

          {savedAt && (
            <div className="flex items-center gap-4 sm:shrink-0">
              {confirmDiscard ? (
                <>
                  <button
                    type="button"
                    onClick={discardDraft}
                    className={`${quietActionCls} text-accent-800 hover:text-accent-900`}
                  >
                    Discard
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDiscard(false)}
                    className={`${quietActionCls} text-foreground-600 hover:text-foreground-900`}
                  >
                    Keep
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDiscard(true)}
                  className={`${quietActionCls} text-foreground-600 u-line hover:text-foreground-900`}
                  aria-label="Discard saved draft and clear the form"
                >
                  Discard draft
                </button>
              )}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5 md:gap-x-5 md:gap-y-6">
        <Field id="inq-name" label="Your name" error={errors.name}>
          <input
            id="inq-name"
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Aarav Mehta"
            value={values.name}
            onChange={(e) => setField('name', e.target.value)}
            onBlur={() => blurField('name')}
            aria-invalid={Boolean(errors.name) || undefined}
            aria-describedby={errors.name ? 'inq-name-error' : undefined}
            className={errors.name ? inputErrorCls : inputCls}
          />
        </Field>

        <Field id="inq-email" label="Email" error={errors.email}>
          <input
            id="inq-email"
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            onBlur={() => blurField('email')}
            aria-invalid={Boolean(errors.email) || undefined}
            aria-describedby={errors.email ? 'inq-email-error' : undefined}
            className={errors.email ? inputErrorCls : inputCls}
          />
        </Field>

        <Field id="inq-phone" label="Phone" error={errors.phone}>
          <input
            id="inq-phone"
            name="phone"
            type="tel"
            maxLength={30}
            autoComplete="tel"
            placeholder="+91 98250 00000"
            value={values.phone}
            onChange={(e) => setField('phone', e.target.value)}
            onBlur={() => blurField('phone')}
            aria-invalid={Boolean(errors.phone) || undefined}
            aria-describedby={errors.phone ? 'inq-phone-error' : undefined}
            className={errors.phone ? inputErrorCls : inputCls}
          />
        </Field>

        <Field id="inq-city" label="Project city" error={errors.city}>
          <input
            id="inq-city"
            name="city"
            type="text"
            maxLength={90}
            autoComplete="address-level2"
            placeholder="Ahmedabad"
            value={values.city}
            onChange={(e) => setField('city', e.target.value)}
            onBlur={() => blurField('city')}
            aria-invalid={Boolean(errors.city) || undefined}
            aria-describedby={errors.city ? 'inq-city-error' : undefined}
            className={errors.city ? inputErrorCls : inputCls}
          />
        </Field>

        <Field id="inq-type" label="Project type" error={errors.project_type}>
          <Select
            id="inq-type"
            name="project_type"
            value={values.project_type}
            onChange={(value) => setField('project_type', value)}
            onBlur={() => blurField('project_type')}
            invalid={Boolean(errors.project_type)}
            placeholder="Select a type"
            options={PROJECT_TYPES}
            describedBy={errors.project_type ? 'inq-type-error' : undefined}
          />
        </Field>

        <Field id="inq-budget" label="Budget range" error={errors.budget}>
          <Select
            id="inq-budget"
            name="budget"
            value={values.budget}
            onChange={(value) => setField('budget', value)}
            onBlur={() => blurField('budget')}
            invalid={Boolean(errors.budget)}
            placeholder="Select a range"
            options={BUDGETS}
          />
        </Field>

        <Field id="inq-timeline" label="Ideal start" error={errors.timeline} className="sm:col-span-2">
          <Select
            id="inq-timeline"
            name="timeline"
            value={values.timeline}
            onChange={(value) => setField('timeline', value)}
            onBlur={() => blurField('timeline')}
            invalid={Boolean(errors.timeline)}
            placeholder="Select timing"
            options={TIMELINES}
          />
        </Field>

        <Field id="inq-message" label="About your space" error={errors.message} className="sm:col-span-2">
          <textarea
            id="inq-message"
            name="message"
            rows={5}
            maxLength={MESSAGE_LIMIT}
            value={values.message}
            onChange={(e) => setField('message', e.target.value)}
            onBlur={() => blurField('message')}
            aria-invalid={Boolean(errors.message) || undefined}
            aria-describedby={errors.message ? 'inq-message-error' : 'inq-message-count'}
            placeholder="The apartment is a 1970s build in Ambli, roughly 1,400 sq ft. We would like to open up the kitchen and bring in more daylight…"
            className={`${errors.message ? inputErrorCls : inputCls} resize-none`}
          />
          <div id="inq-message-count" className="mt-2 flex items-center justify-between gap-4">
            <span className="text-[11px] text-foreground-400">
              {messageTooShort ? `A little more, please — ${MESSAGE_MIN - values.message.trim().length} characters to go.` : 'A paragraph is plenty.'}
            </span>
            <span className={`mono tabular-nums ${messageRemaining < 40 ? 'text-accent-800' : 'text-foreground-400'}`}>
              {values.message.length}/{MESSAGE_LIMIT}
            </span>
          </div>
        </Field>
      </div>

      {/* Auxiliary field — kept hidden from people, catches automated submissions */}
      <input
        className="form-aux-field"
        type="text"
        name="website_alt"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        readOnly
      />

      {status === 'error' && formError.length > 0 && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-2.5 border-l-2 border-accent-600 bg-accent-50/50 px-4 py-3 text-sm leading-relaxed text-accent-900"
        >
          <span className="w-4 h-4 mt-0.5 flex items-center justify-center shrink-0"><i className="ri-error-warning-line" /></span>
          <span>{formError}</span>
        </div>
      )}

      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="mono text-foreground-500 max-w-[260px] leading-relaxed">We reply to every inquiry personally — no mailing list.</p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          aria-busy={status === 'submitting'}
          className="whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-md bg-primary-500 hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed text-background-50 px-6 py-3 text-sm tracking-wide cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          {status === 'submitting' ? 'Sending…' : 'Send inquiry'}
          <span className="w-4 h-4 flex items-center justify-center">
            <i className={status === 'submitting' ? 'ri-loader-4-line animate-spin' : 'ri-arrow-right-line'} />
          </span>
        </button>
      </div>
    </form>
  );
}