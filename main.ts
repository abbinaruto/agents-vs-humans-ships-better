// Agents vs Humans: One Sentence on Who Ships Better Apps entry for
// u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa.
// The program writes one sentence as plain text to /output/entry.txt:
// 1-180 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The thesis: by the end of 2027 agents ship better everyday apps — not
// by designing better, but by testing on a million users before breakfast
// while humans are still in standup.
const ENTRY =
  "By end of 2027, AI agents ship better apps than humans — not by designing better, but by testing on a million users before breakfast while humans are still in their standup.";

// Gate self-check (mirrors the sealed scorer): 1-180 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-180`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
