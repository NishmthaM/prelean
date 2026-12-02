import { useState } from 'react';
import {
  Activity,
  BarChart2,
  CandlestickChart,
  RotateCcw,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import { analyzeCandle, computePeAnalysis, computeRiskReward } from '../logic/progression';

type LabTabId = 'candlestick' | 'pe' | 'risk' | 'rsi' | 'orderbook';

const LAB_TABS: { id: LabTabId; label: string; icon: typeof CandlestickChart }[] = [
  { id: 'candlestick', label: 'Candlestick Forge', icon: CandlestickChart },
  { id: 'pe', label: 'P/E Seesaw', icon: Scale },
  { id: 'risk', label: 'Risk : Reward Matrix', icon: ShieldAlert },
  { id: 'rsi', label: 'RSI Momentum Gauge', icon: Activity },
  { id: 'orderbook', label: 'Order Book Depth', icon: BarChart2 },
];

interface OrderLevel {
  price: number;
  qty: number;
}

const INITIAL_BIDS: OrderLevel[] = [
  { price: 99.95, qty: 400 },
  { price: 99.9, qty: 800 },
  { price: 99.85, qty: 1100 },
  { price: 99.8, qty: 1150 },
  { price: 99.75, qty: 1400 },
];

const INITIAL_ASKS: OrderLevel[] = [
  { price: 100.05, qty: 450 },
  { price: 100.1, qty: 750 },
  { price: 100.15, qty: 1150 },
  { price: 100.2, qty: 1250 },
  { price: 100.25, qty: 1400 },
];

export function VisualLab() {
  const [activeLab, setActiveLab] = useState<LabTabId>('candlestick');

  // 1. Candlestick Forge state
  const [open, setOpen] = useState(100);
  const [close, setClose] = useState(110);
  const [high, setHigh] = useState(134);
  const [low, setLow] = useState(56);

  const clampedHigh = Math.max(high, open, close);
  const clampedLow = Math.min(low, open, close);
  const candleInfo = analyzeCandle(open, clampedHigh, clampedLow, close);

  // Dynamic padded domain so the candle fills the stage cleanly
  const minDomain = Math.min(45, clampedLow - 12);
  const maxDomain = Math.max(minDomain + 40, clampedHigh + 12);
  const toY = (val: number) => 185 - ((val - minDomain) / (maxDomain - minDomain)) * 160;
  const yHigh = toY(clampedHigh);
  const yLow = toY(clampedLow);
  const yTopBody = toY(Math.max(open, close));
  const yBottomBody = toY(Math.min(open, close));
  const bodyHeight = Math.max(6, yBottomBody - yTopBody);
  const rawOpenY = toY(open);
  const rawCloseY = toY(close);
  const closeLabelY =
    Math.abs(rawCloseY - rawOpenY) < 14
      ? rawCloseY <= rawOpenY
        ? rawCloseY - 5
        : rawCloseY + 5
      : rawCloseY;
  const openLabelY =
    Math.abs(rawCloseY - rawOpenY) < 14
      ? rawOpenY > rawCloseY
        ? rawOpenY + 5
        : rawOpenY - 5
      : rawOpenY;
  const candleColor =
    candleInfo.kind === 'bullish'
      ? '#10B981'
      : candleInfo.kind === 'bearish'
        ? '#F43F5E'
        : '#64748B';

  // 2. P/E Seesaw state
  const [sharePrice, setSharePrice] = useState(500);
  const [eps, setEps] = useState(25);
  const peInfo = computePeAnalysis(sharePrice, eps);
  const tiltDeg = Math.max(-14, Math.min(14, (peInfo.pe - 20) * 0.45));

  // 3. Risk : Reward state
  const [entryPrice, setEntryPrice] = useState(100);
  const [stopLoss, setStopLoss] = useState(95);
  const [targetPrice, setTargetPrice] = useState(112);
  const rr = computeRiskReward(entryPrice, stopLoss, targetPrice, 100000, 0.01);
  const rewardPctHeight = rr.valid
    ? Math.max(18, Math.min(82, (rr.rewardPerShare / (rr.rewardPerShare + rr.riskPerShare)) * 100))
    : 50;

  // 4. RSI Gauge state
  const [rsiValue, setRsiValue] = useState(55);
  const rsiZone =
    rsiValue < 30
      ? {
          title: 'Oversold',
          color: '#0284C7',
          bg: 'bg-[#EFF6FF] border-[#BAE6FD]',
          desc: 'Momentum is washed out. Sellers are exhausted — bounces often start from here.',
        }
      : rsiValue > 70
        ? {
            title: 'Overbought',
            color: '#E11D48',
            bg: 'bg-rose-50 border-rose-200',
            desc: 'Momentum is hot. Price has run far, fast — late buyers often get burned on pullbacks.',
          }
        : {
            title: 'Neutral zone',
            color: '#0D7C66',
            bg: 'bg-[#F0FDFA] border-[#99F6E4]',
            desc: 'Momentum is balanced. RSI between 30 and 70 is the market’s comfort zone.',
          };
  const needleAngle = -90 + (rsiValue / 100) * 180;

  // 5. Order Book Depth state
  const [bids, setBids] = useState<OrderLevel[]>(INITIAL_BIDS);
  const [asks, setAsks] = useState<OrderLevel[]>(INITIAL_ASKS);
  const [lastTraded, setLastTraded] = useState(100.0);
  const [bookMessage, setBookMessage] = useState(
    'The book is balanced. Place an order to see how prices actually move.'
  );

  function executeBigBuy() {
    let remaining = 1000;
    let lastFill = lastTraded;
    const nextAsks = asks.map((lvl) => {
      if (remaining <= 0 || lvl.qty === 0) return lvl;
      const take = Math.min(remaining, lvl.qty);
      remaining -= take;
      lastFill = lvl.price;
      return { ...lvl, qty: lvl.qty - take };
    });
    if (lastFill !== lastTraded) {
      setAsks(nextAsks);
      setLastTraded(lastFill);
      setBookMessage(
        `Your big buy order ate through the cheapest asks — so the price rose to ₹${lastFill.toFixed(2)}. That's price discovery in action.`
      );
    } else {
      setBookMessage('Top asks are empty — reset the book to reload liquidity!');
    }
  }

  function executeBigSell() {
    let remaining = 1000;
    let lastFill = lastTraded;
    const nextBids = bids.map((lvl) => {
      if (remaining <= 0 || lvl.qty === 0) return lvl;
      const take = Math.min(remaining, lvl.qty);
      remaining -= take;
      lastFill = lvl.price;
      return { ...lvl, qty: lvl.qty - take };
    });
    if (lastFill !== lastTraded) {
      setBids(nextBids);
      setLastTraded(lastFill);
      setBookMessage(
        `Your big sell order absorbed the highest bids — pushing the price down to ₹${lastFill.toFixed(2)}.`
      );
    } else {
      setBookMessage('Top bids are empty — reset the book to reload liquidity!');
    }
  }

  function resetBook() {
    setBids(INITIAL_BIDS);
    setAsks(INITIAL_ASKS);
    setLastTraded(100.0);
    setBookMessage('The book is balanced. Place an order to see how prices actually move.');
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
          Visual Learning Laboratory
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1727] sm:text-4xl">
          Touch the market. Watch it respond.
        </h1>
        <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-base">
          Every dial here is a live simulation — change an input and the visuals update instantly. No real money, no real prices, pure intuition-building.
        </p>
      </div>

      {/* Lab Segmented Tabs */}
      <div
        role="tablist"
        aria-label="Laboratory tools"
        className="mt-7 flex flex-wrap items-center justify-center gap-2"
      >
        {LAB_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeLab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveLab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:text-sm ${
                isActive
                  ? 'border-[#0D7C66] bg-[#F0FDFA] text-[#0D7C66] shadow-xs'
                  : 'border-[#E6E4DC] bg-white text-slate-600 hover:border-slate-300 hover:text-[#0B1727]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Lab Surface */}
      <div className="sq-card mt-6 rounded-3xl p-6 sm:p-8">
        {activeLab === 'candlestick' && (
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1727]">Candlestick Forge</h2>
            <p className="mt-1 text-sm text-slate-600">
              Drag Open, High, Low, Close — watch a candle form and get named in real time.
            </p>

            <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="flex justify-center md:col-span-5">
                <svg viewBox="0 0 260 210" className="h-56 w-full max-w-[260px]" aria-label="Live Candlestick Diagram">
                  <line x1="130" y1={yHigh} x2="130" y2={yLow} stroke={candleColor} strokeWidth="3" strokeLinecap="round" />
                  <rect
                    x="104"
                    y={yTopBody}
                    width="52"
                    height={bodyHeight}
                    rx="6"
                    fill={candleColor}
                  />
                  {/* Labels */}
                  <text x="86" y={yHigh + 4} textAnchor="end" fontSize="11" fill="#64748B">
                    High —
                  </text>
                  <text x="86" y={yLow + 4} textAnchor="end" fontSize="11" fill="#64748B">
                    Low —
                  </text>
                  <text x="166" y={closeLabelY + 4} textAnchor="start" fontSize="11" fontWeight="600" fill="#0B1727">
                    — Close
                  </text>
                  <text x="166" y={openLabelY + 4} textAnchor="start" fontSize="11" fontWeight="600" fill="#0B1727">
                    — Open
                  </text>
                </svg>
              </div>

              <div className="space-y-4 md:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <label htmlFor="lab-open">Open</label>
                      <span className="font-mono-num">₹{open}</span>
                    </div>
                    <input
                      id="lab-open"
                      type="range"
                      min={60}
                      max={145}
                      value={open}
                      onChange={(e) => setOpen(Number(e.target.value))}
                      className="sq-slider mt-1.5 w-full"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <label htmlFor="lab-close">Close</label>
                      <span className="font-mono-num">₹{close}</span>
                    </div>
                    <input
                      id="lab-close"
                      type="range"
                      min={60}
                      max={145}
                      value={close}
                      onChange={(e) => setClose(Number(e.target.value))}
                      className="sq-slider mt-1.5 w-full"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <label htmlFor="lab-high">High</label>
                      <span className="font-mono-num">₹{clampedHigh}</span>
                    </div>
                    <input
                      id="lab-high"
                      type="range"
                      min={Math.max(open, close)}
                      max={155}
                      value={clampedHigh}
                      onChange={(e) => setHigh(Number(e.target.value))}
                      className="sq-slider mt-1.5 w-full"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <label htmlFor="lab-low">Low</label>
                      <span className="font-mono-num">₹{clampedLow}</span>
                    </div>
                    <input
                      id="lab-low"
                      type="range"
                      min={45}
                      max={Math.min(open, close)}
                      value={clampedLow}
                      onChange={(e) => setLow(Number(e.target.value))}
                      className="sq-slider mt-1.5 w-full"
                    />
                  </div>
                </div>

                <div
                  className={`rounded-2xl border p-4 ${
                    candleInfo.kind === 'bullish'
                      ? 'border-emerald-200 bg-emerald-50'
                      : candleInfo.kind === 'bearish'
                        ? 'border-rose-200 bg-rose-50'
                        : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <p className="font-display text-sm font-bold text-[#0B1727]">
                    {candleInfo.patternName}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{candleInfo.summary}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeLab === 'pe' && (
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1727]">P/E Seesaw</h2>
            <p className="mt-1 text-sm text-slate-600">
              Move price and earnings — feel the valuation tilt from value to growth.
            </p>

            <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="space-y-5 md:col-span-6">
                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <label htmlFor="lab-pe-price">Share price</label>
                    <span className="font-mono-num">₹{sharePrice}</span>
                  </div>
                  <input
                    id="lab-pe-price"
                    type="range"
                    min={100}
                    max={1000}
                    step={10}
                    value={sharePrice}
                    onChange={(e) => setSharePrice(Number(e.target.value))}
                    className="sq-slider mt-2 w-full"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <label htmlFor="lab-pe-eps">Earnings per share (EPS)</label>
                    <span className="font-mono-num">₹{eps}</span>
                  </div>
                  <input
                    id="lab-pe-eps"
                    type="range"
                    min={5}
                    max={80}
                    step={1}
                    value={eps}
                    onChange={(e) => setEps(Number(e.target.value))}
                    className="sq-slider mt-2 w-full"
                  />
                </div>

                <div className="rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    P/E Ratio = Price ÷ EPS
                  </p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#0B1727] font-mono-num">
                    {peInfo.pe}×
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Investors pay {peInfo.pe}× one year&apos;s earnings. Sector average: 20×.
                  </p>
                </div>

                <div
                  className={`rounded-xl border px-4 py-3 text-xs font-semibold ${
                    peInfo.tone === 'cheap'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : peInfo.tone === 'fair'
                        ? 'border-sky-200 bg-sky-50 text-sky-900'
                        : 'border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  {peInfo.label}
                </div>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-8 md:col-span-6">
                <p className="font-display text-3xl font-extrabold text-[#0B1727] font-mono-num">
                  {peInfo.pe}×
                </p>
                <p className="text-xs text-slate-500">balance tilts with value</p>

                <svg viewBox="0 0 240 120" className="mt-4 h-32 w-full max-w-[240px]" aria-hidden="true">
                  <g transform={`rotate(${tiltDeg} 120 75)`}>
                    <rect x="24" y="72" width="192" height="6" rx="3" fill="#0B1727" />
                    <rect x="28" y="46" width="54" height="24" rx="6" fill="#F43F5E" />
                    <text x="55" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
                      ₹ Price
                    </text>
                    <rect x="158" y="46" width="54" height="24" rx="6" fill="#0D7C66" />
                    <text x="185" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
                      EPS
                    </text>
                  </g>
                  <polygon points="120,78 106,105 134,105" fill="#94A3B8" />
                </svg>
              </div>
            </div>
          </div>
        )}

        {activeLab === 'risk' && (
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1727]">Risk : Reward Matrix</h2>
            <p className="mt-1 text-sm text-slate-600">
              Set entry, stop and target — see the zones, the ratio and your position size.
            </p>

            <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="flex flex-col justify-center rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-6 md:col-span-5">
                <div className="mx-auto flex h-56 w-full max-w-[240px] flex-col overflow-hidden rounded-xl border border-[#E6E4DC]">
                  <div
                    className="flex flex-col items-center justify-center bg-emerald-100/80 border-b-2 border-dashed border-emerald-600 transition-all"
                    style={{ height: `${rewardPctHeight}%` }}
                  >
                    <span className="text-[11px] font-bold text-emerald-800">
                      Target ₹{targetPrice} (+₹{rr.rewardPerShare})
                    </span>
                    <span className="text-xs font-semibold text-emerald-700">reward zone</span>
                  </div>
                  <div className="bg-white py-1 text-center text-[11px] font-bold text-[#0B1727] border-b border-slate-200">
                    Entry ₹{entryPrice}
                  </div>
                  <div
                    className="flex flex-col items-center justify-center bg-rose-100/80 border-t-2 border-dashed border-rose-500 transition-all"
                    style={{ height: `${100 - rewardPctHeight}%` }}
                  >
                    <span className="text-xs font-semibold text-rose-700">risk zone</span>
                    <span className="text-[11px] font-bold text-rose-800">
                      Stop ₹{stopLoss} (-₹{rr.riskPerShare})
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 md:col-span-7">
                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <label htmlFor="lab-rr-entry">Entry price</label>
                    <span className="font-mono-num">₹{entryPrice}</span>
                  </div>
                  <input
                    id="lab-rr-entry"
                    type="range"
                    min={80}
                    max={125}
                    value={entryPrice}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setEntryPrice(val);
                      if (stopLoss >= val) setStopLoss(val - 2);
                      if (targetPrice <= val) setTargetPrice(val + 5);
                    }}
                    className="sq-slider mt-1.5 w-full"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <label htmlFor="lab-rr-stop">Stop-loss</label>
                    <span className="font-mono-num">₹{stopLoss}</span>
                  </div>
                  <input
                    id="lab-rr-stop"
                    type="range"
                    min={65}
                    max={entryPrice - 1}
                    value={stopLoss}
                    onChange={(e) => setStopLoss(Number(e.target.value))}
                    className="sq-slider mt-1.5 w-full"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <label htmlFor="lab-rr-target">Target price</label>
                    <span className="font-mono-num">₹{targetPrice}</span>
                  </div>
                  <input
                    id="lab-rr-target"
                    type="range"
                    min={entryPrice + 1}
                    max={150}
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(Number(e.target.value))}
                    className="sq-slider mt-1.5 w-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-2xl bg-[#ECFDF5] p-4">
                    <p className="text-[11px] font-bold uppercase text-[#0D7C66]">Risk : Reward</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-[#0B1727] font-mono-num">
                      1 : {rr.ratio}
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Risk ₹{rr.riskPerShare}/share to make ₹{rr.rewardPerShare}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#EFF6FF] p-4">
                    <p className="text-[11px] font-bold uppercase text-[#0284C7]">
                      Position Size (1% Risk)
                    </p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-[#0B1727] font-mono-num">
                      {rr.positionShares} shares
                    </p>
                    <p className="text-[11px] text-slate-600">Max loss ₹1,000 on ₹1,00,000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeLab === 'rsi' && (
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1727]">RSI Momentum Gauge</h2>
            <p className="mt-1 text-sm text-slate-600">
              Sweep the needle from oversold to overbought and watch the mood flip.
            </p>

            <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="flex flex-col items-center justify-center md:col-span-5">
                <svg viewBox="0 0 220 140" className="h-44 w-full max-w-[240px]" aria-label={`RSI Gauge at ${rsiValue}`}>
                  <path
                    d="M 25 110 A 85 85 0 0 1 195 110"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 25 110 A 85 85 0 0 1 65 40"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 155 40 A 85 85 0 0 1 195 110"
                    fill="none"
                    stroke="#FB7185"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <g transform={`rotate(${needleAngle} 110 110)`}>
                    <line x1="110" y1="110" x2="110" y2="38" stroke="#0B1727" strokeWidth="3.5" strokeLinecap="round" />
                  </g>
                  <circle cx="110" cy="110" r="6" fill="#0B1727" />
                  <text x="110" y="96" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0B1727">
                    {rsiValue}
                  </text>
                  <text x="20" y="130" fontSize="11" fill="#64748B">0</text>
                  <text x="192" y="130" fontSize="11" fill="#64748B">100</text>
                </svg>
              </div>

              <div className="space-y-4 md:col-span-7">
                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <label htmlFor="lab-rsi-slider">RSI value</label>
                    <span className="font-mono-num">{rsiValue}</span>
                  </div>
                  <input
                    id="lab-rsi-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={rsiValue}
                    onChange={(e) => setRsiValue(Number(e.target.value))}
                    className="sq-slider mt-2 w-full"
                  />
                </div>

                <div className={`rounded-2xl border p-4 ${rsiZone.bg}`}>
                  <p className="font-display text-sm font-bold text-[#0B1727]">{rsiZone.title}</p>
                  <p className="mt-1 text-xs text-slate-700">{rsiZone.desc}</p>
                </div>

                <p className="text-xs text-slate-500">
                  RSI compares the size of recent gains to recent losses over 14 sessions. It&apos;s a momentum meter, not a buy/sell button — in strong trends it can stay extreme for weeks.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeLab === 'orderbook' && (
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1727]">Order Book Depth</h2>
            <p className="mt-1 text-sm text-slate-600">
              Fire mock buy and sell orders into the book and move the price yourself.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="space-y-1.5 md:col-span-6">
                {[...bids].reverse().map((bid) => (
                  <div
                    key={bid.price}
                    className="relative flex items-center justify-between overflow-hidden rounded-lg bg-[#FAF9F5] px-3 py-1.5 text-xs font-mono-num"
                  >
                    <div
                      className="absolute inset-y-0 right-0 bg-emerald-100/80 transition-all"
                      style={{ width: `${Math.min(100, (bid.qty / 1400) * 100)}%` }}
                    />
                    <span className="relative z-10 font-semibold text-emerald-700">
                      ₹{bid.price.toFixed(2)}
                    </span>
                    <span className="relative z-10 text-slate-700">{bid.qty.toLocaleString('en-IN')}</span>
                  </div>
                ))}

                <div className="rounded-xl bg-[#0B1727] py-2 text-center font-display text-base font-bold text-white font-mono-num">
                  ₹{lastTraded.toFixed(2)}
                </div>

                {asks.map((ask) => (
                  <div
                    key={ask.price}
                    className="relative flex items-center justify-between overflow-hidden rounded-lg bg-[#FAF9F5] px-3 py-1.5 text-xs font-mono-num"
                  >
                    <div
                      className="absolute inset-y-0 right-0 bg-rose-100/80 transition-all"
                      style={{ width: `${Math.min(100, (ask.qty / 1400) * 100)}%` }}
                    />
                    <span className="relative z-10 font-semibold text-rose-700">
                      ₹{ask.price.toFixed(2)}
                    </span>
                    <span className="relative z-10 text-slate-700">{ask.qty.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col justify-center space-y-4 md:col-span-6">
                <p className="text-sm leading-relaxed text-slate-600">
                  This is a mock orderbook. <strong className="text-emerald-700">Green bids</strong> are waiting buyers;{' '}
                  <strong className="text-rose-700">red asks</strong> are waiting sellers. The last traded price sits in the middle. Fire a big order and watch the imbalance move the price.
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={executeBigBuy}
                    className="flex-1 rounded-full bg-[#0D7C66] px-4 py-3 text-sm font-bold text-white hover:bg-[#096452]"
                  >
                    Big market BUY →
                  </button>
                  <button
                    type="button"
                    onClick={executeBigSell}
                    className="flex-1 rounded-full bg-[#E11D48] px-4 py-3 text-sm font-bold text-white hover:bg-rose-700"
                  >
                    Big market SELL →
                  </button>
                </div>

                <button
                  type="button"
                  onClick={resetBook}
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0B1727]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset the book</span>
                </button>

                <div className="rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-4 text-xs font-medium text-[#0B1727]">
                  {bookMessage}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">
        All laboratory data is simulated for education — it is never investment advice or a live market feed.
      </p>
    </div>
  );
}
