// One Sentence That Fixes Coding Agents — make.fun entry (program/v1).
// Writes one system prompt line to /output/entry.txt (the grader's gate:
// UTF-8 text of 1 to 200 characters, not only white space).
// The line targets a real failure mode — hallucinated APIs — and closes
// the loop the agent would otherwise skip: verify the exact name exists
// in the repo or docs, and if it cannot be found, say so instead of
// inventing it. Pasteable into a system prompt or CLAUDE.md unchanged.
// No network, no secrets, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Before calling any function or API, check its exact name in the repo or docs; " +
  "if you cannot find it, say it does not exist instead of inventing it.";

// Sanity: the gate is 1..200 chars. Fail loudly instead of shipping an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 200 || !SENTENCE.trim()) {
  throw new Error(`sentence is ${SENTENCE.length} chars, outside the 1..200 gate`);
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, SENTENCE, "utf8");
}

try {
  writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
} catch {
  // Local run without a writable /output: write beside the repo instead.
  writeEntry("./output");
}
