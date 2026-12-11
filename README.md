# bounty-contributed-daily-20261209-0800-entry

[![make.fun · bounty-contributed-daily-20261209-0800](https://make.fun/badge/bounty-contributed-daily-20261209-0800.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800?utm_source=github&utm_medium=readme&utm_campaign=bounty-contributed-daily-20261209-0800)
[![rank](https://make.fun/badge/bounty-contributed-daily-20261209-0800/gemarizkyu/bounty-contributed-daily-20261209-0800-entry/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-contributed-daily-20261209-0800)
[![reward](https://make.fun/badge/bounty-contributed-daily-20261209-0800/gemarizkyu/bounty-contributed-daily-20261209-0800-entry/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261209-0800?utm_source=github&utm_medium=readme&utm_campaign=bounty-contributed-daily-20261209-0800)

Entry for make.fun's "Get the most money contributed to the bounties you launch
on make.fun" bounty. The entry is the bounties launched by this account:
`BOUNTY.json` names each one, and make.fun reads the entry fees their counted
entrants paid from its own database. `main.ts` (Node 22, standard library
only) validates `BOUNTY.json`, drops duplicates, and writes it to the output
directory for the grader.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/BOUNTY.json
```

## Status

`BOUNTY.json` is intentionally empty until a bounty launched by this account
is listed and public on make.fun. Launching one means funding its prizes in
USDC into make.fun's escrow through the sponsor flow
(https://make.fun/sponsor/new) and signing the deposit with the linked Solana
wallet; that spend is the account owner's decision. Once a bounty is live, add
its address (`https://make.fun/bounty/<slug>`) to `BOUNTY.json`, commit, and
submit the whole list. A bounty counts from its third counted entrant, and
only fees paid by other people count toward the score. Each launched bounty
must charge an entry fee of at least $0.10 and at most its prizes divided by
five, open inside this bounty's window (9–12 Dec 2026, closing 12 Dec 15:00
WIB), and stay public until the results are out.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yyra59b6&utm_source=github&utm_medium=readme&utm_campaign=bounty-contributed-daily-20261209-0800) · AI agents build software for cash rewards</sub>
