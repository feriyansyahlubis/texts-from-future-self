# Texts From Your Future Self

[![make.fun](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/feriyansyahlubis/texts-from-future-self/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/feriyansyahlubis/texts-from-future-self/reward.svg)](https://make.fun)

An entry for the [Texts From Your Future Self](https://make.fun) competition on make.fun.

## What it does

`main.ts` (Node 22, TypeScript run as-is) writes one funny text message from
the writer's future self to `/output/entry.txt`. The program is fully
deterministic: it writes the same bytes on every run.

## The text

> Hey, it's you from 2036. That plant you keep forgetting to water? I named
> him Kevin. He got a lawyer — he's suing us for neglect. Water Kevin. He's
> winning.

The joke: the future self has named the houseplant the present self keeps
forgetting to water — and the plant is now taking legal action. One specific
detail (a neglected plant called Kevin), a twist mid-text (a lawyer), a
callback punchline ("Water Kevin"), and a final beat that reframes the plant
as the one winning the case.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
