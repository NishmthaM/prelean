import { Flame, LogOut, Menu, User, X, Zap } from 'lucide-react';
import { useState } from 'react';
import type { AuthUser, NavTab } from '../types/stockquest';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  xp: number;
  streak: number;
  user: AuthUser | null;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onSignOut: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'worlds', label: 'Worlds' },
  { id: 'lab', label: 'Lab' },
  { id: 'simulator', label: 'Simulator' },
];

export function Header({
  activeTab,
  onSelectTab,
  xp,
  streak,
  user,
  onOpenAuth,
  onSignOut,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E4DC] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7C66]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1727] text-white shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <line x1="7" y1="5" x2="7" y2="19" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
                <rect x="4.5" y="8" width="5" height="7" rx="1.2" fill="#38BDF8" />
                <line x1="17" y1="4" x2="17" y2="18" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />
                <rect x="14.5" y="7" width="5" height="8" rx="1.2" fill="#34D399" />
              </svg>
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-[#0B1727]">
              StockQuest
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#EFF6FF] text-[#0284C7]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1727]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className="flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#0284C7] font-mono-num whitespace-nowrap shrink-0"
            aria-label={`Total XP: ${xp}`}
          >
            <Zap className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>{xp} XP</span>
          </div>

          <div
            className="flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3 py-1.5 text-xs font-semibold text-[#B45309] font-mono-num whitespace-nowrap shrink-0"
            aria-label={`Day streak: ${streak}`}
          >
            <Flame className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>{streak}</span>
          </div>

          {user ? (
            <div className="hidden sm:flex items-center gap-2 pl-1">
              <div className="flex items-center gap-2 rounded-full border border-[#E6E4DC] bg-[#FAF9F5] py-1 pl-1.5 pr-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0D7C66] text-xs font-bold text-white">
                  {user.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="max-w-[110px] truncate text-xs font-semibold text-[#0B1727]">
                  {user.name}
                </span>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                aria-label="Sign out"
                className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-[#0B1727] whitespace-nowrap shrink-0"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2 pl-1">
              <button
                type="button"
                onClick={() => onOpenAuth('signin')}
                className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0B1727] whitespace-nowrap shrink-0 transition-colors"
              >
                <User className="h-4 w-4" aria-hidden="true" />
                <span>Sign in</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="rounded-full bg-[#0B1727] px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0 transition-colors"
              >
                Start free
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#E6E4DC] bg-white px-4 py-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold ${
                    isActive
                      ? 'bg-[#EFF6FF] text-[#0284C7]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-3 border-t border-[#E6E4DC] pt-3 flex items-center justify-between gap-2">
            {user ? (
              <>
                <span className="text-sm font-semibold text-[#0B1727] truncate">{user.name}</span>
                <button
                  type="button"
                  onClick={() => {
                    onSignOut();
                    setMobileMenuOpen(false);
                  }}
                  className="rounded-xl border border-[#E6E4DC] px-3 py-2 text-xs font-semibold text-slate-700"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onOpenAuth('signin');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 rounded-xl border border-[#E6E4DC] px-3 py-2 text-sm font-semibold text-slate-700"
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenAuth('signup');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 rounded-xl bg-[#0B1727] px-3 py-2 text-sm font-semibold text-white"
                >
                  Start free
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
