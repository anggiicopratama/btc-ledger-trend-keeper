# Local optimization results

Target: maximize final BTC on the public practice window using `grade-local --driver process`. No entry was submitted.

| Version | Change | Final BTC | Score (pBTC) | Worst drawdown | Trades | Fees (pBTC) |
|---|---|---:|---:|---:|---:|---:|
| Initial | 1-hour lookback, 20% positions, 1.5% trailing stop | 0.993124175624 | 967017069886 | 2.6287% | 38 | 24034957441 |
| Iteration 1 | 3-hour lookback, 2.5% trailing stop | 1.012759574225 | 997637793749 | 1.4931% | 26 | 16893046702 |
| Iteration 2 | 5% trailing stop | 1.014183950797 | 999051174856 | 1.4921% | 24 | 15683961973 |
| Iteration 3 | 30% positions | **1.020906643250** | 998304344694 | 2.2139% | 24 | 23535885315 |

All four runs finished, had zero rejected decisions out of 864, met the filled-trade bar, and reproduced the L1 regrade byte for byte.

## Before versus after

- Final BTC increased by **0.027782467626 BTC** (**2.7975%**).
- Score increased by **31,287,274,808 pBTC** (**3.2354%**).
- Trades decreased from 38 to 24.
- Worst drawdown decreased from 2.6287% to 2.2139%.

## Iteration 2 versus Iteration 3

Iteration 2 is selected for the official entry. Its ranking score is **746,830,162 pBTC higher** than Iteration 3, and its worst drawdown is **0.7218 percentage points lower**. Iteration 3 finishes with 0.006722692453 BTC more, but that is not the ranking metric: its larger 30% allocation increases exposure and drawdown enough to produce a lower score.

Both versions were tuned on the same single 288-step practice window, so neither has out-of-sample validation. Iteration 2 is the relatively safer choice because it uses less leverage-like exposure, retains a cash buffer of roughly 40% across three positions, and has the better ranking score and drawdown. This does not eliminate practice-window overfitting or guarantee final-window performance.

These are practice-window results under the unisolated process driver, not a server-identical `result_sha256`.
