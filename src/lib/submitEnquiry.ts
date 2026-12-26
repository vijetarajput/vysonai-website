const ENDPOINT = '/api/lead';

export type EnquiryPayload = {
  source: string;
  name: string;
  company: string;
  email: string;
  mobile: string;
  mobile_country: string;
  mobile_display: string;
  business_type: string;
  solution_interest: string;
  message: string;
  consent: string;
};

export type EnquiryResult =
  /** `booking` is the address where the visitor can pick a time for the call. */
  | { ok: true; booking?: string }
  | {
      ok: false;
      reason: 'invalid' | 'network' | 'server';
      code?: string;
      message: string;
    };

export const ENQUIRY_FAILURE_MESSAGE =
  'Something went wrong. Please try again or contact us directly.';

export const ENQUIRY_SUCCESS_MESSAGE =
  'Thank you for contacting VYSON AI! Your enquiry has been received. We will get in touch with you shortly.';

const TIMEOUT_MS = 15000;

type RelayResponse = {
  ok?: boolean;
  code?: string;
  message?: string;
  booking?: string;
};

/**
 * Posts an enquiry to /api/lead (api/lead.ts). Success is only reported when the
 * server confirms the enquiry was delivered.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const responseText = await response.text();

    let parsed: RelayResponse | null = null;
    try {
      parsed = responseText ? (JSON.parse(responseText) as RelayResponse) : null;
    } catch {
      parsed = null;
    }

    const code = String(parsed?.code || '').toUpperCase();

    if (response.ok && parsed?.ok === true && (code === '' || code === 'OK')) {
      const booking = parsed.booking?.startsWith('/book-call#') ? parsed.booking : undefined;
      return { ok: true, booking };
    }

    if (code === 'INVALID_EMAIL' || code === 'INVALID_PHONE') {
      return { ok: false, reason: 'invalid', code, message: ENQUIRY_FAILURE_MESSAGE };
    }

    return { ok: false, reason: 'server', code, message: ENQUIRY_FAILURE_MESSAGE };
  } catch {
    return { ok: false, reason: 'network', message: ENQUIRY_FAILURE_MESSAGE };
  } finally {
    clearTimeout(timer);
  }
}