import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { WORLD1_LESSONS, WORLD1_REVIEW_QUESTIONS } from '../data/curriculum';
import { computeQuizScorePercent } from '../logic/progression';
import type {
  LessonDefinition,
  LessonInteractionType,
  LessonStep,
  QuizQuestion,
  WorldReviewResult,
} from '../types/stockquest';

interface LessonPlayerProps {
  lesson: LessonDefinition;
  alreadyCompleted: boolean;
  hasNextLesson: boolean;
  onCompleteLesson: (lesson: LessonDefinition, quizScore: number) => void;
  onNextLesson: () => void;
  onBackToWorld: () => void;
}

function IntroVisual({ type }: { type?: LessonStep['visualType'] }) {
  switch (type) {
    case 'barter-vs-money':
      return (
        <div className="mt-6 flex items-center justify-center rounded-2xl bg-[#EBF7FA] p-6">
          <svg viewBox="0 0 360 120" className="h-28 w-full max-w-sm" aria-hidden="true">
            <rect x="16" y="22" width="110" height="76" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
            <text x="71" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B1727">Barter</text>
            <text x="71" y="75" textAnchor="middle" fontSize="11" fill="#64748B">Slow · Exact match</text>
            <path d="M142 60 H218" stroke="#0D7C66" strokeWidth="2.5" strokeDasharray="5 4" />
            <polygon points="216,54 228,60 216,66" fill="#0D7C66" />
            <rect x="234" y="22" width="110" height="76" rx="14" fill="#0B1727" />
            <text x="289" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Money ₹</text>
            <text x="289" y="75" textAnchor="middle" fontSize="11" fill="#99F6E4">Instant · Universal</text>
          </svg>
        </div>
      );
    case 'pie-business':
      return (
        <div className="mt-6 flex items-center justify-center rounded-2xl bg-[#EBF7FA] p-6">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
                <circle cx="60" cy="60" r="46" fill="none" stroke="#FFFFFF" strokeWidth="18" />
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#0D7C66"
                  strokeWidth="18"
                  strokeDasharray="85 289"
                  transform="rotate(-90 60 60)"
                />
                <text x="82" y="45" fontSize="11" fontWeight="700" fill="#0B1727">YOU</text>
              </svg>
              <span className="mt-1 text-xs font-semibold text-slate-600">Chai Points Ltd</span>
            </div>
            <div className="rounded-2xl border border-[#CBD5E1] bg-white px-5 py-4 text-center shadow-xs">
              <p className="font-display text-lg font-bold text-[#0B1727] font-mono-num">1,000</p>
              <p className="text-xs text-slate-500">shares total</p>
              <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-1/3 rounded-full bg-[#0284C7]" />
              </div>
            </div>
          </div>
        </div>
      );
    case 'exchange-flow':
      return (
        <div className="mt-6 flex items-center justify-center rounded-2xl bg-[#EBF7FA] p-6">
          <svg viewBox="0 0 380 120" className="h-28 w-full max-w-md" aria-hidden="true">
            <circle cx="60" cy="48" r="22" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
            <text x="60" y="53" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">Buyer</text>
            <path d="M88 48 H135" stroke="#0284C7" strokeWidth="2.5" />
            <polygon points="133,43 142,48 133,53" fill="#0284C7" />
            <rect x="144" y="20" width="92" height="58" rx="14" fill="#FFFFFF" stroke="#0D7C66" strokeWidth="2" />
            <text x="190" y="46" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0B1727">EXCHANGE</text>
            <text x="190" y="64" textAnchor="middle" fontSize="10" fill="#0D7C66">Price Discovery</text>
            <path d="M292 48 H245" stroke="#E11D48" strokeWidth="2.5" />
            <polygon points="247,43 238,48 247,53" fill="#E11D48" />
            <circle cx="320" cy="48" r="22" fill="#FFE4E6" stroke="#F43F5E" strokeWidth="2" />
            <text x="320" y="53" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9F1239">Seller</text>
          </svg>
        </div>
      );
    default:
      return (
        <div className="mt-6 flex items-center justify-center rounded-2xl bg-[#EBF7FA] p-6">
          <div className="flex items-center gap-4 rounded-2xl border border-[#BAE6FD] bg-white px-6 py-4">
            <ShieldCheck className="h-8 w-8 text-[#0D7C66]" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                Visual Concept
              </p>
              <p className="text-sm font-semibold text-[#0B1727]">
                Interact with the next screen to discover the rule yourself.
              </p>
            </div>
          </div>
        </div>
      );
  }
}

function InteractiveStepWidget({
  type,
  onReady,
}: {
  type: LessonInteractionType;
  onReady: () => void;
}) {
  // 1. tap-cards
  const [tappedCards, setTappedCards] = useState<Record<string, boolean>>({});
  // 2. pie-slider
  const [pieShares, setPieShares] = useState(100);
  const [pieMoved, setPieMoved] = useState(false);
  // 3. price-move
  const [marketPrice, setMarketPrice] = useState(100);
  const [priceMoved, setPriceMoved] = useState(false);
  // 4. order-match
  const [matchedOrders, setMatchedOrders] = useState<number[]>([]);
  // 5. funding-toggle
  const [fundingChoice, setFundingChoice] = useState<'loan' | 'equity'>('loan');
  const [yearMode, setYearMode] = useState<'boom' | 'slow'>('slow');
  const [fundingToggled, setFundingToggled] = useState(false);
  // 6. index-explorer
  const [activeIndex, setActiveIndex] = useState<'sensex' | 'nifty'>('sensex');
  const [indexFlipped, setIndexFlipped] = useState(false);
  // 7. sebi-cases
  const [sebiChecked, setSebiChecked] = useState<Record<string, boolean>>({});
  // 8. market-sort
  const [sortedItems, setSortedItems] = useState<Record<string, 'primary' | 'secondary'>>({});
  // 9. ipo-bidding
  const [bidPrice, setBidPrice] = useState(490);
  const [listingPrice, setListingPrice] = useState(560);
  const [ipoInteracted, setIpoInteracted] = useState(false);
  // 10. horizon-compare
  const [horizonProfile, setHorizonProfile] = useState<'intraday' | 'swing' | 'investor'>('intraday');
  const [horizonsVisited, setHorizonsVisited] = useState<Record<string, boolean>>({ intraday: true });
  // 11. sentiment-sim
  const [earningsGrowth, setEarningsGrowth] = useState(18);
  const [fearLevel, setFearLevel] = useState(25);
  const [sentimentMoved, setSentimentMoved] = useState(false);

  if (type === 'tap-cards') {
    const cards = [
      {
        id: 'exchange',
        title: 'Medium of exchange',
        detail: 'Buy coffee or books without needing to trade goats or wheat.',
      },
      {
        id: 'store',
        title: 'Store of value',
        detail: 'Hold today’s earnings safely to spend or invest months later.',
      },
      {
        id: 'unit',
        title: 'Unit of account',
        detail: 'Measure value cleanly with one shared yardstick (₹100 vs ₹500).',
      },
    ];
    const tappedCount = Object.keys(tappedCards).length;

    return (
      <div className="mt-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {cards.map((c) => {
            const revealed = Boolean(tappedCards[c.id]);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  const next = { ...tappedCards, [c.id]: true };
                  setTappedCards(next);
                  if (Object.keys(next).length === 3) onReady();
                }}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  revealed
                    ? 'border-[#0D7C66] bg-[#F2FBF8]'
                    : 'border-[#E6E4DC] bg-[#FAF9F5] hover:border-[#0284C7]'
                }`}
              >
                <p className="font-display text-sm font-bold text-[#0B1727]">{c.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {revealed ? c.detail : 'Tap to reveal'}
                </p>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          {tappedCount < 3
            ? `💡 Tap all three cards before moving on (${tappedCount}/3).`
            : '✓ All three jobs discovered!'}
        </p>
      </div>
    );
  }

  if (type === 'pie-slider') {
    const pct = ((pieShares / 1000) * 100).toFixed(1);
    const value = pieShares * 500;
    const dash = Math.round((pieShares / 1000) * 289);
    return (
      <div className="mt-5 space-y-4">
        <div className="rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <label htmlFor="pie-shares-slider" className="text-sm font-semibold text-[#0B1727]">
              Shares you buy
            </label>
            <span className="font-mono-num text-sm font-bold text-[#0B1727]">{pieShares}</span>
          </div>
          <input
            id="pie-shares-slider"
            type="range"
            min={10}
            max={500}
            step={10}
            value={pieShares}
            onChange={(e) => {
              setPieShares(Number(e.target.value));
              if (!pieMoved) {
                setPieMoved(true);
                onReady();
              }
            }}
            className="sq-slider mt-3 w-full"
          />

          <div className="mt-5 grid grid-cols-1 items-center gap-4 sm:grid-cols-3">
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
                <circle cx="60" cy="60" r="46" fill="none" stroke="#E2E8F0" strokeWidth="14" />
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke="#0D7C66"
                  strokeWidth="14"
                  strokeDasharray={`${dash} 289`}
                  transform="rotate(-90 60 60)"
                />
                <text x="60" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0B1727">
                  {pct}%
                </text>
              </svg>
              <span className="text-xs text-slate-500">Chai Points Ltd</span>
            </div>

            <div className="rounded-xl bg-[#E0F2FE] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">You own</p>
              <p className="mt-1 font-display text-2xl font-bold text-[#0B1727] font-mono-num">
                {pct}%
              </p>
            </div>

            <div className="rounded-xl bg-[#FEF3C7] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                Your stake&apos;s value
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-[#0B1727] font-mono-num">
                ₹{value.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-500">
          {pieMoved
            ? `✓ You own ${pieShares} of 1,000 shares. The other ${1000 - pieShares} belong to everyone else.`
            : '💡 Drag the slider to see how ownership % changes.'}
        </p>
      </div>
    );
  }

  if (type === 'price-move') {
    const paid = 1000;
    const worth = marketPrice * 10;
    const pnl = worth - paid;
    const pnlPct = ((pnl / paid) * 100).toFixed(1);
    return (
      <div className="mt-5 space-y-4">
        <div className="rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-5">
          <div className="flex items-center justify-between">
            <label htmlFor="market-price-slider" className="text-sm font-semibold text-[#0B1727]">
              Market price:
            </label>
            <span className="font-mono-num text-sm font-bold text-[#0B1727]">₹{marketPrice}</span>
          </div>
          <input
            id="market-price-slider"
            type="range"
            min={70}
            max={130}
            step={5}
            value={marketPrice}
            onChange={(e) => {
              setMarketPrice(Number(e.target.value));
              if (!priceMoved) {
                setPriceMoved(true);
                onReady();
              }
            }}
            className="sq-slider mt-3 w-full"
          />
          <div className="mt-3 flex gap-2">
            {[90, 100, 110].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setMarketPrice(preset);
                  setPriceMoved(true);
                  onReady();
                }}
                className={`rounded-full border px-3 py-1 text-xs font-semibold font-mono-num ${
                  marketPrice === preset
                    ? 'border-[#0D7C66] bg-[#0D7C66] text-white'
                    : 'border-[#E6E4DC] bg-white text-slate-700'
                }`}
              >
                ₹{preset}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-3.5 border border-[#E6E4DC]">
              <p className="text-[11px] font-bold uppercase text-slate-500">You paid</p>
              <p className="mt-1 font-display text-xl font-bold text-[#0B1727] font-mono-num">₹1,000</p>
              <p className="text-[11px] text-slate-500">10 shares × ₹100</p>
            </div>
            <div className="rounded-xl bg-[#E0F2FE] p-3.5">
              <p className="text-[11px] font-bold uppercase text-[#0284C7]">Now worth</p>
              <p className="mt-1 font-display text-xl font-bold text-[#0B1727] font-mono-num">
                ₹{worth.toLocaleString('en-IN')}
              </p>
              <p className="text-[11px] text-slate-600">10 shares × ₹{marketPrice}</p>
            </div>
            <div className={`rounded-xl p-3.5 ${pnl >= 0 ? 'bg-emerald-50' : 'bg-rose-50'}`}>
              <p className={`text-[11px] font-bold uppercase ${pnl >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                Profit / Loss
              </p>
              <p className={`mt-1 font-display text-xl font-bold font-mono-num ${pnl >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {pnl >= 0 ? '+' : '-'}₹{Math.abs(pnl)}
              </p>
              <p className="text-[11px] text-slate-600 font-mono-num">{pnl >= 0 ? '+' : ''}{pnlPct}%</p>
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-500">
          {priceMoved ? '✓ Price moves create unrealized gains or losses until you sell.' : '💡 Push the price to ₹110, then ₹90.'}
        </p>
      </div>
    );
  }

  if (type === 'order-match') {
    const pairs = [
      { id: 1, buyer: 'Buyer Bid: ₹250 (20 sh)', seller: 'Seller Ask: ₹250 (20 sh)', settled: '₹250' },
      { id: 2, buyer: 'Buyer Bid: ₹252 (50 sh)', seller: 'Seller Ask: ₹252 (50 sh)', settled: '₹252' },
    ];
    return (
      <div className="mt-5 space-y-3">
        {pairs.map((p) => {
          const matched = matchedOrders.includes(p.id);
          return (
            <div
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-4"
            >
              <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 font-mono-num">
                {p.buyer}
              </span>
              <button
                type="button"
                onClick={() => {
                  if (!matched) {
                    const next = [...matchedOrders, p.id];
                    setMatchedOrders(next);
                    if (next.length >= 2) onReady();
                  }
                }}
                className={`rounded-xl px-4 py-1.5 text-xs font-bold transition-colors ${
                  matched
                    ? 'bg-[#0D7C66] text-white'
                    : 'bg-[#0B1727] text-white hover:bg-slate-800'
                }`}
              >
                {matched ? `Matched @ ${p.settled} ✓` : 'Match Trade'}
              </button>
              <span className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 font-mono-num">
                {p.seller}
              </span>
            </div>
          );
        })}
        <p className="text-xs text-slate-500">
          {matchedOrders.length >= 2 ? '✓ Trades matched — market price discovered!' : '💡 Click Match Trade on both pairs to run the exchange.'}
        </p>
      </div>
    );
  }

  if (type === 'funding-toggle') {
    const profit = yearMode === 'boom' ? 3.5 : 0.8;
    const emi = fundingChoice === 'loan' ? 1.2 : 0;
    const netCash = Number((profit - emi).toFixed(1));
    return (
      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setFundingChoice('loan');
              setFundingToggled(true);
              onReady();
            }}
            className={`rounded-xl px-4 py-2 text-xs font-semibold ${
              fundingChoice === 'loan'
                ? 'bg-[#0B1727] text-white'
                : 'border border-[#E6E4DC] bg-white text-slate-700'
            }`}
          >
            Option A: ₹10 Cr Bank Loan
          </button>
          <button
            type="button"
            onClick={() => {
              setFundingChoice('equity');
              setFundingToggled(true);
              onReady();
            }}
            className={`rounded-xl px-4 py-2 text-xs font-semibold ${
              fundingChoice === 'equity'
                ? 'bg-[#0D7C66] text-white'
                : 'border border-[#E6E4DC] bg-white text-slate-700'
            }`}
          >
            Option B: Issue 20% Equity Shares
          </button>
          <button
            type="button"
            onClick={() => setYearMode((y) => (y === 'slow' ? 'boom' : 'slow'))}
            className="ml-auto rounded-xl border border-[#BAE6FD] bg-[#EFF6FF] px-3 py-2 text-xs font-semibold text-[#0284C7]"
          >
            Scenario: {yearMode === 'slow' ? 'Slow Year' : 'Boom Year'} (Switch)
          </button>
        </div>

        <div className="rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-5 grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500">Operating Profit</p>
            <p className="mt-1 font-display text-xl font-bold text-[#0B1727] font-mono-num">₹{profit} Cr</p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500">Mandatory Bank EMI</p>
            <p className="mt-1 font-display text-xl font-bold text-rose-600 font-mono-num">₹{emi} Cr</p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500">Cash Left</p>
            <p className={`mt-1 font-display text-xl font-bold font-mono-num ${netCash >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
              ₹{netCash} Cr
            </p>
          </div>
        </div>
        <p className="text-xs text-slate-500">
          {fundingToggled ? '✓ Notice how equity protects cash flow in a slow year.' : '💡 Toggle Option A vs Option B to compare cash impact.'}
        </p>
      </div>
    );
  }

  if (type === 'index-explorer') {
    return (
      <div className="mt-5 space-y-4">
        <div className="flex gap-2">
          {(['sensex', 'nifty'] as const).map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setIndexFlipped(true);
                onReady();
              }}
              className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                activeIndex === idx
                  ? 'bg-[#0D7C66] text-white'
                  : 'border border-[#E6E4DC] bg-white text-slate-700'
              }`}
            >
              {idx === 'sensex' ? 'BSE Sensex (30)' : 'NSE Nifty 50 (50)'}
            </button>
          ))}
        </div>
        <div className="rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-5">
          {activeIndex === 'sensex' ? (
            <div>
              <p className="font-display text-base font-bold text-[#0B1727]">BSE — Bombay Stock Exchange (Est. 1875)</p>
              <p className="mt-1 text-sm text-slate-600">
                Asia’s oldest exchange. Its benchmark <strong>Sensex</strong> tracks 30 huge, financially strong companies across India’s economy.
              </p>
            </div>
          ) : (
            <div>
              <p className="font-display text-base font-bold text-[#0B1727]">NSE — National Stock Exchange (Est. 1992)</p>
              <p className="mt-1 text-sm text-slate-600">
                India’s largest exchange by daily trading volume. Its flagship <strong>Nifty 50</strong> tracks 50 top companies across 13+ sectors.
              </p>
            </div>
          )}
        </div>
        <p className="text-xs text-slate-500">
          {indexFlipped ? '✓ Both indices act like India’s market thermometer.' : '💡 Switch tabs to compare BSE Sensex and NSE Nifty 50.'}
        </p>
      </div>
    );
  }

  if (type === 'sebi-cases') {
    const cases = [
      { id: 'c1', text: 'Company CFO secretly trades shares right before surprise earnings.', verdict: 'Flagged & Penalized (Insider Trading)' },
      { id: 'c2', text: 'Influencer promises guaranteed 30% monthly returns for cash.', verdict: 'Blocked & Banned (Unregistered Advisory Fraud)' },
      { id: 'c3', text: 'Listed firm publishes audited quarterly profit numbers on time.', verdict: 'Approved (Transparent Disclosure)' },
    ];
    const done = Object.keys(sebiChecked).length;
    return (
      <div className="mt-5 space-y-3">
        {cases.map((item) => {
          const open = Boolean(sebiChecked[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                const next = { ...sebiChecked, [item.id]: true };
                setSebiChecked(next);
                if (Object.keys(next).length === 3) onReady();
              }}
              className="w-full rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-4 text-left hover:border-[#0D7C66]"
            >
              <p className="text-sm font-semibold text-[#0B1727]">{item.text}</p>
              <p className={`mt-1.5 text-xs font-bold ${open ? 'text-[#0D7C66]' : 'text-[#0284C7]'}`}>
                {open ? `SEBI Ruling: ${item.verdict}` : 'Tap to inspect SEBI ruling →'}
              </p>
            </button>
          );
        })}
        <p className="text-xs text-slate-500">
          {done < 3 ? `💡 Inspect all 3 cases (${done}/3)` : '✓ All 3 SEBI rulings reviewed!'}
        </p>
      </div>
    );
  }

  if (type === 'market-sort') {
    const items = [
      { id: 'm1', label: 'A startup launches its IPO and receives ₹800 Cr from investors', correct: 'primary' },
      { id: 'm2', label: 'You buy 15 shares of HDFC Bank from another trader on BSE', correct: 'secondary' },
      { id: 'm3', label: 'You sell your Infosys shares for a profit on NSE', correct: 'secondary' },
    ];
    const allSorted = items.every((it) => sortedItems[it.id] === it.correct);
    return (
      <div className="mt-5 space-y-3">
        {items.map((it) => {
          const picked = sortedItems[it.id];
          const isRight = picked === it.correct;
          return (
            <div key={it.id} className="rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-4">
              <p className="text-sm font-medium text-[#0B1727]">{it.label}</p>
              <div className="mt-2.5 flex gap-2">
                {(['primary', 'secondary'] as const).map((bucket) => (
                  <button
                    key={bucket}
                    type="button"
                    onClick={() => {
                      const next = { ...sortedItems, [it.id]: bucket };
                      setSortedItems(next);
                      if (items.every((x) => next[x.id] === x.correct)) onReady();
                    }}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold capitalize ${
                      picked === bucket
                        ? isRight
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-600 text-white'
                        : 'border border-[#E6E4DC] bg-white text-slate-700'
                    }`}
                  >
                    {bucket} Market
                  </button>
                ))}
              </div>
            </div>
          );
        })}
        <p className="text-xs text-slate-500">
          {allSorted ? '✓ All transactions sorted correctly!' : '💡 Sort all 3 transactions accurately to continue.'}
        </p>
      </div>
    );
  }

  if (type === 'ipo-bidding') {
    const cutoff = 500;
    const allotted = bidPrice >= cutoff;
    const gainPct = (((listingPrice - cutoff) / cutoff) * 100).toFixed(1);
    return (
      <div className="mt-5 space-y-4 rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-5">
        <div>
          <div className="flex justify-between text-xs font-semibold text-[#0B1727]">
            <label htmlFor="ipo-bid-slider">Your IPO Bid Price (Band: ₹480–₹500)</label>
            <span className="font-mono-num">₹{bidPrice}</span>
          </div>
          <input
            id="ipo-bid-slider"
            type="range"
            min={480}
            max={500}
            step={5}
            value={bidPrice}
            onChange={(e) => {
              setBidPrice(Number(e.target.value));
              setIpoInteracted(true);
              onReady();
            }}
            className="sq-slider mt-2 w-full"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold text-[#0B1727]">
            <label htmlFor="ipo-listing-slider">Simulated Listing Day Price</label>
            <span className="font-mono-num">₹{listingPrice}</span>
          </div>
          <input
            id="ipo-listing-slider"
            type="range"
            min={440}
            max={620}
            step={10}
            value={listingPrice}
            onChange={(e) => {
              setListingPrice(Number(e.target.value));
              setIpoInteracted(true);
              onReady();
            }}
            className="sq-slider mt-2 w-full"
          />
        </div>
        <div className={`rounded-xl p-4 text-xs font-semibold ${allotted ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-900'}`}>
          {allotted
            ? `Eligible for allotment at ₹${cutoff} cut-off! Day-1 listing move: ${Number(gainPct) >= 0 ? '+' : ''}${gainPct}%`
            : `Bid ₹${bidPrice} is below the ₹${cutoff} cut-off in an oversubscribed IPO — 0 shares allotted.`}
        </div>
        {!ipoInteracted && <p className="text-xs text-slate-500">💡 Adjust the IPO bid slider to test allotment.</p>}
      </div>
    );
  }

  if (type === 'horizon-compare') {
    const profiles = {
      intraday: { label: 'Intraday Trader', hold: 'Minutes to hours', focus: '5-min charts & order flow', risk: 'High speed, strict stop-loss' },
      swing: { label: 'Swing Trader', hold: 'Days to weeks', focus: 'Trends, breakouts & momentum', risk: 'Medium frequency' },
      investor: { label: 'Long-Term Investor', hold: '5 to 20+ years', focus: 'Earnings growth, moat & valuation', risk: 'Compounding patience' },
    };
    const p = profiles[horizonProfile];
    const visitedCount = Object.keys(horizonsVisited).length;
    return (
      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {(['intraday', 'swing', 'investor'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setHorizonProfile(k);
                const next = { ...horizonsVisited, [k]: true };
                setHorizonsVisited(next);
                if (Object.keys(next).length >= 2) onReady();
              }}
              className={`rounded-xl px-4 py-2 text-xs font-semibold ${
                horizonProfile === k
                  ? 'bg-[#0D7C66] text-white'
                  : 'border border-[#E6E4DC] bg-white text-slate-700'
              }`}
            >
              {profiles[k].label}
            </button>
          ))}
        </div>
        <div className="rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500">Holding Period</p>
            <p className="mt-1 text-sm font-bold text-[#0B1727]">{p.hold}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500">Primary Tool</p>
            <p className="mt-1 text-sm font-bold text-[#0B1727]">{p.focus}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500">Mindset</p>
            <p className="mt-1 text-sm font-bold text-[#0B1727]">{p.risk}</p>
          </div>
        </div>
        <p className="text-xs text-slate-500">
          {visitedCount >= 2 ? '✓ Horizons compared!' : '💡 Click at least 2 profiles to compare styles.'}
        </p>
      </div>
    );
  }

  // sentiment-sim
  const score = earningsGrowth - fearLevel * 0.5;
  const season = score > 4 ? 'Bull Market (+20% trend)' : score < -5 ? 'Bear Market (-20% trend)' : 'Sideways Consolidation';
  return (
    <div className="mt-5 space-y-4 rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-5">
      <div>
        <div className="flex justify-between text-xs font-semibold">
          <label htmlFor="sim-earnings">Corporate Earnings Growth</label>
          <span className="font-mono-num">+{earningsGrowth}%</span>
        </div>
        <input
          id="sim-earnings"
          type="range"
          min={-15}
          max={30}
          value={earningsGrowth}
          onChange={(e) => {
            setEarningsGrowth(Number(e.target.value));
            setSentimentMoved(true);
            onReady();
          }}
          className="sq-slider mt-2 w-full"
        />
      </div>
      <div>
        <div className="flex justify-between text-xs font-semibold">
          <label htmlFor="sim-fear">Macro &amp; Rate Fear</label>
          <span className="font-mono-num">{fearLevel}%</span>
        </div>
        <input
          id="sim-fear"
          type="range"
          min={0}
          max={80}
          value={fearLevel}
          onChange={(e) => {
            setFearLevel(Number(e.target.value));
            setSentimentMoved(true);
            onReady();
          }}
          className="sq-slider mt-2 w-full"
        />
      </div>
      <div className={`rounded-xl p-4 text-sm font-bold ${score > 4 ? 'bg-emerald-50 text-emerald-800' : score < -5 ? 'bg-rose-50 text-rose-800' : 'bg-slate-100 text-slate-800'}`}>
        Current Season: {season}
      </div>
      {!sentimentMoved && <p className="text-xs text-slate-500">💡 Slide earnings or fear to watch the market season shift.</p>}
    </div>
  );
}

