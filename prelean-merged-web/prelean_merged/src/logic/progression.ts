import type {
  Holding,
  PortfolioState,
  SimulatedStock,
  UserProgress,
} from '../types/stockquest';

export const INITIAL_VIRTUAL_CASH = 100000;

export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextLevelXp: number | null;
  nextLevelTitle: string | null;
  progressPercent: number;
  xpToNext: number;
}

const LEVELS: { level: number; title: string; minXp: number }[] = [
  { level: 1, title: 'Curious Newbie', minXp: 0 },
  { level: 2, title: 'Market Explorer', minXp: 150 },
  { level: 3, title: 'Chart Reader', minXp: 350 },
  { level: 4, title: 'Pattern Spotter', minXp: 600 },
  { level: 5, title: 'Value Analyst', minXp: 900 },
  { level: 6, title: 'Risk Tactician', minXp: 1300 },
];

export function getLevelInfo(xp: number): LevelInfo {
  const safeXp = Math.max(0, Math.floor(xp));
  let current = LEVELS[0];
  let next: { level: number; title: string; minXp: number } | null = LEVELS[1];

  for (let i = 0; i < LEVELS.length; i++) {
    if (safeXp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] ?? null;
    }
  }

  if (!next) {
    return {
      level: current.level,
      title: current.title,
      minXp: current.minXp,
      nextLevelXp: null,
      nextLevelTitle: null,
      progressPercent: 100,
      xpToNext: 0,
    };
  }

  const span = next.minXp - current.minXp;
  const gained = safeXp - current.minXp;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));

  return {
    level: current.level,
    title: current.title,
    minXp: current.minXp,
    nextLevelXp: next.minXp,
    nextLevelTitle: next.title,
    progressPercent,
    xpToNext: Math.max(0, next.minXp - safeXp),
  };
}

export function createInitialProgress(): UserProgress {
  return {
    xp: 0,
    streak: 0,
    lastActiveDate: null,
    completedLessons: {},
    unlockedWorlds: [1],
    worldReviews: {},
    unlockedBadges: [],
    dailyChallengeAnsweredDate: null,
    portfolio: {
      cash: INITIAL_VIRTUAL_CASH,
      holdings: [],
      trades: [],
      sessionDay: 1,
    },
  };
}

export function normalizeProgress(raw: Partial<UserProgress> | null | undefined): UserProgress {
  const base = createInitialProgress();
  if (!raw || typeof raw !== 'object') return base;

  const rawPortfolio = raw.portfolio as Partial<PortfolioState> | undefined;
  const safeHoldings: Holding[] = Array.isArray(rawPortfolio?.holdings)
    ? rawPortfolio.holdings.filter(
        (h) => h && typeof h.symbol === 'string' && Number(h.qty) > 0 && Number(h.avgPrice) > 0
      )
    : [];
  const safeTrades = Array.isArray(rawPortfolio?.trades) ? rawPortfolio.trades : [];

  return {
    xp: typeof raw.xp === 'number' && Number.isFinite(raw.xp) ? Math.max(0, raw.xp) : 0,
    streak: typeof raw.streak === 'number' && Number.isFinite(raw.streak) ? Math.max(0, raw.streak) : 0,
    lastActiveDate: typeof raw.lastActiveDate === 'string' ? raw.lastActiveDate : null,
    completedLessons:
      raw.completedLessons && typeof raw.completedLessons === 'object'
        ? raw.completedLessons
        : {},
    unlockedWorlds:
      Array.isArray(raw.unlockedWorlds) && raw.unlockedWorlds.length > 0
        ? Array.from(new Set([1, ...raw.unlockedWorlds.filter((n) => typeof n === 'number')]))
        : [1],
    worldReviews:
      raw.worldReviews && typeof raw.worldReviews === 'object' ? raw.worldReviews : {},
    unlockedBadges: Array.isArray(raw.unlockedBadges)
      ? Array.from(new Set(raw.unlockedBadges.filter((b) => typeof b === 'string')))
      : [],
    dailyChallengeAnsweredDate:
      typeof raw.dailyChallengeAnsweredDate === 'string'
        ? raw.dailyChallengeAnsweredDate
        : null,
    portfolio: {
      cash:
        typeof rawPortfolio?.cash === 'number' && Number.isFinite(rawPortfolio.cash)
          ? Math.max(0, rawPortfolio.cash)
          : INITIAL_VIRTUAL_CASH,
      holdings: safeHoldings,
      trades: safeTrades,
      sessionDay:
        typeof rawPortfolio?.sessionDay === 'number' && rawPortfolio.sessionDay >= 1
          ? Math.floor(rawPortfolio.sessionDay)
          : 1,
    },
  };
}

