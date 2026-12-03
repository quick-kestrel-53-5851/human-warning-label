// The Most Honest Warning Label for Humans
// Writes one warning label to $MAKEFUN_OUTPUT_DIR/entry.txt

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Contains one (1) human. Runs on coffee and spite, overheats under pressure, and will absolutely press the button marked 'do not press'.";

const MAX_CHARS = 180;
const MAX_WORDS = 25;

function validate(label: string): void {
  if (label.length === 0) {
    throw new Error("label is empty");
  }
  const chars = [...label].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`label is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (label.trim() !== label) {
    throw new Error("label has leading or trailing whitespace");
  }
  if (label.includes("\n") || label.includes("\r")) {
    throw new Error("label must be a single line");
  }
  // Plain-text cleanliness: a one-line label should use single spaces
  // only — no double spaces, and no tabs that could render unpredictably.
  if (/  /.test(label) || label.includes("\t")) {
    throw new Error("label must not contain consecutive spaces or tab characters");
  }
  const words = label.split(/\s+/).filter(Boolean);
  if (words.length > MAX_WORDS) {
    throw new Error(`label is ${words.length} words, must be at most ${MAX_WORDS}`);
  }
}

function main(): void {
  validate(LABEL);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LABEL + "\n", "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== LABEL + "\n") {
    throw new Error("verification failed: entry.txt does not match the label exactly");
  }
  console.log(LABEL);
}

main();
