import { useState } from 'react';
import type { FormEvent } from 'react';
import { newsletterObject } from '@/mocks/site';
import CursorFollowImage from './CursorFollowImage';

export default function Newsletter() {
  const [status, setStatus] = useState<'idle' | 'ok' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const trap = String(data.get('company_alt') || '').trim();
    if (trap) { setStatus('ok'); return; }
    data.delete('company_alt');
    const email = String(data.get('email') || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error'); setFormError('Please enter a valid email address.'); return;
    }
    setStatus('ok'); setFormError(''); form.reset();
  };

  return (
    <section id="newsletter" className="relative overflow-hidden pt-[calc(var(--s-128)*1.5)] pb-[var(--s-128)] text-white">
      <div className="aur-wrap relative">
      <div className="hidden sm:block absolute right-[var(--aur-margin)] bottom-0 z-0">
        <CursorFollowImage src={newsletterObject} alt="Sculptural gold ring" title="AURÉLE Solenne ring" slotClassName="w-28 h-28 md:w-48 md:h-48" delay={0} />
      </div>
      <div className="relative z-10 max-w-[760px] mx-auto text-center">
        <p className="aur-micro text-white/80 mb-[var(--s-24)]">Members list · Vol. 11.2026</p>
        <h2 className="aur-h text-[40px] md:text-[72px] leading-[0.95]">Join the inner<br />circle</h2>
        <p className="aur-micro text-white/85 mt-[var(--s-32)] max-w-[360px] mx-auto">Early access to drops and private holiday offers. No spam, just drops.</p>
        <form id="newsletter-form" onSubmit={submit} className="mt-[var(--s-64)]" noValidate>
          <input type="text" name="company_alt" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly className="aur-company-field" />
          <label htmlFor="nl-email" className="sr-only">Email address</label>
          <div className="flex flex-col sm:flex-row items-stretch border-b border-white/60 focus-within:border-white">
            <input
              id="nl-email" type="email" name="email" required placeholder="Enter your email address"
              className="aur-input box-border w-full min-w-0 bg-transparent outline-none text-center sm:text-left text-base md:text-xl font-semibold tracking-tight uppercase py-[var(--s-16)]"
            />
            <button type="submit" className="aur-h text-xl md:text-2xl py-[var(--s-16)] sm:pl-[var(--s-24)] cursor-pointer whitespace-nowrap hover:opacity-70 transition-opacity disabled:opacity-50">
              Subscribe →
            </button>
          </div>
          <p className="aur-micro text-white/85 mt-[var(--s-16)] min-h-[14px]" aria-live="polite">
            {status === 'ok' && 'Thank you. This is a demo store, so your email was not saved.'}
            {status === 'error' && formError}
            {status === 'idle' && 'Leave whenever you want.'}
          </p>
        </form>
      </div>
      </div>
    </section>
  );
}