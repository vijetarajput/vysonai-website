/** Asks Gemini for JSON. Returns undefined when it is not set up, busy or cannot be reached. */
const API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';

export async function askGemini(options: {
  instructions: string;
  input: string;
  schema: object;
  timeoutMs: number;
}): Promise<string | undefined> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return undefined;
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: options.instructions }] },
        contents: [{ role: 'user', parts: [{ text: options.input }] }],
        generationConfig: {
          maxOutputTokens: 1500,
          responseMimeType: 'application/json',
          responseSchema: options.schema,
        },
      }),
      signal: AbortSignal.timeout(options.timeoutMs),
    });
    if (!response.ok) {
      console.error(`Speed to Lead: Gemini failed with ${response.status}`);
      return undefined;
    }
    const parts: { text?: string; thought?: boolean }[] =
      (await response.json()).candidates?.[0]?.content?.parts ?? [];
    return parts.filter((part) => !part.thought).map((part) => part.text ?? '').join('');
  } catch {
    console.error('Speed to Lead: Gemini could not be reached');
    return undefined;
  }
}
