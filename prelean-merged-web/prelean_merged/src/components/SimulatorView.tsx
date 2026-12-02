import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  FastForward,
  Info,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  INITIAL_SIM_STOCKS,
  advanceStockSession,
  type MarketScenario,
} from '../data/simulatorStocks';
import {
  INITIAL_VIRTUAL_CASH,
  calculatePortfolioSummary,
  executePaperTrade,
} from '../logic/progression';
import type { PortfolioState, SimulatedStock } from '../types/stockquest';

interface SimulatorViewProps {
  portfolio: PortfolioState;
  onUpdatePortfolio: (nextPortfolio: PortfolioState, feedbackMessage?: string) => void;
  onResetPortfolio: () => void;
}

export function SimulatorView({
  portfolio,
  onUpdatePortfolio,
  onResetPortfolio,
}: SimulatorViewProps) {
  const [stocks, setStocks] = useState<SimulatedStock[]>(INITIAL_SIM_STOCKS);
  const [selectedSymbol, setSelectedSymbol] = useState<string>(INITIAL_SIM_STOCKS[0].symbol);
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY');
  const [qtyInput, setQtyInput] = useState<string>('5');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [orderFeedback, setOrderFeedback] = useState<{
    type: 'ok' | 'error';
    text: string;
  } | null>(null);

  const selectedStock =
    stocks.find((s) => s.symbol === selectedSymbol) ?? stocks[0];

  const priceMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of stocks) {
      map[s.symbol] = s.candles[s.candles.length - 1].close;
    }
    return map;
  }, [stocks]);

  const summary = calculatePortfolioSummary(portfolio, priceMap);
  const latestCandle = selectedStock.candles[selectedStock.candles.length - 1];
  const prevCandle =
    selectedStock.candles[selectedStock.candles.length - 2] ?? latestCandle;
  const dayChange = latestCandle.close - prevCandle.close;
  const dayChangePct = (dayChange / prevCandle.close) * 100;

  const currentHolding = portfolio.holdings.find(
    (h) => h.symbol === selectedStock.symbol
  );
  const parsedQty = Number.parseInt(qtyInput, 10);
  const validQty = Number.isInteger(parsedQty) && parsedQty > 0 ? parsedQty : 0;
  const estimatedOrderValue = validQty * latestCandle.close;

  // Candlestick SVG bounds
  const candles = selectedStock.candles;
  const minLow = Math.min(...candles.map((c) => c.low)) * 0.992;
  const maxHigh = Math.max(...candles.map((c) => c.high)) * 1.008;
  const priceSpan = Math.max(1, maxHigh - minLow);
  const chartW = 640;
  const chartH = 220;
  const toY = (p: number) => 16 + ((maxHigh - p) / priceSpan) * (chartH - 36);
  const activeCandle =
    hoveredIdx !== null && candles[hoveredIdx] ? candles[hoveredIdx] : latestCandle;

  function handlePlaceOrder() {
    const res = executePaperTrade(
      portfolio,
      selectedStock,
      side,
      parsedQty,
      latestCandle.close,
      `Day ${portfolio.sessionDay}`
    );
    if (!res.ok) {
      setOrderFeedback({ type: 'error', text: res.error });
      return;
    }
    setOrderFeedback({ type: 'ok', text: res.message });
    onUpdatePortfolio(res.portfolio, res.message);
  }

  function handleStepSession(scenario: MarketScenario) {
    const nextDay = portfolio.sessionDay + 1;
    setStocks((prev) => advanceStockSession(prev, nextDay, scenario));
    onUpdatePortfolio({ ...portfolio, sessionDay: nextDay });
    setOrderFeedback({
      type: 'ok',
      text: `Advanced to Simulated Day ${nextDay} (${scenario.replace('-', ' ')}).`,
    });
  }

  function handleResetAll() {
    setStocks(INITIAL_SIM_STOCKS);
    setOrderFeedback(null);
    onResetPortfolio();
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Educational Paper Trading Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#BAE6FD] bg-[#F0F7FF] px-5 py-3.5">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#0B1727]">
          <Info className="h-4 w-4 shrink-0 text-[#0284C7]" />
          <span>
            <strong className="font-semibold">Educational Paper Trading</strong> — Simulated NSE/BSE market data with ₹{INITIAL_VIRTUAL_CASH.toLocaleString('en-IN')} virtual capital. Never real money or investment advice.
          </span>
        </div>
        <button
          type="button"
          onClick={handleResetAll}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset ₹1,00,000</span>
        </button>
      </div>

      {/* Portfolio KPI Row */}
      <section aria-label="Paper portfolio summary" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="sq-card rounded-2xl p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Total Portfolio
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-[#0B1727] font-mono-num">
            ₹{summary.totalValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 font-mono-num">
            Day {portfolio.sessionDay} · Simulated
          </p>
        </div>

        <div className="sq-card rounded-2xl p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Available Cash
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-[#0284C7] font-mono-num">
            ₹{portfolio.cash.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">Ready to deploy</p>
        </div>

        <div className="sq-card rounded-2xl p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Total P&amp;L
          </p>
          <p
            className={`mt-2 font-display text-2xl font-bold font-mono-num ${
              summary.totalPnl >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {summary.totalPnl >= 0 ? '+' : '-'}₹
            {Math.abs(summary.totalPnl).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 font-mono-num">
            {summary.totalPnlPercent >= 0 ? '+' : ''}
            {summary.totalPnlPercent}% return
          </p>
        </div>

        <div className="sq-card rounded-2xl p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Holdings
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-[#0B1727] font-mono-num">
            {portfolio.holdings.length} stocks
          </p>
          <p className="mt-0.5 text-xs text-slate-500 font-mono-num">
            {portfolio.trades.length} executed trades
          </p>
        </div>
      </section>

      {/* Stock Selector Strip */}
      <div className="flex flex-wrap gap-2">
        {stocks.map((s) => {
          const last = s.candles[s.candles.length - 1];
          const prev = s.candles[s.candles.length - 2] ?? last;
          const pct = ((last.close - prev.close) / prev.close) * 100;
          const active = s.symbol === selectedStock.symbol;
          return (
            <button
              key={s.symbol}
              type="button"
              onClick={() => {
                setSelectedSymbol(s.symbol);
                setOrderFeedback(null);
              }}
              className={`rounded-2xl border px-4 py-2.5 text-left transition-all ${
                active
                  ? 'border-[#0D7C66] bg-white shadow-sm ring-1 ring-[#0D7C66]/20'
                  : 'border-[#E6E4DC] bg-white/70 hover:bg-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="font-display text-xs font-bold text-[#0B1727]">
                  {s.symbol}
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  {s.exchange}
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-2 font-mono-num text-xs">
                <span className="font-semibold text-[#0B1727]">
                  ₹{last.close.toFixed(1)}
                </span>
                <span className={pct >= 0 ? 'text-emerald-600' : 'text-rose-600'}>
                  {pct >= 0 ? '+' : ''}
                  {pct.toFixed(1)}%
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Chart + Order Ticket */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="sq-card rounded-3xl p-6 lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl font-bold text-[#0B1727]">
                  {selectedStock.name} ({selectedStock.symbol})
                </h2>
                <span className="text-xs text-slate-500">
                  {selectedStock.exchange} · {selectedStock.sector}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-3 font-mono-num">
                <span className="font-display text-2xl font-extrabold text-[#0B1727]">
                  ₹{latestCandle.close.toFixed(2)}
                </span>
                <span
                  className={`inline-flex items-center text-xs font-bold ${
                    dayChange >= 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {dayChange >= 0 ? (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  )}
                  {dayChange >= 0 ? '+' : ''}
                  {dayChange.toFixed(2)} ({dayChangePct >= 0 ? '+' : ''}
                  {dayChangePct.toFixed(2)}%)
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleStepSession('steady')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1727] px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <FastForward className="h-3.5 w-3.5" />
                <span>Next Day</span>
              </button>
              <button
                type="button"
                onClick={() => handleStepSession('earnings-beat')}
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                + Earnings Beat
              </button>
              <button
                type="button"
                onClick={() => handleStepSession('pullback')}
                className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100"
              >
                - Pullback
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-4 rounded-xl bg-[#FAF9F5] px-4 py-2 text-xs text-slate-600 font-mono-num">
            <span>{activeCandle.day}</span>
            <span>O: ₹{activeCandle.open.toFixed(2)}</span>
            <span>H: ₹{activeCandle.high.toFixed(2)}</span>
            <span>L: ₹{activeCandle.low.toFixed(2)}</span>
            <span>C: ₹{activeCandle.close.toFixed(2)}</span>
          </div>

          <div className="mt-4 overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="h-60 w-full min-w-[460px]"
              aria-label={`${selectedStock.symbol} simulated candlestick chart`}
            >
              {[0.25, 0.5, 0.75].map((f) => {
                const y = 16 + f * (chartH - 36);
                return (
                  <line
                    key={f}
                    x1="0"
                    y1={y}
                    x2={chartW}
                    y2={y}
                    stroke="#ECEAE2"
                    strokeDasharray="4 4"
                  />
                );
              })}

              {candles.map((c, idx) => {
                const slotW = chartW / candles.length;
                const cx = idx * slotW + slotW / 2;
                const isBull = c.close >= c.open;
                const color = isBull ? '#10B981' : '#F43F5E';
                const yH = toY(c.high);
                const yL = toY(c.low);
                const yTop = toY(Math.max(c.open, c.close));
                const yBot = toY(Math.min(c.open, c.close));
                const h = Math.max(3, yBot - yTop);
                const bodyW = Math.max(8, slotW * 0.55);
                return (
                  <g
                    key={c.day}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="cursor-crosshair"
                  >
                    <rect
                      x={idx * slotW}
                      y={0}
                      width={slotW}
                      height={chartH}
                      fill={hoveredIdx === idx ? 'rgba(13,124,102,0.06)' : 'transparent'}
                    />
                    <line x1={cx} y1={yH} x2={cx} y2={yL} stroke={color} strokeWidth="2" />
                    <rect
                      x={cx - bodyW / 2}
                      y={yTop}
                      width={bodyW}
                      height={h}
                      rx="2"
                      fill={color}
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Order Ticket */}
        <div className="sq-card rounded-3xl p-6 lg:col-span-4">
          <h3 className="font-display text-lg font-bold text-[#0B1727]">
            Place Paper Order
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            {selectedStock.symbol} · Simulated LTP ₹{latestCandle.close.toFixed(2)}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-[#FAF9F5] p-1 border border-[#E6E4DC]">
            <button
              type="button"
              onClick={() => {
                setSide('BUY');
                setOrderFeedback(null);
              }}
              className={`rounded-lg py-2 text-xs font-bold transition-colors ${
                side === 'BUY'
                  ? 'bg-[#0D7C66] text-white'
                  : 'text-slate-600 hover:text-[#0B1727]'
              }`}
            >
              BUY
            </button>
            <button
              type="button"
              onClick={() => {
                setSide('SELL');
                setOrderFeedback(null);
              }}
              className={`rounded-lg py-2 text-xs font-bold transition-colors ${
                side === 'SELL'
                  ? 'bg-[#E11D48] text-white'
                  : 'text-slate-600 hover:text-[#0B1727]'
              }`}
            >
              SELL
            </button>
          </div>

          <div className="mt-4">
            <label htmlFor="sim-qty-input" className="block text-xs font-semibold text-slate-700">
              Quantity (Shares)
            </label>
            <input
              id="sim-qty-input"
              type="number"
              min={1}
              step={1}
              value={qtyInput}
              onChange={(e) => setQtyInput(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E6E4DC] bg-white px-3.5 py-2.5 text-sm font-bold text-[#0B1727] font-mono-num focus:border-[#0D7C66] focus:outline-none"
            />

            <div className="mt-2 flex gap-2">
              {[1, 5, 10, 25].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setQtyInput(String(preset))}
                  className="flex-1 rounded-lg border border-[#E6E4DC] bg-[#FAF9F5] py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 font-mono-num"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2 rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Estimated Total</span>
              <span className="font-bold text-[#0B1727] font-mono-num">
                ₹{estimatedOrderValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Available Cash</span>
              <span className="font-semibold text-[#0284C7] font-mono-num">
                ₹{portfolio.cash.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Currently Held</span>
              <span className="font-semibold text-[#0B1727] font-mono-num">
                {currentHolding ? `${currentHolding.qty} shares` : '0 shares'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePlaceOrder}
            className={`mt-4 w-full rounded-xl py-3 text-sm font-bold text-white transition-colors ${
              side === 'BUY'
                ? 'bg-[#0D7C66] hover:bg-[#096452]'
                : 'bg-[#E11D48] hover:bg-rose-700'
            }`}
          >
            Confirm Simulated {side}
          </button>

          {orderFeedback && (
            <div
              role="status"
              className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                orderFeedback.type === 'ok'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-rose-200 bg-rose-50 text-rose-900'
              }`}
            >
              {orderFeedback.text}
            </div>
          )}
        </div>
      </div>

      {/* Holdings, Trade History, & Risk Analyzer */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="sq-card rounded-3xl p-6 lg:col-span-7">
          <h3 className="font-display text-lg font-bold text-[#0B1727]">Your Holdings</h3>
          {portfolio.holdings.length === 0 ? (
            <div className="mt-4 rounded-2xl bg-[#FAF9F5] p-5 text-sm text-slate-600">
              No shares held yet. Pick any NSE/BSE sample stock above and place your first simulated BUY order to unlock the <strong>Paper Trader</strong> badge!
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E6E4DC] text-slate-500">
                    <th className="pb-2 font-semibold">Stock</th>
                    <th className="pb-2 font-semibold text-right">Qty</th>
                    <th className="pb-2 font-semibold text-right">Avg Buy</th>
                    <th className="pb-2 font-semibold text-right">LTP</th>
                    <th className="pb-2 font-semibold text-right">Unrealized P&amp;L</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEAE2] font-mono-num">
                  {portfolio.holdings.map((h) => {
                    const ltp = priceMap[h.symbol] ?? h.avgPrice;
                    const pnl = (ltp - h.avgPrice) * h.qty;
                    return (
                      <tr key={h.symbol}>
                        <td className="py-3 font-sans">
                          <button
                            type="button"
                            onClick={() => setSelectedSymbol(h.symbol)}
                            className="font-bold text-[#0B1727] hover:text-[#0D7C66]"
                          >
                            {h.symbol}
                          </button>
                          <p className="text-[11px] text-slate-500">{h.sector}</p>
                        </td>
                        <td className="py-3 text-right font-semibold">{h.qty}</td>
                        <td className="py-3 text-right">₹{h.avgPrice.toFixed(2)}</td>
                        <td className="py-3 text-right">₹{ltp.toFixed(2)}</td>
                        <td
                          className={`py-3 text-right font-bold ${
                            pnl >= 0 ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {pnl >= 0 ? '+' : '-'}₹{Math.abs(pnl).toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {portfolio.trades.length > 0 && (
            <div className="mt-6 border-t border-[#E6E4DC] pt-5">
              <h4 className="font-display text-sm font-bold text-[#0B1727]">
                Recent Trade History
              </h4>
              <ul className="mt-3 space-y-2 max-h-48 overflow-y-auto">
                {portfolio.trades.slice(0, 8).map((t) => (
                  <li
                    key={t.id}
                    className="flex items-center justify-between rounded-xl bg-[#FAF9F5] px-3.5 py-2 text-xs font-mono-num"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 font-sans text-[10px] font-bold ${
                          t.side === 'BUY'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {t.side}
                      </span>
                      <span className="font-sans font-semibold text-[#0B1727]">
                        {t.qty} {t.symbol}
                      </span>
                      <span className="text-slate-500">{t.timestamp}</span>
                    </div>
                    <span className="font-semibold text-[#0B1727]">
                      ₹{t.total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="sq-card rounded-3xl p-6 lg:col-span-5 space-y-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
              Risk Analysis
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-[#0B1727]">
              Portfolio Concentration
            </h3>
            <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] p-4">
              {summary.largestHoldingPercent > 40 ? (
                <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
              ) : (
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#0D7C66]" />
              )}
              <div className="text-xs">
                <p className="font-bold text-[#0B1727]">
                  Largest single-stock weight: {summary.largestHoldingPercent}%
                </p>
                <p className="mt-0.5 text-slate-600">
                  {summary.largestHoldingPercent > 40
                    ? 'High concentration — consider diversifying across 2–3 sectors.'
                    : 'Balanced sizing — no single position dominates your capital.'}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-[#E6E4DC] pt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D7C66]">
              Scenario Challenges
            </p>
            <ul className="mt-3 space-y-2.5 text-xs">
              <li className="flex items-center gap-2 text-[#0B1727]">
                <TrendingUp className="h-4 w-4 text-[#0D7C66]" />
                <span>
                  {portfolio.trades.length >= 1 ? '✓' : '○'} Place your first simulated trade
                </span>
              </li>
              <li className="flex items-center gap-2 text-[#0B1727]">
                <TrendingUp className="h-4 w-4 text-[#0D7C66]" />
                <span>
                  {new Set(portfolio.holdings.map((h) => h.sector)).size >= 2 ? '✓' : '○'} Diversify across 2+ sectors
                </span>
              </li>
              <li className="flex items-center gap-2 text-[#0B1727]">
                <TrendingUp className="h-4 w-4 text-[#0D7C66]" />
                <span>
                  {portfolio.trades.some((t) => (t.realizedPnl ?? 0) > 0) ? '✓' : '○'} Close a profitable trade after advancing days
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