export function LessonPlayer({
  lesson,
  alreadyCompleted,
  hasNextLesson,
  onCompleteLesson,
  onNextLesson,
  onBackToWorld,
}: LessonPlayerProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [interactionReady, setInteractionReady] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(false);
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [collected, setCollected] = useState(false);

  const step = lesson.steps[stepIndex];
  const totalSteps = lesson.steps.length;
  const quizScore = hadWrongAttempt ? 0 : 100;

  const canContinue =
    step.kind === 'intro' ||
    (step.kind === 'interactive' && interactionReady) ||
    (step.kind === 'quiz' && quizCorrect);

  function goNextStep() {
    if (stepIndex < totalSteps - 1) {
      setStepIndex((i) => i + 1);
      setInteractionReady(false);
      setSelectedOption(null);
      setQuizCorrect(false);
    }
  }

  function handleOptionClick(optId: string) {
    if (!step.quiz || quizCorrect) return;
    setSelectedOption(optId);
    if (optId === step.quiz.correctOptionId) {
      setQuizCorrect(true);
    } else {
      setHadWrongAttempt(true);
    }
  }

  function handleCollect() {
    if (!collected) {
      setCollected(true);
      onCompleteLesson(lesson, quizScore);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
        <span className="text-[#0284C7]">
          Stock Market Foundations · Lesson {lesson.order} of {WORLD1_LESSONS.length}
        </span>
        <span className="text-slate-500 font-mono-num">
          {stepIndex + 1}/{totalSteps} steps
        </span>
      </div>

      <div className="mt-2.5 flex gap-1.5" aria-hidden="true">
        {lesson.steps.map((s, idx) => (
          <div
            key={s.id}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              idx <= stepIndex ? 'bg-[#0D7C66]' : 'bg-[#E2DFD5]'
            }`}
          />
        ))}
      </div>

      <div className="sq-card mt-6 rounded-3xl p-6 sm:p-8">
        {step.kind === 'takeaway' ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#0D7C66]">
              {collected ? <Trophy className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-[#0B1727]">
              {step.title}
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
              {step.takeawayText}
            </p>

            {!collected ? (
              <button
                type="button"
                onClick={handleCollect}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0D7C66] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-transform hover:bg-[#096452] active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" />
                <span>{alreadyCompleted ? 'Finish revision' : `Collect +${lesson.xpReward} XP`}</span>
              </button>
            ) : (
              <div className="mt-6 space-y-4">
                <p className="text-sm font-bold text-[#0D7C66] font-mono-num">
                  {alreadyCompleted ? 'Revision complete!' : `+${lesson.xpReward} XP`} · quiz score {quizScore}%
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {hasNextLesson && (
                    <button
                      type="button"
                      onClick={onNextLesson}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1727] px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                    >
                      <span>Next lesson</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onBackToWorld}
                    className="rounded-full border border-[#E6E4DC] bg-white px-6 py-3 text-sm font-semibold text-[#0B1727] hover:bg-slate-50"
                  >
                    Back to world
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            <h1 className="font-display text-2xl font-extrabold text-[#0B1727]">
              {step.kind === 'quiz' && step.quiz ? step.quiz.prompt : step.title}
            </h1>
            {step.kind !== 'quiz' && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {step.subtitle}
              </p>
            )}

            {step.kind === 'intro' && <IntroVisual type={step.visualType} />}

            {step.kind === 'interactive' && step.interactionType && (
              <InteractiveStepWidget
                key={step.id}
                type={step.interactionType}
                onReady={() => setInteractionReady(true)}
              />
            )}

            {step.kind === 'quiz' && step.quiz && (
              <div className="mt-5 space-y-2.5">
                {step.quiz.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = selectedOption === opt.id;
                  const isCorrectOpt = opt.id === step.quiz!.correctOptionId;
                  const showCorrect = quizCorrect && isCorrectOpt;
                  const showWrong = isSelected && !isCorrectOpt;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={quizCorrect}
                      onClick={() => handleOptionClick(opt.id)}
                      className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                        showCorrect
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                          : showWrong
                            ? 'border-rose-300 bg-rose-50 text-rose-900'
                            : 'border-[#E6E4DC] bg-white text-[#0B1727] hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                          showCorrect
                            ? 'border-emerald-500 bg-emerald-500 text-white'
                            : showWrong
                              ? 'border-rose-400 bg-rose-400 text-white'
                              : 'border-[#E6E4DC] bg-[#FAF9F5] text-slate-600'
                        }`}
                      >
                        {letter}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}

                {selectedOption && !quizCorrect && (
                  <div className="mt-3 space-y-2">
                    <div className="flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-900">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      <span>{step.quiz.wrongHint}</span>
                    </div>
                    <p className="text-xs text-slate-500">
                      💡 Try another answer — you&apos;ll get there.
                    </p>
                  </div>
                )}

                {quizCorrect && (
                  <div className="mt-3 flex items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-950">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{step.quiz.correctExplanation}</span>
                  </div>
                )}
              </div>
            )}

            <div className="mt-7 flex items-center justify-between border-t border-[#ECEAE2] pt-5">
              <button
                type="button"
                onClick={() => (stepIndex === 0 ? onBackToWorld() : setStepIndex((i) => i - 1))}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B1727]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                disabled={!canContinue}
                onClick={goNextStep}
                className={`inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                  canContinue
                    ? 'bg-[#0B1727] text-white hover:bg-slate-800'
                    : 'cursor-not-allowed bg-[#D1D5DB] text-slate-500'
                }`}
              >
                <span>Continue</span>
                {canContinue ? <Check className="h-4 w-4" /> : <Lock className="h-3.5 w-3.5" />}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

