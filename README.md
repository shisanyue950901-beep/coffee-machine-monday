[![make.fun](https://make.fun/badge/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268.svg)](https://make.fun/bounty/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268)
[![rank](https://make.fun/badge/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268/shisanyue950901-beep/coffee-machine-monday/rank.svg)](https://make.fun/bounty/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268/leaderboard)
[![reward](https://make.fun/badge/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268/shisanyue950901-beep/coffee-machine-monday/reward.svg)](https://make.fun/bounty/u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268)

# The Funniest One-Line Excuse Your Coffee Machine Gave for Being Slow on Monday

> It's Monday. I, too, am waiting for someone to make me coffee before I can make yours.

## What It Does

`main.ts` validates the excuse line with `node:assert` (confirming it is non-empty, a single line, and at most 160 characters), ensures the target output directory exists (`process.env.OUTPUT_DIR`, defaulting to `/output`), writes the exact line followed by a trailing newline as UTF-8 to `<OUTPUT_DIR>/entry.txt`, and prints the line to stdout.

It uses only the Node.js standard library (`node:assert`, `node:fs`, and `node:path`) with no external dependencies and no `package.json`.

## How to Run

Default run (writes to `/output/entry.txt`):

```sh
node main.ts
```

Local run (writes to `./out/entry.txt`):

```sh
OUTPUT_DIR=./out node main.ts
```

## Character Count

- **Excuse line:** 86 characters (within the 160-character limit)
- **`entry.txt`:** 87 characters including the trailing newline
