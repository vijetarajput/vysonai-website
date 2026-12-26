const WINDOW_MS = 10 * 60 * 1000;

/** Counts per server instance, so this only slows down basic abuse. */
export function rateLimiter(max: number): (key: string) => boolean {
  const hits = new Map<string, number[]>();
  return (key) => {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
    const limited = recent.length >= max;
    if (!limited) recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) {
      for (const [k, times] of hits) {
        if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(k);
      }
    }
    return limited;
  };
}

export const visitorIp = (request: Request) =>
  request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
