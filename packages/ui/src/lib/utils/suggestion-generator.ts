/**
 * Pseudorandom phrase and descriptor suggestions.
 * Uses a simple seeded RNG so values are deterministic for the same seed but vary by time/seed.
 */

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PHRASE_WORDS = [
  'the', 'quick', 'brown', 'fox', 'jumps', 'over', 'lazy', 'dog',
  'rain', 'falls', 'softly', 'on', 'green', 'hills', 'at', 'dawn',
  'stars', 'shine', 'bright', 'above', 'silent', 'sea', 'at', 'night',
  'wind', 'carries', 'seeds', 'across', 'empty', 'fields', 'in', 'spring',
  'old', 'clock', 'strikes', 'twelve', 'in', 'the', 'tower', 'square',
  'coffee', 'steam', 'rises', 'from', 'white', 'cup', 'each', 'morning',
  'song', 'plays', 'quietly', 'through', 'open', 'window', 'all', 'day',
  'book', 'sits', 'closed', 'on', 'wooden', 'shelf', 'waiting', 'there',
];

const DESCRIPTOR_WORDS = [
  'email', 'bank', 'work', 'streaming', 'social', 'shop', 'cloud', 'vpn',
  'inst', 'app', 'web', 'mobile', 'backup', 'admin', 'dev', 'prod',
  'main', 'alt', 'personal', 'team', 'client', 'test', 'demo', 'secure',
];

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

/** Generate a random phrase (3–8 words) for suggestion keys like "random lyric", "inside joke", "made-up story". */
export function randomPhraseForSuggestion(suggestionKey: string): string {
  const seed = typeof crypto !== 'undefined' && crypto.getRandomValues
    ? crypto.getRandomValues(new Uint32Array(1))[0]
    : Date.now() + Math.random() * 1e9;
  const rng = mulberry32(seed);
  const wordCount = 3 + Math.floor(rng() * 6);
  const words: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    words.push(pick(PHRASE_WORDS, rng));
  }
  return words.join(' ');
}

/** Generate a random descriptor (1–2 parts) for suggestion keys like "email", "bank", "work", "streaming". */
export function randomDescriptorForSuggestion(suggestionKey: string): string {
  const seed = typeof crypto !== 'undefined' && crypto.getRandomValues
    ? crypto.getRandomValues(new Uint32Array(1))[0]
    : Date.now() + Math.random() * 1e9;
  const rng = mulberry32(seed);
  const n = 1 + Math.floor(rng() * 2);
  const parts: string[] = [];
  for (let i = 0; i < n; i++) {
    parts.push(pick(DESCRIPTOR_WORDS, rng));
  }
  return parts.join('-');
}
