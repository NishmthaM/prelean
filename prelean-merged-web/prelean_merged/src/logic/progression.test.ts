import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeCandle,
  calculatePortfolioSummary,
  computePeAnalysis,
  computeQuizScorePercent,
  computeRiskReward,
  computeUpdatedStreak,
  createInitialProgress,
  evaluateBadges,
  executePaperTrade,
  getLevelInfo,
  normalizeProgress,
} from './progression';
import type { SimulatedStock } from '../types/stockquest';

const sampleStock: SimulatedStock = {
  symbol: 'TCS',
  name: 'Tata Consultancy Services',
  exchange: 'NSE',
  sector: 'IT Services',
  peRatio: 28.4,
  marketCapCr: '₹14.2L Cr',
  candles: [
    { day: 'D1', open: 3800, high: 3840, low: 3780, close: 3820, volume: 1200000 },
  ],
};

test('getLevelInfo computes levels and xpToNext accurately', () => {
  const lvl1 = getLevelInfo(0);
  assert.equal(lvl1.level, 1);
  assert.equal(lvl1.title, 'Curious Newbie');
  assert.equal(lvl1.xpToNext, 150);

  const lvl2 = getLevelInfo(150);
  assert.equal(lvl2.level, 2);
  assert.equal(lvl2.title, 'Market Explorer');
  assert.equal(lvl2.xpToNext, 200);
});

test('normalizeProgress repairs missing or malformed portfolio fields safely', () => {
  const repaired = normalizeProgress({
    xp: 50,
    portfolio: { cash: 50000 } as never,
  });
  assert.equal(repaired.xp, 50);
  assert.deepEqual(repaired.portfolio.holdings, []);
  assert.deepEqual(repaired.portfolio.trades, []);
  assert.deepEqual(repaired.unlockedWorlds, [1]);
});

test('evaluateBadges unlocks badges when thresholds are met', () => {
  const p = createInitialProgress();
  p.xp = 320;
  p.streak = 3;
  p.dailyChallengeAnsweredDate = '2026-11-21';
  p.completedLessons['w1-l1'] = {
    lessonId: 'w1-l1',
    title: 'What is money?',
    xpEarned: 50,
    quizScore: 100,
    completedAt: '2026-11-21',
  };
  const badges = evaluateBadges(p);
  assert.ok(badges.includes('first-steps'));
  assert.ok(badges.includes('on-fire'));
  assert.ok(badges.includes('xp-collector'));
  assert.ok(badges.includes('daily-dedication'));
  assert.ok(!badges.includes('foundation-built'));
});

test('computeUpdatedStreak increments on consecutive days and resets after gap', () => {
  assert.deepEqual(computeUpdatedStreak(0, null, '2026-11-21'), {
    streak: 1,
    lastActiveDate: '2026-11-21',
  });
  assert.deepEqual(computeUpdatedStreak(2, '2026-11-20', '2026-11-21'), {
    streak: 3,
    lastActiveDate: '2026-11-21',
  });
  assert.deepEqual(computeUpdatedStreak(4, '2026-11-18', '2026-11-21'), {
    streak: 1,
    lastActiveDate: '2026-11-21',
  });
});

test('computeQuizScorePercent calculates first-try accuracy', () => {
  assert.equal(computeQuizScorePercent(1, 1), 100);
  assert.equal(computeQuizScorePercent(1, 0), 0);
  assert.equal(computeQuizScorePercent(5, 4), 80);
});

test('analyzeCandle classifies bullish, bearish, doji, and hammer candles', () => {
  assert.equal(analyzeCandle(100, 120, 95, 115).kind, 'bullish');
  assert.equal(analyzeCandle(120, 125, 95, 100).kind, 'bearish');
  assert.equal(analyzeCandle(100, 115, 85, 101).kind, 'doji');
  assert.equal(analyzeCandle(100, 106, 70, 105).patternName, 'Bullish Hammer');
});

test('computePeAnalysis and computeRiskReward calculate financial metrics accurately', () => {
  const pe = computePeAnalysis(500, 25);
  assert.equal(pe.pe, 20);
  assert.equal(pe.tone, 'fair');

  const rr = computeRiskReward(100, 95, 112, 100000, 0.01);
  assert.equal(rr.valid, true);
  assert.equal(rr.ratio, 2.4);
  assert.equal(rr.positionShares, 200);
});

test('executePaperTrade enforces cash/holding rules and computes realized P&L', () => {
  const p = createInitialProgress().portfolio;

  const failTooExpensive = executePaperTrade(p, sampleStock, 'BUY', 100, 3820, '2026-11-21');
  assert.equal(failTooExpensive.ok, false);

  const buyRes = executePaperTrade(p, sampleStock, 'BUY', 10, 3800, '2026-11-21');
  assert.equal(buyRes.ok, true);
  if (!buyRes.ok) return;
  assert.equal(buyRes.portfolio.cash, 62000);
  assert.equal(buyRes.portfolio.holdings[0].qty, 10);

  const sellTooMuch = executePaperTrade(buyRes.portfolio, sampleStock, 'SELL', 15, 3900, '2026-11-21');
  assert.equal(sellTooMuch.ok, false);

  const sellRes = executePaperTrade(buyRes.portfolio, sampleStock, 'SELL', 4, 3900, '2026-11-21');
  assert.equal(sellRes.ok, true);
  if (!sellRes.ok) return;
  assert.equal(sellRes.portfolio.cash, 77600);
  assert.equal(sellRes.portfolio.holdings[0].qty, 6);
  assert.equal(sellRes.portfolio.trades[0].realizedPnl, 400);

  const summary = calculatePortfolioSummary(sellRes.portfolio, { TCS: 3900 });
  assert.equal(summary.totalValue, 77600 + 6 * 3900);
  assert.equal(summary.totalPnl, 1000);
});
