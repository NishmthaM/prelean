import type { CandlePoint, SimulatedStock } from '../types/stockquest';

function buildSeedCandles(base: number, pattern: number[]): CandlePoint[] {
  const candles: CandlePoint[] = [];
  let prevClose = base;
  for (let i = 0; i < pattern.length; i++) {
    const pct = pattern[i];
    const open = Number((prevClose * (1 + (i % 3 === 0 ? 0.002 : -0.001))).toFixed(2));
    const close = Number((open * (1 + pct)).toFixed(2));
    const high = Number((Math.max(open, close) * (1 + 0.009 + (i % 4) * 0.002)).toFixed(2));
    const low = Number((Math.min(open, close) * (1 - 0.008 - (i % 3) * 0.002)).toFixed(2));
    const volume = Math.round(950000 + Math.abs(pct) * 45000000 + i * 25000);
    candles.push({
      day: `D${i + 1}`,
      open,
      high,
      low,
      close,
      volume,
    });
    prevClose = close;
  }
  return candles;
}

export const INITIAL_SIM_STOCKS: SimulatedStock[] = [
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries Ltd',
    exchange: 'NSE',
    sector: 'Energy & Retail',
    peRatio: 26.8,
    marketCapCr: '₹19.8L Cr',
    candles: buildSeedCandles(2820, [
      0.012, -0.006, 0.018, 0.009, -0.011, 0.014, 0.007, -0.004, 0.015, -0.008,
      0.011, 0.006, -0.013, 0.019, 0.008, -0.005, 0.014, 0.01,
    ]),
  },
  {
    symbol: 'TCS',
    name: 'Tata Consultancy Services',
    exchange: 'NSE',
    sector: 'IT Services',
    peRatio: 28.4,
    marketCapCr: '₹14.4L Cr',
    candles: buildSeedCandles(3840, [
      -0.008, 0.014, 0.011, -0.005, 0.016, 0.004, -0.012, 0.009, 0.013, -0.007,
      0.005, 0.015, -0.006, 0.01, 0.008, -0.004, 0.011, 0.006,
    ]),
  },
  {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Ltd',
    exchange: 'BSE',
    sector: 'Banking',
    peRatio: 18.2,
    marketCapCr: '₹12.9L Cr',
    candles: buildSeedCandles(1610, [
      0.009, 0.005, -0.01, 0.012, 0.008, -0.006, 0.004, 0.014, -0.009, 0.011,
      0.007, -0.003, 0.012, -0.008, 0.01, 0.006, -0.004, 0.009,
    ]),
  },
  {
    symbol: 'INFY',
    name: 'Infosys Ltd',
    exchange: 'NSE',
    sector: 'IT Services',
    peRatio: 25.1,
    marketCapCr: '₹7.6L Cr',
    candles: buildSeedCandles(1740, [
      0.015, -0.009, 0.011, 0.006, -0.014, 0.018, 0.009, -0.007, 0.012, 0.004,
      -0.01, 0.014, 0.007, -0.005, 0.016, -0.008, 0.011, 0.008,
    ]),
  },
  {
    symbol: 'TATAMOTORS',
    name: 'Tata Motors Ltd',
    exchange: 'NSE',
    sector: 'Automobiles',
    peRatio: 11.4,
    marketCapCr: '₹3.4L Cr',
    candles: buildSeedCandles(885, [
      0.022, -0.014, 0.019, 0.012, -0.018, 0.025, -0.009, 0.016, 0.011, -0.015,
      0.021, 0.008, -0.011, 0.017, 0.014, -0.008, 0.019, 0.011,
    ]),
  },
  {
    symbol: 'ITC',
    name: 'ITC Ltd',
    exchange: 'BSE',
    sector: 'FMCG',
    peRatio: 27.2,
    marketCapCr: '₹5.9L Cr',
    candles: buildSeedCandles(468, [
      0.005, 0.004, -0.003, 0.008, 0.006, -0.005, 0.007, 0.003, -0.004, 0.009,
      0.005, -0.002, 0.006, 0.004, -0.003, 0.008, 0.005, 0.004,
    ]),
  },
];

export type MarketScenario = 'steady' | 'earnings-beat' | 'rate-hold' | 'pullback';

export function advanceStockSession(
  stocks: SimulatedStock[],
  nextDayNum: number,
  scenario: MarketScenario
): SimulatedStock[] {
  const scenarioBias: Record<MarketScenario, number> = {
    steady: 0.003,
    'earnings-beat': 0.032,
    'rate-hold': 0.015,
    pullback: -0.028,
  };

  return stocks.map((stock, idx) => {
    const last = stock.candles[stock.candles.length - 1];
    const wave = Math.sin(nextDayNum * 1.7 + idx * 1.3) * 0.014;
    const pct = scenarioBias[scenario] + wave;
    const open = Number((last.close * (1 + wave * 0.25)).toFixed(2));
    const close = Number(Math.max(10, open * (1 + pct)).toFixed(2));
    const high = Number((Math.max(open, close) * 1.011).toFixed(2));
    const low = Number((Math.min(open, close) * 0.989).toFixed(2));
    const volume = Math.round(1100000 + Math.abs(pct) * 42000000);
    const nextCandles = [...stock.candles.slice(-23), {
      day: `D${18 + nextDayNum}`,
      open,
      high,
      low,
      close,
      volume,
    }];
    return { ...stock, candles: nextCandles };
  });
}
