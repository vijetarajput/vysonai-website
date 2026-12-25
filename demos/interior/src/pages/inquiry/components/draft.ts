import { MESSAGE_LIMIT, initialInquiryValues, type InquiryValues } from './validation';

/**
 * Drafts live only in this browser's local storage — never on the studio's servers.
 * We keep nothing beyond the eight form answers and a single save timestamp.
 */
const STORAGE_KEY = 'atelier-noir:inquiry-draft:v1';

const MAX_LENGTH: Record<string, number> = {
  name: 120,
  email: 160,
  phone: 30,
  city: 90,
  project_type: 80,
  budget: 40,
  timeline: 40,
  message: MESSAGE_LIMIT,
};

const FIELDS = Object.keys(initialInquiryValues) as (keyof InquiryValues)[];

export type StoredDraft = {
  values: InquiryValues;
  savedAt: number;
};

export function hasDraftContent(values: InquiryValues): boolean {
  return FIELDS.some((field) => values[field].trim().length > 0);
}

export function readDraft(): StoredDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return null;

    const record = parsed as { values?: unknown; savedAt?: unknown };
    if (!record.values || typeof record.values !== 'object') return null;

    const source = record.values as Record<string, unknown>;
    const values: InquiryValues = { ...initialInquiryValues };

    FIELDS.forEach((field) => {
      const value = source[field];
      if (typeof value === 'string') {
        values[field] = value.slice(0, MAX_LENGTH[field] ?? 200);
      }
    });

    if (!hasDraftContent(values)) return null;

    return {
      values,
      savedAt: typeof record.savedAt === 'number' ? record.savedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function writeDraft(values: InquiryValues): void {
  if (typeof window === 'undefined') return;
  try {
    if (!hasDraftContent(values)) {
      window.localStorage.removeItem(STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ values, savedAt: Date.now() }));
  } catch {
    // Storage can be unavailable (private mode, full quota) — the form still works without it.
  }
}

export function clearDraft(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clean up if storage is blocked.
  }
}

/** Human, quiet wording for "when was this saved". */
export function formatSavedAt(savedAt: number): string {
  const minutes = Math.floor((Date.now() - savedAt) / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;

  const days = Math.floor(hours / 24);
  return `${days} ${days === 1 ? 'day' : 'days'} ago`;
}