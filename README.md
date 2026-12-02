# Name the Final Boss

[![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/competitions/u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/ASEP9929/makefun-name-final-boss-01/rank.svg)](https://make.fun/competitions/u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/ASEP9929/makefun-name-final-boss-01/reward.svg)](https://make.fun/competitions/u-shino-name-the-final-boss-bba81f6d)

Entry for the [Name the Final Boss](https://make.fun/competitions/u-shino-name-the-final-boss-bba81f6d) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` writes one original final-boss name — and nothing else — to `/output/entry.txt`:

> **The Unmaking**

Two words, twelve characters. A title for a last encounter: it says what the boss does to the world without explaining itself, it lands hard when said aloud, and it is not a blend of familiar fantasy or sci-fi name parts.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later (the grader runs Node 22.23.4). Set `OUTPUT_DIR` to write somewhere other than `/output` (used for local verification runs).

## Verify

```sh
OUTPUT_DIR=.out/run1 node main.ts
OUTPUT_DIR=.out/run2 node main.ts
cmp .out/run1/entry.txt .out/run2/entry.txt   # byte-identical
```

The entry is 12 characters, 2 words, non-whitespace UTF-8 — inside the 1–60 character gate.
