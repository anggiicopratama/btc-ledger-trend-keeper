const STEP_MS = 15 * 60_000;
const LOOKBACK = 12;
const BUY_PCT = 20;
const SELL_PCT = 100;
const HOLD = { action: 'hold' } as const;

interface AssetView {
  closes: bigint[];
  held: boolean;
  pending: { side: 'buy' | 'sell'; t: number } | null;
  peakClose: bigint | null;
}

const views = new Map<string, AssetView>();

async function* stdinLines(): AsyncGenerator<string> {
  let rest: Buffer = Buffer.alloc(0);
  for await (const chunk of process.stdin as AsyncIterable<Buffer>) {
    rest = rest.length === 0 ? chunk : Buffer.concat([rest, chunk]);
    for (let nl = rest.indexOf(0x0a); nl !== -1; nl = rest.indexOf(0x0a)) {
      yield rest.subarray(0, nl).toString('utf8');
      rest = rest.subarray(nl + 1);
    }
  }
  if (rest.length > 0) yield rest.toString('utf8');
}

function decide(line: string): object {
  let candle: { asset?: unknown; t?: unknown; open?: unknown; close?: unknown };
  try {
    candle = JSON.parse(line);
  } catch {
    return HOLD;
  }
  if (candle === null || typeof candle !== 'object') return HOLD;

  const { asset, t, open, close } = candle;
  if (
    typeof asset !== 'string'
    || !Number.isSafeInteger(t)
    || typeof open !== 'string'
    || typeof close !== 'string'
    || !/^[0-9]{1,20}$/.test(open)
    || !/^[0-9]{1,20}$/.test(close)
  ) return HOLD;

  let view = views.get(asset);
  if (view === undefined) {
    view = { closes: [], held: false, pending: null, peakClose: null };
    views.set(asset, view);
  }

  const closePrice = BigInt(close);
  // An order fills only when this candle belongs to the immediately following step.
  if (view.pending !== null && (t as number) === view.pending.t + STEP_MS) {
    view.held = view.pending.side === 'buy';
    view.peakClose = view.held ? closePrice : null;
  }
  view.pending = null;

  view.closes.push(closePrice);
  if (view.closes.length > LOOKBACK + 1) view.closes.shift();
  if (view.held && (view.peakClose === null || closePrice > view.peakClose)) {
    view.peakClose = closePrice;
  }
  if (view.closes.length < LOOKBACK + 1) return HOLD;

  const previousClose = view.closes[0] as bigint;
  const openPrice = BigInt(open);

  if (!view.held && closePrice > openPrice && closePrice * 100n > previousClose * 101n) {
    view.pending = { side: 'buy', t: t as number };
    return { action: 'buy', pct: BUY_PCT };
  }

  if (view.held) {
    const trendReversed = closePrice < previousClose;
    const trailingStop = view.peakClose !== null && closePrice * 1000n < view.peakClose * 950n;
    if (trendReversed || trailingStop) {
      view.pending = { side: 'sell', t: t as number };
      return { action: 'sell', pct: SELL_PCT };
    }
  }

  return HOLD;
}

for await (const line of stdinLines()) {
  const answer = `${JSON.stringify(decide(line))}\n`;
  if (!process.stdout.write(answer)) {
    await new Promise<void>((resolve) => process.stdout.once('drain', resolve));
  }
}
