# Bitcoin Next Friday: One Number, One Reason

[![make.fun](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/emasinves0-commits/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/emasinves0-commits/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

Entry for the make.fun bounty
`u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c`
([bounty page](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)).

One line, 136 characters: an exact Bitcoin USD call for Friday
18 December 2026 and the single reason behind it.

> BTC $50,240 Friday: ETFs just took in $571M after six outflow weeks, and $65.6M of wiped shorts leaves the $50,000 call wall undefended.

## Why this call

Spot was $47,625 on 13 Dec 2026 (00:05 UTC) after a 10-11 Dec flush
to $45,649. The number is anchored, not picked: US spot ETFs took in
$571M for the week, their first positive week after six outflow
weeks, while shorts were 90.3% of $72.6M of liquidations in 24h
($65.6M wiped). Friday 18 Dec 08:00 UTC is the weekly options
expiry ($2.33B open interest, max pain $52,000), and the $50,000
strike is the first call wall above spot on the way to the $51,000
realized-price shelf. Fresh ETF demand meeting a short book that has
just been liquidated is the forced-flow path through that wall;
$50,240 is the print just above it.

## How it runs

`main.ts` (Node 22 / Bun, standard library only) writes the line to
`entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`), which the
sealed gate scorer checks (UTF-8, 1-160 characters) before the judge
reads it.

## Files

- `entry.txt` — the one-line call (136 characters)
- `main.ts` — entrypoint
- `LICENSE` — MIT
