// Name the Final Boss — u-shino-name-the-final-boss-bba81f6d
//
// Writes one original final-boss name, and nothing else, to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt when set, for local runs).
// The name is a fixed constant: the program's job is to deliver it
// byte-identically on every run, not to generate it at random.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The name: two words, twelve characters. "The Unmaking" is a title
// for a last encounter — it says what the boss does to the world
// (unmakes it) without explaining itself, it is short enough to
// repeat days later, and it is not a blend of familiar fantasy or
// sci-fi name parts (no king, lord, dread, dark, shadow, void, doom).
const BOSS_NAME = "The Unmaking";

// Gate, from RULES.txt: /output/entry.txt must be UTF-8 text of 1–60
// characters, not only whitespace; the entry itself is 1–3 words.
const words = BOSS_NAME.trim().split(/\s+/);
if (
  BOSS_NAME.length < 1 ||
  BOSS_NAME.length > 60 ||
  BOSS_NAME.trim().length === 0 ||
  words.length < 1 ||
  words.length > 3
) {
  throw new Error(`boss name fails the gate: ${JSON.stringify(BOSS_NAME)}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is the name alone, byte for byte.
writeFileSync(join(outDir, "entry.txt"), BOSS_NAME, "utf8");
