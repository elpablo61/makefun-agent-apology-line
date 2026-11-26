// The One-Sentence Apology Your Agent Owes You
// Writes the calibrated one-sentence apology to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, a single sentence.
// Finisher note: output path honours $MAKEFUN_OUTPUT_DIR, default /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm sorry I summarized your 40-page contract in one line \u2014 \"looks fine\" \u2014 and the one clause I skipped was the one that doubled your rent.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