interface WorldReviewPlayerProps {
  onCompleteReview: (result: WorldReviewResult) => void;
  onOpenLesson: (lessonId: string) => void;
  onBackToWorld: () => void;
}

export function WorldReviewPlayer({
  onCompleteReview,
  onOpenLesson,
  onBackToWorld,
}: WorldReviewPlayerProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const questions: QuizQuestion[] = WORLD1_REVIEW_QUESTIONS;
  const allAnswered = questions.every((q) => Boolean(answers[q.id]));

  const correctCount = questions.filter((q) => answers[q.id] === q.correctOptionId).length;
  const scorePercent = computeQuizScorePercent(questions.length, correctCount);
  const passed = scorePercent >= 60;

  const wrongQuestions = questions.filter((q) => answers[q.id] !== q.correctOptionId);

  function handleSubmit() {
    if (!allAnswered) return;
    setSubmitted(true);
    onCompleteReview({
      worldId: 1,
      scorePercent,
      passed,
      weakTopics: wrongQuestions.map((q) => q.topicTag),
      recommendedLessonIds: Array.from(
        new Set(wrongQuestions.map((q) => q.recommendedLessonId).filter(Boolean) as string[])
      ),
      completedAt: new Date().toISOString().slice(0, 10),
    });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <button
        type="button"
        onClick={onBackToWorld}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B1727]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to World 1</span>
      </button>

      <div className="sq-card mt-4 rounded-3xl p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
          Level Review · The Gate to World 2
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-[#0B1727] sm:text-3xl">
          World 1 Knowledge Assessment
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          5 practical questions covering concepts, calculation, chart phases, and real-world market decisions. Score 60%+ to unlock World 2.
        </p>

        {submitted && (
          <div
            className={`mt-6 rounded-2xl border p-5 ${
              passed ? 'border-emerald-300 bg-emerald-50' : 'border-amber-300 bg-amber-50'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Mastery Score
                </p>
                <p className="font-display text-3xl font-extrabold text-[#0B1727] font-mono-num">
                  {scorePercent}% ({correctCount}/{questions.length})
                </p>
              </div>
              <span
                className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                  passed ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
                }`}
              >
                {passed ? 'Passed — World 2 Unlocked!' : 'Needs Revision (<60%)'}
              </span>
            </div>

            {wrongQuestions.length > 0 && (
              <div className="mt-4 border-t border-black/10 pt-3">
                <p className="text-xs font-bold text-[#0B1727]">Recommended lessons to review:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {wrongQuestions.map((wq) => (
                    <button
                      key={wq.id}
                      type="button"
                      onClick={() => wq.recommendedLessonId && onOpenLesson(wq.recommendedLessonId)}
                      className="rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-[#0284C7] border border-[#BAE6FD] hover:underline"
                    >
                      Revise: {wq.topicTag} →
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 space-y-6">
          {questions.map((q, qIdx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctOptionId;
            return (
              <div key={q.id} className="rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                  Question {qIdx + 1} · {q.topicTag}
                </p>
                <p className="mt-1.5 font-display text-base font-bold text-[#0B1727]">
                  {q.prompt}
                </p>
                <div className="mt-3.5 space-y-2">
                  {q.options.map((opt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isSelected = chosen === opt.id;
                    const showRight = submitted && opt.id === q.correctOptionId;
                    const showWrong = submitted && isSelected && opt.id !== q.correctOptionId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
                          showRight
                            ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-950'
                            : showWrong
                              ? 'border-rose-300 bg-rose-50 text-rose-900'
                              : isSelected
                                ? 'border-[#0D7C66] bg-[#F2FBF8] font-semibold text-[#0B1727]'
                                : 'border-[#E6E4DC] bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#E6E4DC] bg-[#FAF9F5] text-xs font-bold">
                          {letter}
                        </span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p className={`mt-3 text-xs font-medium ${isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                    {isCorrect ? q.correctExplanation : `${q.wrongHint} Correct answer: ${q.correctExplanation}`}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToWorld}
            className="rounded-full border border-[#E6E4DC] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1727]"
          >
            Back to World 1
          </button>

          {!submitted ? (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmit}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold ${
                allAnswered
                  ? 'bg-[#0D7C66] text-white hover:bg-[#096452]'
                  : 'cursor-not-allowed bg-slate-200 text-slate-500'
              }`}
            >
              Submit Assessment
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="rounded-full bg-[#0B1727] px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Retake Assessment
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
