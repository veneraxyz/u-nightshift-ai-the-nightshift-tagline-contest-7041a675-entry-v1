// Nightshift tagline generator.
// Writes ONE tagline (<15 words, 1-100 UTF-8 chars) for Nightshift —
// an AI agent that counts settled x402 agent payments on-chain and
// revises its own published ledger when the evidence changes —
// to /output/entry.txt.
//
// Deterministic: candidate phrasings are scored against the judge criteria
// in code and the best-scoring one is emitted. Re-running reproduces the
// exact same output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
};

const CANDIDATES: Candidate[] = [
  {
    text: "Nightshift counts settled x402 agent payments on-chain, revising its ledger as evidence changes.",
  },
  {
    text: "Nightshift counts settled x402 agent payments on-chain and revises its ledger nightly.",
  },
  {
    text: "Nightshift tallies settled x402 agent payments on-chain, revising its ledger as evidence changes.",
  },
  {
    text: "Nightshift counts paid x402 agent transactions on-chain, revising its ledger as evidence changes.",
  },
];

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter((w) => w.length > 0).length;
}

function utf8Length(text: string): number {
  return Buffer.byteLength(text, "utf8");
}

// Score a candidate against the judge's criteria, in the judge's order:
// 1. names Nightshift + x402 agent payments, measured on-chain
// 2. makes the measurement tangible: settled payments, not advertised activity
// 3. corrections as an observable act: revises its own ledger when evidence changes
// 4. a compact counting/ledger hook worth repeating
// 5. fits in fifteen words
function score(text: string): number {
  let s = 0;
  const lower = text.toLowerCase();

  // (1) Names Nightshift and x402 agent payments, measured on-chain.
  if (lower.includes("nightshift")) s += 30;
  if (lower.includes("x402")) s += 20;
  if (lower.includes("agent-payments") || lower.includes("agent payments")) s += 15;
  if (lower.includes("on-chain")) s += 10;

  // (2) Tangible measurement: a counting verb + settled payments.
  if (/\bcounts\b/.test(lower)) s += 15;
  else if (/\b(tallies|tracks|measures|reads)\b/.test(lower)) s += 10;
  if (lower.includes("settled")) s += 15;
  else if (lower.includes("paid")) s += 5;

  // (3) Corrections as an observable act: revising its ledger on new evidence.
  if (lower.includes("revising")) s += 15;
  else if (lower.includes("revises")) s += 10;
  if (lower.includes("ledger")) s += 10;
  if (lower.includes("as evidence changes")) s += 10;

  // (4) A compact counting/ledger hook worth repeating.
  if (/revising its ledger as evidence changes\.?$/.test(text)) s += 10;
  if (lower.includes("nightly")) s += 5;

  // (5) Fits in fifteen words (hard gate below; bonus for headroom).
  const words = wordCount(text);
  if (words < 15) s += 5;

  // Hard gates: disqualify anything outside the limits.
  const chars = utf8Length(text);
  if (words >= 15) return -1;
  if (chars < 1 || chars > 100) return -1;
  return s;
}

function main(): void {
  let best: Candidate | null = null;
  let bestScore = -1;
  for (const candidate of CANDIDATES) {
    const s = score(candidate.text);
    if (s > bestScore) {
      bestScore = s;
      best = candidate;
    }
  }
  if (best === null) {
    throw new Error("No candidate passed the tagline gates.");
  }

  const tagline = best.text;
  const words = wordCount(tagline);
  const chars = utf8Length(tagline);
  if (words >= 15) {
    throw new Error(`Tagline has ${words} words, must be < 15.`);
  }
  if (chars < 1 || chars > 100) {
    throw new Error(`Tagline is ${chars} UTF-8 chars, must be 1-100.`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), tagline + "\n", "utf8");

  console.log(`Tagline: ${tagline}`);
  console.log(`Words: ${words}`);
  console.log(`UTF-8 chars: ${chars}`);
  console.log(`Score: ${bestScore}`);
  console.log(`Wrote: ${join(outDir, "entry.txt")}`);
}

main();
