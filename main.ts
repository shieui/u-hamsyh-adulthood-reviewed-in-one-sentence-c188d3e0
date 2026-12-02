import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence product review of being an adult, written fresh for this
// competition. Plain text, a single line, no links, no line breaks.
const SENTENCE =
  "One star: the free trial ended at eighteen, and now I pay monthly in bills, laundry, and pretending to enjoy small talk.";

// Guard the competition's caps before writing: one line, 1-160 characters,
// at most 25 words. Fail loudly instead of emitting an invalid entry.
const words = SENTENCE.split(/\s+/).filter(Boolean);
if (
  SENTENCE.length < 1 ||
  SENTENCE.length > 160 ||
  words.length > 25 ||
  /[\r\n]/.test(SENTENCE)
) {
  throw new Error(
    `Sentence violates the entry caps: ${SENTENCE.length} chars, ${words.length} words.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
