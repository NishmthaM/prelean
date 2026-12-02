export type NavTab = 'dashboard' | 'worlds' | 'lab' | 'simulator';

export type LessonInteractionType =
  | 'tap-cards'
  | 'pie-slider'
  | 'price-move'
  | 'order-match'
  | 'funding-toggle'
  | 'index-explorer'
  | 'sebi-cases'
  | 'market-sort'
  | 'ipo-bidding'
  | 'horizon-compare'
  | 'sentiment-sim';

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  correctExplanation: string;
  wrongHint: string;
  topicTag: string;
  recommendedLessonId?: string;
}

export interface LessonStep {
  id: string;
  kind: 'intro' | 'interactive' | 'quiz' | 'takeaway';
  title: string;
  subtitle: string;
  visualType?: 'barter-vs-money' | 'pie-business' | 'exchange-flow' | 'debt-vs-equity' | 'nse-bse' | 'sebi-shield' | 'primary-secondary' | 'ipo-timeline' | 'investor-trader' | 'bull-bear';
  interactionType?: LessonInteractionType;
  quiz?: QuizQuestion;
  takeawayText?: string;
}

export interface LessonDefinition {
  id: string;
  worldId: number;
  order: number;
  title: string;
  questionHook: string;
  durationMinutes: number;
  xpReward: number;
  steps: LessonStep[];
}

export interface WorldDefinition {
  id: number;
  title: string;
  subtitle: string;
  topics: string[];
  isBuilt: boolean;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  icon: 'sprout' | 'brain' | 'layers' | 'award' | 'flame' | 'zap' | 'trending' | 'target';
}

export interface DailyChallengeItem {
  id: string;
  question: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  explanation: string;
  xpReward: number;
}

export interface Holding {
  symbol: string;
  name: string;
  sector: string;
  qty: number;
  avgPrice: number;
}

export interface TradeRecord {
  id: string;
  timestamp: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  qty: number;
  price: number;
  total: number;
  realizedPnl?: number;
}

export interface PortfolioState {
  cash: number;
  holdings: Holding[];
  trades: TradeRecord[];
  sessionDay: number;
}

export interface CompletedLessonRecord {
  lessonId: string;
  title: string;
  xpEarned: number;
  quizScore: number;
  completedAt: string;
}

export interface WorldReviewResult {
  worldId: number;
  scorePercent: number;
  passed: boolean;
  weakTopics: string[];
  recommendedLessonIds: string[];
  completedAt: string;
}

export interface UserProgress {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  completedLessons: Record<string, CompletedLessonRecord>;
  unlockedWorlds: number[];
  worldReviews: Record<number, WorldReviewResult>;
  unlockedBadges: string[];
  dailyChallengeAnsweredDate: string | null;
  portfolio: PortfolioState;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface CandlePoint {
  day: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface SimulatedStock {
  symbol: string;
  name: string;
  exchange: 'NSE' | 'BSE';
  sector: string;
  peRatio: number;
  marketCapCr: string;
  candles: CandlePoint[];
}