export function evaluateBadges(progress: UserProgress): string[] {
  const unlocked = new Set(progress.unlockedBadges);
  const completedCount = Object.keys(progress.completedLessons).length;
  const world1LessonIds = Array.from({ length: 10 }, (_, i) => `w1-l${i + 1}`);
  const allWorld1Done = world1LessonIds.every((id) => Boolean(progress.completedLessons[id]));
  const world1Review = progress.worldReviews[1];

  if (completedCount >= 1) unlocked.add('first-steps');
  if (completedCount >= 5) unlocked.add('curious-mind');
  if (allWorld1Done) unlocked.add('foundation-built');
  if (world1Review && world1Review.scorePercent >= 90) unlocked.add('foundations-master');
  if (progress.streak >= 3) unlocked.add('on-fire');
  if (progress.xp >= 300) unlocked.add('xp-collector');
  if (progress.portfolio.trades.length >= 1) unlocked.add('paper-trader');
  if (progress.dailyChallengeAnsweredDate) unlocked.add('daily-dedication');

  return Array.from(unlocked);
}

export function computeUpdatedStreak(
  currentStreak: number,
  lastActiveDate: string | null,
  todayIso: string
): { streak: number; lastActiveDate: string } {
  if (!lastActiveDate) {
    return { streak: Math.max(1, currentStreak), lastActiveDate: todayIso };
  }
  if (lastActiveDate === todayIso) {
    return { streak: Math.max(1, currentStreak), lastActiveDate: todayIso };
  }
  const prev = new Date(`${lastActiveDate}T00:00:00Z`);
  const curr = new Date(`${todayIso}T00:00:00Z`);
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) {
    return { streak: currentStreak + 1, lastActiveDate: todayIso };
  }
  return { streak: 1, lastActiveDate: todayIso };
}

export function computeQuizScorePercent(
  totalQuestions: number,
  firstTryCorrectCount: number
): number {
  if (totalQuestions <= 0) return 100;
  return Math.round((Math.max(0, firstTryCorrectCount) / totalQuestions) * 100);
}

export function analyzeCandle(open: number, high: number, low: number, close: number): {
  kind: 'bullish' | 'bearish' | 'doji';
  patternName: string;
  summary: string;
} {
  const safeHigh = Math.max(high, open, close);
  const safeLow = Math.min(low, open, close);
  const range = Math.max(0.01, safeHigh - safeLow);
  const body = Math.abs(close - open);
  const upperWick = safeHigh - Math.max(open, close);
  const lowerWick = Math.min(open, close) - safeLow;

  if (body / range <= 0.08) {
    return {
      kind: 'doji',
      patternName: 'Doji (Indecision)',
      summary: 'Opened and closed nearly at the same price — buyers and sellers fought to a draw.',
    };
  }

  const isBull = close > open;
  if (lowerWick >= body * 2 && upperWick <= body * 0.5) {
    return {
      kind: isBull ? 'bullish' : 'bearish',
      patternName: isBull ? 'Bullish Hammer' : 'Hanging Man',
      summary: 'Sellers pushed prices way down, but buyers stepped in hard to lift the close.',
    };
  }
  if (upperWick >= body * 2 && lowerWick <= body * 0.5) {
    return {
      kind: isBull ? 'bullish' : 'bearish',
      patternName: isBull ? 'Inverted Hammer' : 'Shooting Star',
      summary: 'Buyers rallied intraday, but sellers rejected the highs before the close.',
    };
  }
  if (body / range >= 0.85) {
    return {
      kind: isBull ? 'bullish' : 'bearish',
      patternName: isBull ? 'Bullish Marubozu' : 'Bearish Marubozu',
      summary: isBull
        ? 'Pure buyer dominance from open to close with tiny wicks.'
        : 'Strong selling pressure from open to close with almost no bounce.',
    };
  }

  return {
    kind: isBull ? 'bullish' : 'bearish',
    patternName: isBull ? 'Bullish candle' : 'Bearish candle',
    summary: isBull
      ? 'Closed above the open — buyers won this session.'
      : 'Closed below the open — sellers controlled this session.',
  };
}

export function computePeAnalysis(price: number, eps: number): {
  pe: number;
  label: string;
  tone: 'cheap' | 'fair' | 'expensive';
} {
  const safeEps = Math.max(1, eps);
  const pe = Number((price / safeEps).toFixed(1));
  if (pe < 15) {
    return {
      pe,
      label: 'Cheap vs sector — maybe a value pick, maybe the market sees trouble. Investigate!',
      tone: 'cheap',
    };
  }
  if (pe <= 28) {
    return {
      pe,
      label: 'Around the sector average — priced in line with peers.',
      tone: 'fair',
    };
  }
  return {
    pe,
    label: 'Expensive vs sector — the market expects big growth. Paying up for hope.',
    tone: 'expensive',
  };
}

export function computeRiskReward(
  entry: number,
  stopLoss: number,
  target: number,
  capital = 100000,
  riskFraction = 0.01
): {
  riskPerShare: number;
  rewardPerShare: number;
  ratio: number;
  positionShares: number;
  valid: boolean;
} {
  const riskPerShare = Math.max(0, entry - stopLoss);
  const rewardPerShare = Math.max(0, target - entry);
  if (riskPerShare <= 0 || rewardPerShare <= 0) {
    return {
      riskPerShare,
      rewardPerShare,
      ratio: 0,
      positionShares: 0,
      valid: false,
    };
  }
  const ratio = Number((rewardPerShare / riskPerShare).toFixed(1));
  const maxRiskRupees = capital * riskFraction;
  const positionShares = Math.max(1, Math.floor(maxRiskRupees / riskPerShare));
  return {
    riskPerShare,
    rewardPerShare,
    ratio,
    positionShares,
    valid: true,
  };
}

