import { CheckCircle2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { AuthUser, UserProgress } from '../types/stockquest';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'signin' | 'signup';
  guestProgress: UserProgress;
  onClose: () => void;
  onAuthSuccess: (user: AuthUser, syncedProgress: UserProgress) => void;
}

export function AuthModal({
  isOpen,
  initialMode,
  guestProgress,
  onClose,
  onAuthSuccess,
}: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [googleNotice, setGoogleNotice] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError('Please enter your email address and password.');
      return;
    }
    if (mode === 'signup' && password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const profileKey = 'stockquest_local_profile_v1';
      const savedProfile = window.localStorage.getItem(profileKey);
      if (mode === 'signup') {
        if (!name.trim()) {
          setError('Please enter your name.');
          return;
        }
        const user = {
          id: `local-${Date.now()}`,
          name: name.trim(),
          email: email.trim().toLowerCase(),
        };
        window.localStorage.setItem(profileKey, JSON.stringify(user));
        window.localStorage.setItem('stockquest_guest_v1', JSON.stringify(guestProgress));
        onAuthSuccess(user, guestProgress);
        onClose();
      } else {
        if (!savedProfile) {
          setError('No local profile found. Create one first on this browser.');
          return;
        }
        const user = JSON.parse(savedProfile) as { id: string; name: string; email: string };
        if (user.email !== email.trim().toLowerCase()) {
          setError('That email does not match the profile saved on this browser.');
          return;
        }
        onAuthSuccess(user, guestProgress);
        onClose();
      }
    } catch {
      setError('Could not save this profile in browser storage.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1727]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E6E4DC] bg-[#FAF9F5] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication dialog"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-xs hover:bg-slate-100 hover:text-[#0B1727]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="bg-white p-6 sm:p-8 md:col-span-7">
            <h2 id="auth-modal-title" className="font-display text-2xl font-bold text-[#0B1727]">
              {mode === 'signup' ? 'Create your free account' : 'Welcome back'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {mode === 'signup'
                ? 'Save a profile on this browser and keep your learning progress here.'
                : 'Open the local profile saved on this browser.'}
            </p>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => setGoogleNotice(true)}
                className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#E6E4DC] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1727] transition-colors hover:bg-slate-50"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              {googleNotice && (
                <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                  Google sign-in is not connected in this offline-ready version. Create a local profile below.
                </p>
              )}
            </div>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#E6E4DC]" />
              <span className="text-xs font-medium text-slate-400">or</span>
              <div className="h-px flex-1 bg-[#E6E4DC]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === 'signup' && (
                <div>
                  <label htmlFor="auth-name" className="block text-xs font-semibold text-slate-700">
                    Your name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav"
                    className="mt-1 w-full rounded-xl border border-[#E6E4DC] bg-white px-3.5 py-2.5 text-sm text-[#0B1727] focus:border-[#0D7C66] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-semibold text-slate-700">
                  Email address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border border-[#E6E4DC] bg-white px-3.5 py-2.5 text-sm text-[#0B1727] focus:border-[#0D7C66] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="auth-password" className="block text-xs font-semibold text-slate-700">
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'signup' ? 'At least 6 characters' : 'Enter your password'}
                  className="mt-1 w-full rounded-xl border border-[#E6E4DC] bg-white px-3.5 py-2.5 text-sm text-[#0B1727] focus:border-[#0D7C66] focus:outline-none"
                />
              </div>

              {error && (
                <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-[#0D7C66] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#096452] disabled:opacity-60"
              >
                {submitting
                  ? 'Saving...'
                  : mode === 'signup'
                    ? 'Create local profile'
                    : 'Sign in'}
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-slate-500">
              {mode === 'signup' ? 'Already have an account?' : 'New to StockQuest?'}{' '}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'signup' ? 'signin' : 'signup');
                  setError(null);
                }}
                className="font-semibold text-[#0D7C66] hover:underline"
              >
                {mode === 'signup' ? 'Sign in' : 'Create free account'}
              </button>
            </p>
          </div>

          <div className="hidden md:flex md:col-span-5 flex-col justify-between bg-[#FAF9F5] p-8 border-l border-[#E6E4DC]">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1727] text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <line x1="7" y1="5" x2="7" y2="19" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
                  <rect x="4.5" y="8" width="5" height="7" rx="1.2" fill="#38BDF8" />
                  <line x1="17" y1="4" x2="17" y2="18" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />
                  <rect x="14.5" y="7" width="5" height="8" rx="1.2" fill="#34D399" />
                </svg>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-[#0B1727]">
                Learn the market by playing it
              </h3>
              <ul className="mt-4 space-y-3 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7C66]" />
                  <span>10 interactive World 1 lessons with instant feedback</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7C66]" />
                  <span>A Visual Lab: candle forges, P/E seesaws, RSI gauges</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7C66]" />
                  <span>Paper-trade with ₹1,00,000 of virtual money</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7C66]" />
                  <span>XP, streaks and badges that reward real understanding</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E6E4DC] bg-white p-3.5 text-xs text-slate-600">
              Your guest progress (<span className="font-semibold text-[#0B1727] font-mono-num">{guestProgress.xp} XP</span>,{' '}
              <span className="font-semibold text-[#0B1727] font-mono-num">{Object.keys(guestProgress.completedLessons).length} lessons</span>) syncs automatically when you sign in.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
