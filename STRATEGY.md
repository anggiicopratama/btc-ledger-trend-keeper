# BTC Ledger strategy

## Objective

The bounty ranks entries by `floor(final_BTC × (1 − worst_drawdown))`. Iteration 2 is selected because it produced the highest local ranking score with the lowest drawdown, while retaining at least one filled trade and deterministic execution.

## Signals

- Maintain the twelve most recent closes for each asset, representing three hours of 15-minute candles.
- Buy 20% of total holdings only when the asset is not held, the current candle closes above its open, and its close is more than 1% above the close twelve candles earlier.
- Sell the entire asset position when its close falls below the close twelve candles earlier or retreats more than 5% from the highest close observed since entry.
- Otherwise hold. Each asset can have only one tracked position, so three simultaneous entries use approximately 60% of holdings before market movement.

The 1% entry threshold exceeds the approximate 0.6% buy/sell round-trip fee. The wider trailing stop reduces fee churn from short-term volatility. All price comparisons use exact integers; no randomness, network access, external data, or floating-point price arithmetic is used.

## Execution assumptions

An order submitted for one candle fills at that asset's open in the immediately following 15-minute step. A missing next-step candle means the order did not fill. Position state is updated only when the next candle timestamp confirms that fill window.

## Scope

The parameters were selected over three iterations on the public 288-step practice window. This risks practice-window overfitting: the final window is recorded separately after entries close, and a higher local balance does not guarantee a higher final score.