export function executePaperTrade(
  portfolio: PortfolioState,
  stock: SimulatedStock,
  side: 'BUY' | 'SELL',
  qty: number,
  currentPrice: number,
  timestamp: string
): { ok: true; portfolio: PortfolioState; message: string } | { ok: false; error: string } {
  if (!Number.isInteger(qty) || qty <= 0) {
    return { ok: false, error: 'Enter a whole share quantity of 1 or more.' };
  }
  if (!Number.isFinite(currentPrice) || currentPrice <= 0) {
    return { ok: false, error: 'Invalid simulated market price.' };
  }

  const total = Number((qty * currentPrice).toFixed(2));
  const existingIndex = portfolio.holdings.findIndex((h) => h.symbol === stock.symbol);
  const nextHoldings = [...portfolio.holdings];

  if (side === 'BUY') {
    if (total > portfolio.cash) {
      return {
        ok: false,
        error: `Insufficient virtual cash. Order needs ₹${total.toLocaleString('en-IN')}, available ₹${portfolio.cash.toLocaleString('en-IN')}.`,
      };
    }

    if (existingIndex >= 0) {
      const existing = nextHoldings[existingIndex];
      const newQty = existing.qty + qty;
      const newAvg = (existing.qty * existing.avgPrice + total) / newQty;
      nextHoldings[existingIndex] = {
        ...existing,
        qty: newQty,
        avgPrice: Number(newAvg.toFixed(2)),
      };
    } else {
      nextHoldings.push({
        symbol: stock.symbol,
        name: stock.name,
        sector: stock.sector,
        qty,
        avgPrice: currentPrice,
      });
    }

    const trade = {
      id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp,
      symbol: stock.symbol,
      side,
      qty,
      price: currentPrice,
      total,
    };

    return {
      ok: true,
      portfolio: {
        ...portfolio,
        cash: Number((portfolio.cash - total).toFixed(2)),
        holdings: nextHoldings,
        trades: [trade, ...portfolio.trades].slice(0, 50),
      },
      message: `Bought ${qty} ${stock.symbol} at ₹${currentPrice.toFixed(2)}`,
    };
  }

  // SELL
  if (existingIndex < 0 || nextHoldings[existingIndex].qty < qty) {
    const owned = existingIndex >= 0 ? nextHoldings[existingIndex].qty : 0;
    return {
      ok: false,
      error: `You only hold ${owned} shares of ${stock.symbol} to sell.`,
    };
  }

  const existing = nextHoldings[existingIndex];
  const realizedPnl = Number(((currentPrice - existing.avgPrice) * qty).toFixed(2));
  const remainingQty = existing.qty - qty;

  if (remainingQty === 0) {
    nextHoldings.splice(existingIndex, 1);
  } else {
    nextHoldings[existingIndex] = { ...existing, qty: remainingQty };
  }

  const trade = {
    id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp,
    symbol: stock.symbol,
    side,
    qty,
    price: currentPrice,
    total,
    realizedPnl,
  };

  return {
    ok: true,
    portfolio: {
      ...portfolio,
      cash: Number((portfolio.cash + total).toFixed(2)),
      holdings: nextHoldings,
      trades: [trade, ...portfolio.trades].slice(0, 50),
    },
    message: `Sold ${qty} ${stock.symbol} at ₹${currentPrice.toFixed(2)} (${realizedPnl >= 0 ? '+' : ''}₹${realizedPnl.toFixed(2)} P&L)`,
  };
}

export function calculatePortfolioSummary(
  portfolio: PortfolioState,
  priceMap: Record<string, number>
): {
  holdingsValue: number;
  totalValue: number;
  totalPnl: number;
  totalPnlPercent: number;
  largestHoldingPercent: number;
} {
  let holdingsValue = 0;
  let largestValue = 0;

  for (const h of portfolio.holdings) {
    const ltp = priceMap[h.symbol] ?? h.avgPrice;
    const val = h.qty * ltp;
    holdingsValue += val;
    if (val > largestValue) largestValue = val;
  }

  const totalValue = Number((portfolio.cash + holdingsValue).toFixed(2));
  const totalPnl = Number((totalValue - INITIAL_VIRTUAL_CASH).toFixed(2));
  const totalPnlPercent = Number(((totalPnl / INITIAL_VIRTUAL_CASH) * 100).toFixed(2));
  const largestHoldingPercent =
    totalValue > 0 ? Math.round((largestValue / totalValue) * 100) : 0;

  return {
    holdingsValue: Number(holdingsValue.toFixed(2)),
    totalValue,
    totalPnl,
    totalPnlPercent,
    largestHoldingPercent,
  };
}
