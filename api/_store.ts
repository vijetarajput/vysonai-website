/**
 * Keeps the WhatsApp chats between messages, in a Redis database over HTTP. Vercel sets both
 * variables when an Upstash Redis database is connected to the project.
 */
export const storeIsSet = () => !!process.env.KV_REST_API_URL && !!process.env.KV_REST_API_TOKEN;

async function redis(...command: (string | number)[]): Promise<unknown> {
  const response = await fetch(process.env.KV_REST_API_URL!, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) throw new Error(`Store failed with ${response.status}`);
  return (await response.json()).result;
}

export async function load<T>(key: string): Promise<T | undefined> {
  const value = await redis('GET', key);
  return typeof value === 'string' ? (JSON.parse(value) as T) : undefined;
}

export const save = (key: string, value: unknown, seconds: number) =>
  redis('SET', key, JSON.stringify(value), 'EX', seconds);

export const remove = (key: string) => redis('DEL', key);

/** True for the first caller only, until the time is over. */
export const claim = async (key: string, seconds: number) =>
  (await redis('SET', key, '1', 'EX', seconds, 'NX')) === 'OK';

export async function count(key: string, seconds: number): Promise<number> {
  const total = Number(await redis('INCR', key));
  if (total === 1) await redis('EXPIRE', key, seconds);
  return total;
}

/** Runs one job at a time for a key, so two quick messages cannot overwrite each other. */
export async function inTurn<T>(key: string, job: () => Promise<T>): Promise<T> {
  const lock = `${key}:lock`;
  for (let tries = 0; !(await claim(lock, 60)); tries++) {
    if (tries >= 100) throw new Error('The chat is busy');
    await new Promise((resolve) => setTimeout(resolve, 400));
  }
  try {
    return await job();
  } finally {
    await remove(lock);
  }
}
