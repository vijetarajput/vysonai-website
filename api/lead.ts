/**
 * POST /api/lead: delivers a website enquiry by email (Resend) and, when
 * configured, to Telegram and an n8n webhook. Settings live in Vercel's
 * environment variables; see .env.example. Personal data is never logged.
 */
const TIMEOUT_MS = 10_000;
const MAX_BODY_CHARS = 10 * 1024;
// vysonai.com must stay verified in Resend, or every email is refused.
const FROM = '🔔 New Website Lead <website@vysonai.com>';
const FAILURE = 'Something went wrong. Please email us at contact@vysonai.com.';

const LIMITS = {
  name: 120,
  company: 160,
  email: 254,
  mobile: 20,
  mobile_country: 2,
  mobile_display: 40,
  business_type: 80,
  solution_interest: 300,
  message: 3000,
  source: 60,
} as const;

type Lead = Record<keyof typeof LIMITS, string>;

const json = (body: object, status = 200) => Response.json(body, { status });

// Per server instance, so this only slows down basic abuse.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length < 5) recent.push(now);
  else {
    hits.set(key, recent);
    return true;
  }
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function rows(lead: Lead): [string, string][] {
  const time = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date());
  return [
    ['Name', lead.name],
    ['Company', lead.company],
    ['Mobile', lead.mobile_display || lead.mobile],
    ['WhatsApp', `https://wa.me/${lead.mobile.replace(/\D/g, '')}`],
    ['Email', lead.email],
    // The chatbot does not ask for the business type.
    ...(lead.business_type ? [['Business type', lead.business_type] as [string, string]] : []),
    ['Interested in', lead.solution_interest],
    ['Message', lead.message || 'Not shared'],
    ['Page', lead.source || 'Unknown'],
    ['Time', `${time} IST`],
  ];
}

async function sendEmail(lead: Lead): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (!key || !to) {
    console.error('Lead delivery: email is not configured');
    return false;
  }
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to,
      reply_to: lead.email,
      subject: `New lead: ${lead.name} (${lead.solution_interest.slice(0, 80)})`.replace(/[\r\n]+/g, ' '),
      text: rows(lead).map(([label, value]) => `${label}: ${value}`).join('\n'),
      html: rows(lead)
        .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`)
        .join(''),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) console.error(`Lead delivery: email failed with ${response.status}`);
  return response.ok;
}

async function sendTelegram(lead: Lead): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: ['New lead', ...rows(lead).map(([label, value]) => `${label}: ${value}`)].join('\n'),
      disable_web_page_preview: true,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) console.error(`Lead delivery: telegram failed with ${response.status}`);
  return response.ok;
}

/** Optional extra copy. Its result never changes what the visitor sees. */
async function sendN8n(lead: Lead): Promise<boolean> {
  const url = process.env.N8N_WEBHOOK_URL;
  if (!url) return false;
  const secret = process.env.N8N_WEBHOOK_SECRET;
  // Keeps the field names the previous website sent, plus the new ones.
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(secret ? { 'x-webhook-secret': secret } : {}),
    },
    body: JSON.stringify({
      name: lead.name,
      company: lead.company,
      whatsapp: lead.mobile,
      country: lead.mobile_country,
      email: lead.email,
      business_type: lead.business_type,
      interests: [lead.solution_interest],
      message: lead.message,
      consent: true,
      page: lead.source,
      source: 'https://www.vysonai.com',
      submittedAt: new Date().toISOString(),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) console.error(`Lead delivery: n8n failed with ${response.status}`);
  return response.ok;
}

export async function POST(request: Request): Promise<Response> {
  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return json({ ok: false, message: FAILURE }, 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, message: FAILURE }, 400);
  }

  const lead = {} as Lead;
  for (const field of Object.keys(LIMITS) as (keyof Lead)[]) {
    const value = body[field];
    lead[field] = typeof value === 'string' ? value.trim().slice(0, LIMITS[field]) : '';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return json({ ok: false, code: 'INVALID_EMAIL' }, 400);
  }
  if (!/^\+[1-9]\d{6,14}$/.test(lead.mobile)) {
    return json({ ok: false, code: 'INVALID_PHONE' }, 400);
  }
  if (!lead.name || !lead.company || !lead.solution_interest) {
    return json({ ok: false, message: FAILURE }, 400);
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (isRateLimited(ip)) return json({ ok: false, code: 'RATE_LIMITED' }, 429);

  const [email, telegram, n8n] = await Promise.allSettled([
    sendEmail(lead),
    sendTelegram(lead),
    sendN8n(lead),
  ]);
  // The rejection reason can contain a URL with a token, so only the channel is logged.
  if (email.status === 'rejected') console.error('Lead delivery: email network error');
  if (telegram.status === 'rejected') console.error('Lead delivery: telegram network error');
  if (n8n.status === 'rejected') console.error('Lead delivery: n8n network error');

  const delivered = [email, telegram].some((r) => r.status === 'fulfilled' && r.value);
  return delivered ? json({ ok: true, code: 'OK' }) : json({ ok: false, message: FAILURE }, 502);
}
