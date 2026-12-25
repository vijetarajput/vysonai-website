/**
 * The brand is written "VYSON AI" but said "Vison AI". The voice reads whatever
 * spelling it is given, and the live transcript writes down what it hears.
 */
export const SPOKEN_NAME = 'Vison AI';

const HEARD_NAME = '\\b[vw](?:i|y|ie|ei|ai|ay|aay|aai)[sz](?:i?o|e)n';
const HEARD_SITE = new RegExp(`${HEARD_NAME}[\\s-]*a\\.?\\s?i\\.?\\s*(?:\\.|dot)\\s*com\\b`, 'gi');
const HEARD_BRAND = new RegExp(`${HEARD_NAME}[\\s-]*(?:a\\.\\s?i\\.|a\\s?i\\b(?!\\.com))`, 'gi');

/** Puts the real spelling back into a voice transcript. */
export const writeBrand = (transcript: string): string =>
  transcript.replace(HEARD_SITE, 'vysonai.com').replace(HEARD_BRAND, 'VYSON AI');

/** Prepares a line for the voice. An email address is easier to read on screen than to hear. */
export const speakBrand = (text: string): string =>
  text
    .replace(/\b[\w.]+@vysonai\.com/gi, 'the address shown here')
    .replace(/\bvyson[\s-]?ai\b(?!\.com)/gi, SPOKEN_NAME);
