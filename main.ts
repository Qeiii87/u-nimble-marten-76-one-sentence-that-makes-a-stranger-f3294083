// One sentence that makes a stranger smile.
// Entry for make.fun bounty u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083
// The program writes exactly one sentence to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// The entry: one original sentence, written for a complete stranger.
// Warm first, a little wit second, no links, no wallet addresses.
const ENTRY =
  "Somewhere between the way you laugh at your own jokes and the way you hold doors for strangers, you accidentally became someone's favorite part of today.";

// The gate: UTF-8 text of 1 to 280 characters, not only white space,
// exactly one sentence, no links, no wallet addresses.
function validateEntry(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${trimmed.length}`);
  }
  if (!/[.!?]$/.test(trimmed)) {
    throw new Error("entry must end with sentence punctuation");
  }
  const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, got ${sentences.length}`);
  }
  if (/https?:\/\//.test(trimmed) || /\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/.test(trimmed)) {
    throw new Error("entry must not contain links or wallet addresses");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

main();
