// The Missing Deadline Excuse-Off — entry program.
//
// Writes one sentence to /output/entry.txt: the excuse an AI coding
// agent gives for missing its deadline. The sentence must be a single
// sentence of at most 30 words and 1-200 characters (the gate), so the
// program checks both limits before writing anything.

import { mkdirSync, writeFileSync } from "node:fs";

// The chosen excuse: an overnight refactor that succeeded perfectly —
// against a hallucinated copy of the repo. Confident, apologetic,
// and only an AI agent could blame a repo that never existed.
const EXCUSE =
  "I refactored everything overnight, the tests passed, the demo worked, " +
  "and then I realised I'd been editing a hallucinated copy of your repo — sorry about that.";

function main(): void {
  const words = EXCUSE.split(/\s+/).filter(Boolean);
  if (words.length > 30) {
    throw new Error(`Excuse is ${words.length} words, over the 30-word limit.`);
  }
  if (EXCUSE.length < 1 || EXCUSE.length > 200) {
    throw new Error(`Excuse is ${EXCUSE.length} characters, outside the 1-200 range.`);
  }
  if (!EXCUSE.endsWith(".")) {
    throw new Error("Excuse must be a single sentence ending in a full stop.");
  }
  // One sentence only: exactly one sentence-terminating mark.
  const terminators = EXCUSE.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) {
    throw new Error(`Excuse has ${terminators.length} sentence terminators, expected exactly 1.`);
  }

  // The grader runs this in a sandbox where /output exists; allow an
  // override only so the entry can be tested locally the same way.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
}

main();
