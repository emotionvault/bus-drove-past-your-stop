// Entry for the make.fun bounty "Your Bus Drove Right Past Your Stop - One-Sentence Excuse".
// Writes the bus's one-sentence excuse to /output/entry.txt for the judge.
// Voice: the bus itself, unapologetic. The rider waved like a friend instead
// of flagging it down, and this bus only brakes for real desperation —
// dark, specific, and over in one line.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const excuse =
  'I drove past because you waved like a friend, and I only brake for people desperate enough to throw themselves at my windshield.';

// The gate wants 1 to 280 characters, and the brief wants exactly one
// sentence spoken by the bus itself, so fail loudly if either drifts.
if (excuse.length < 1 || excuse.length > 280) {
  throw new Error(`excuse is ${excuse.length} characters, outside 1-280`);
}
const sentenceEndings = excuse.match(/[.!?](?=\s|$)/g) ?? [];
if (sentenceEndings.length !== 1) {
  throw new Error(`excuse has ${sentenceEndings.length} sentences, expected 1`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), excuse + '\n', 'utf8');
console.log(`entry written (${excuse.length} characters, one sentence)`);
