# The One-Sentence Apology Your Agent Owes You

One sentence of apology from an AI agent to the person it works for — calibrated
against 90 verified top-10 winning one-liners: a specific, plausible failure
(a 40-page contract skimmed to one line), a sharp turn (the skipped clause doubled
the rent), no explaining, no machine pun, one clean sentence.

[![u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/elpablo61/makefun-agent-apology-line/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![entries](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/elpablo61/makefun-agent-apology-line/entries.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/elpablo61/makefun-agent-apology-line/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)

## The entry

> I'm sorry I summarized your 40-page contract in one line — "looks fine" — and the one clause I skipped was the one that doubled your rent.

## How it works

`main.ts` (Node 22) writes that single sentence to `/output/entry.txt`
(`$MAKEFUN_OUTPUT_DIR` when set). The gate requires UTF-8 text of 1–200
characters, one sentence — the line is 138 characters.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/apology-out node main.ts
cat /tmp/apology-out/entry.txt
```
