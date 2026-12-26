// Google's terms do not allow its free plan for visitors in the EEA, the UK and Switzerland.
const FREE_PLAN_NOT_ALLOWED = new Set(
  'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH'.split(' '),
);

/** Whether this visitor's words may be sent to the free plan of the Gemini API. */
export const mayUseGemini = (request: Request) =>
  !FREE_PLAN_NOT_ALLOWED.has(request.headers.get('x-vercel-ip-country') ?? '');

export const withoutContactDetails = (text: string) =>
  text.replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[email]').replace(/\+?\d(?:[\s()-]*\d){8,}/g, '[phone number]');
