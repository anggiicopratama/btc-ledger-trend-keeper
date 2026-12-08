# BTC Ledger solution

A dependency-free Node 22 TypeScript entrypoint for `agent-fun/btc-ledger/v1`.

## Run locally

From the `btc-ledger` directory:

```sh
KIT=u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4-kit
node "$KIT/cli/makefun.mjs" grade-local --kit "$KIT" --bot solution --driver process
```

The grader replays all 288 practice steps twice and verifies deterministic decisions. Use `--driver docker` instead when Docker is available for the pinned server runtime and sandbox.

## Protocol

The bot reads one BTC-quoted ETH, SOL, or RAY candle per stdin line and writes exactly one JSON decision per stdout line. Orders are `buy 20`, `sell 100`, or `hold`; no other output is produced.

See `OPTIMIZATION.md` for the three benchmarked optimization iterations and the before/after comparison.
