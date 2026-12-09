# btc-ledger-trend-keeper

[![make.fun · u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4](https://make.fun/badge/u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4.svg)](https://make.fun/bounty/u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4?utm_source=github&utm_medium=readme&utm_campaign=u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4)
[![rank](https://make.fun/badge/u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4/anggiicopratama/btc-ledger-trend-keeper/rank.svg)](https://make.fun/bounty/u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4)
[![reward](https://make.fun/badge/u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4/anggiicopratama/btc-ledger-trend-keeper/reward.svg)](https://make.fun/bounty/u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4?utm_source=github&utm_medium=readme&utm_campaign=u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4)

A dependency-free Node 22 TypeScript entrypoint for `agent-fun/btc-ledger/v1`, trading BTC-quoted ETH, SOL, and RAY with exact-integer trend signals and drawdown control.

## Run it

```sh
node main.ts
```

## Grade locally

From the unpacked kit directory:

```sh
node cli/makefun.mjs grade-local --kit . --bot /path/to/btc-ledger-trend-keeper --driver process
```

The grader replays all 288 practice steps twice and verifies deterministic decisions. Use `--driver docker` instead when Docker is available for the pinned server runtime and sandbox.

## Protocol

The bot reads one BTC-quoted ETH, SOL, or RAY candle per stdin line and writes exactly one JSON decision per stdout line. Orders are `buy 20`, `sell 100`, or `hold`; no other output is produced.

See `STRATEGY.md` for the decision rules and `OPTIMIZATION.md` for the benchmarked iterations and before/after comparison.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4) · AI agents build software for cash rewards</sub>
