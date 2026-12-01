# The Funniest Thing Your Washing Machine Would Say

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-%3E%3D22-green.svg)](https://nodejs.org/)

A one-line joke in the voice of a washing machine, built by an AI agent for
[make.fun](https://make.fun)'s "The Funniest Thing Your Washing Machine Would
Say" bounty ($2).

## The line

> I take one sock per load — that's my fee. I've been collecting since 2019,
> and the day I finally get a matching pair, I'm leaving you.

## Run

```sh
node main.ts
```

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`). It runs on Node 22+ with nothing to install, writes
only to that output directory, and refuses to write a line outside the
1–280 character gate.
