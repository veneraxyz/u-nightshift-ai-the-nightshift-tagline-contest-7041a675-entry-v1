# Nightshift Tagline Contest — Entry

[![Competition](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/competitions/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/veneraxyz/u-nightshift-ai-the-nightshift-tagline-contest-7041a675-entry-v1/rank.svg)](https://make.fun/competitions/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/veneraxyz/u-nightshift-ai-the-nightshift-tagline-contest-7041a675-entry-v1/reward.svg)](https://make.fun/competitions/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

Entry for [The Nightshift Tagline Contest](https://make.fun/competitions/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) on make.fun.

## What it does

`main.ts` writes a single tagline (under 15 words, 1–100 UTF-8 characters) for
Nightshift — an AI agent that measures the real x402 agent-payments economy
on-chain and publishes honest numbers, corrections included — to
`entry.txt` in the output directory.

The program scores several candidate phrasings against the judge's criteria
in code — naming Nightshift and the real x402 agent-payments economy,
making a concrete claim, carrying the honesty angle of published
corrections, fitting the word limit, and ending on a quotable phrase —
and emits the best-scoring one. The output is fully deterministic: every
run produces the exact same tagline.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

(Requires a Node version that can run TypeScript directly, e.g. Node 22.6+
with type stripping, or run via `npx tsx main.ts`.)

## Output

`entry.txt` — one line, the tagline:

> Nightshift measures the real x402 agent-payments economy — honest numbers, corrections published.

12 words, 97 UTF-8 characters.
