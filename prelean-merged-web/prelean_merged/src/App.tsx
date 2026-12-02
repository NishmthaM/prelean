import { CheckCircle2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { Dashboard } from './components/Dashboard';
import { Header } from './components/Header';
import { LessonPlayer, WorldReviewPlayer } from './components/LessonPlayer';
import { SimulatorView } from './components/SimulatorView';
import { VisualLab } from './components/VisualLab';
import { WorldsView } from './components/WorldsView';
import { WORLD1_LESSONS } from './data/curriculum';
import {
  computeUpdatedStreak,
  createInitialProgress,
  evaluateBadges,
  normalizeProgress,
} from './logic/progression';
import type {
  AuthUser,
  LessonDefinition,
  NavTab,
  PortfolioState,
  UserProgress,
  WorldReviewResult,
} from './types/stockquest';

const GUEST_STORAGE_KEY = 'stockquest_guest_v1';
const PROFILE_STORAGE_KEY = 'stockquest_local_profile_v1';

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadGuestProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) return createInitialProgress();
    return normalizeProgress(JSON.parse(raw));
  } catch {
    return createInitialProgress();
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [selectedWorldId, setSelectedWorldId] = useState<number | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [activeReviewWorldId, setActiveReviewWorldId] = useState<number | null>(null);

  const [user, setUser] = useState<AuthUser | null>(null);
  const [progress, setProgress] = useState<UserProgress>(() => loadGuestProgress());
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signup');
  const [toast, setToast] = useState<string | null>(null);

  const todayIso = getTodayIso();

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3600);
  }, []);

  // Restore the local profile and learning progress on this browser.
  useEffect(() => {
    try {
      const rawProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      if (rawProfile) setUser(JSON.parse(rawProfile) as AuthUser);
    } catch {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    }
  }, []);

  const persistProgress = useCallback(
    (nextRaw: UserProgress) => {
      const next: UserProgress = {
        ...nextRaw,
        unlockedBadges: evaluateBadges(nextRaw),
      };
      setProgress(next);

      try {
        window.localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors; the current session remains usable.
      }
    },
    [user]
  );

  function handleSelectTab(tab: NavTab) {
    setActiveTab(tab);
    setActiveLessonId(null);
    setActiveReviewWorldId(null);
    if (tab !== 'worlds') {
      setSelectedWorldId(null);
    }
  }

  function handleStartLesson(lessonId: string) {
    setActiveTab('worlds');
    setSelectedWorldId(1);
    setActiveReviewWorldId(null);
    setActiveLessonId(lessonId);
  }

  function handleStartReview() {
    setActiveTab('worlds');
    setSelectedWorldId(1);
    setActiveLessonId(null);
    setActiveReviewWorldId(1);
  }

  function handleCompleteLesson(lesson: LessonDefinition, quizScore: number) {
    const alreadyDone = Boolean(progress.completedLessons[lesson.id]);
    const xpGained = alreadyDone ? 0 : lesson.xpReward;
    const streakUpdate = computeUpdatedStreak(progress.streak, progress.lastActiveDate, todayIso);

    const nextProgress: UserProgress = {
      ...progress,
      xp: progress.xp + xpGained,
      streak: streakUpdate.streak,
      lastActiveDate: streakUpdate.lastActiveDate,
      completedLessons: {
        ...progress.completedLessons,
        [lesson.id]: {
          lessonId: lesson.id,
          title: lesson.title,
          xpEarned: alreadyDone ? progress.completedLessons[lesson.id].xpEarned : lesson.xpReward,
          quizScore: alreadyDone
            ? Math.max(progress.completedLessons[lesson.id].quizScore, quizScore)
            : quizScore,
          completedAt: todayIso,
        },
      },
    };
    persistProgress(nextProgress);
    showToast(
      alreadyDone
        ? `Lesson revised! Quiz score: ${quizScore}%`
        : `Lesson complete! +${xpGained} XP · Quiz score: ${quizScore}%`
    );
  }

  function handleCompleteDailyChallenge(xpReward: number) {
    if (progress.dailyChallengeAnsweredDate === todayIso) return;
    const streakUpdate = computeUpdatedStreak(progress.streak, progress.lastActiveDate, todayIso);
    const nextProgress: UserProgress = {
      ...progress,
      xp: progress.xp + xpReward,
      streak: streakUpdate.streak,
      lastActiveDate: streakUpdate.lastActiveDate,
      dailyChallengeAnsweredDate: todayIso,
    };
    persistProgress(nextProgress);
    showToast(`Daily challenge solved! +${xpReward} XP`);
  }

  function handleCompleteReview(result: WorldReviewResult) {
    const prevReview = progress.worldReviews[result.worldId];
    const firstPass = result.passed && !prevReview?.passed;
    const xpBonus = firstPass ? 100 : 0;
    const unlockedWorlds = result.passed
      ? Array.from(new Set([...progress.unlockedWorlds, 2]))
      : progress.unlockedWorlds;

    const nextProgress: UserProgress = {
      ...progress,
      xp: progress.xp + xpBonus,
      unlockedWorlds,
      worldReviews: {
        ...progress.worldReviews,
        [result.worldId]: {
          ...result,
          scorePercent: Math.max(prevReview?.scorePercent ?? 0, result.scorePercent),
          passed: Boolean(prevReview?.passed || result.passed),
        },
      },
    };
    persistProgress(nextProgress);
    if (firstPass) {
      showToast(`World 1 Mastered! +100 XP · World 2 unlocked`);
    }
  }

  function handleUpdatePortfolio(nextPortfolio: PortfolioState, feedbackMessage?: string) {
    const isFirstTrade =
      progress.portfolio.trades.length === 0 && nextPortfolio.trades.length > 0;
    const xpBonus = isFirstTrade ? 25 : 0;
    const nextProgress: UserProgress = {
      ...progress,
      xp: progress.xp + xpBonus,
      portfolio: nextPortfolio,
    };
    persistProgress(nextProgress);
    if (isFirstTrade) {
      showToast('First paper trade executed! +25 XP · Paper Trader badge unlocked');
    } else if (feedbackMessage) {
      showToast(feedbackMessage);
    }
  }

  function handleResetPortfolio() {
    const nextProgress: UserProgress = {
      ...progress,
      portfolio: createInitialProgress().portfolio,
    };
    persistProgress(nextProgress);
    showToast('Simulator reset to ₹1,00,000 virtual cash.');
  }

  function handleSignOut() {
    window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    setUser(null);
    setProgress(loadGuestProgress());
    showToast('Signed out. Your learning progress remains saved on this browser.');
  }

  const activeLesson = activeLessonId
    ? WORLD1_LESSONS.find((l) => l.id === activeLessonId) ?? null
    : null;
  const nextLessonAfterActive = activeLesson
    ? WORLD1_LESSONS.find((l) => l.order === activeLesson.order + 1) ?? null
    : null;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#0B1727]">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        xp={progress.xp}
        streak={progress.streak}
        user={user}
        onOpenAuth={(mode) => {
          setAuthModalMode(mode);
          setAuthModalOpen(true);
        }}
        onSignOut={handleSignOut}
      />

      <main>
        {activeLesson ? (
          <LessonPlayer
            key={activeLesson.id}
            lesson={activeLesson}
            alreadyCompleted={Boolean(progress.completedLessons[activeLesson.id])}
            hasNextLesson={Boolean(nextLessonAfterActive)}
            onCompleteLesson={handleCompleteLesson}
            onNextLesson={() => {
              if (nextLessonAfterActive) {
                setActiveLessonId(nextLessonAfterActive.id);
              }
            }}
            onBackToWorld={() => {
              setActiveLessonId(null);
              setActiveTab('worlds');
              setSelectedWorldId(1);
            }}
          />
        ) : activeReviewWorldId === 1 ? (
          <WorldReviewPlayer
            onCompleteReview={handleCompleteReview}
            onOpenLesson={(lessonId) => handleStartLesson(lessonId)}
            onBackToWorld={() => {
              setActiveReviewWorldId(null);
              setActiveTab('worlds');
              setSelectedWorldId(1);
            }}
          />
        ) : activeTab === 'dashboard' ? (
          <Dashboard
            user={user}
            progress={progress}
            todayIso={todayIso}
            onStartLesson={handleStartLesson}
            onStartReview={handleStartReview}
            onViewWorlds={() => {
              setActiveTab('worlds');
              setSelectedWorldId(null);
            }}
            onOpenAuth={() => {
              setAuthModalMode('signup');
              setAuthModalOpen(true);
            }}
            onCompleteDailyChallenge={handleCompleteDailyChallenge}
          />
        ) : activeTab === 'worlds' ? (
          <WorldsView
            selectedWorldId={selectedWorldId}
            progress={progress}
            onSelectWorld={setSelectedWorldId}
            onStartLesson={handleStartLesson}
            onStartReview={handleStartReview}
          />
        ) : activeTab === 'lab' ? (
          <VisualLab />
        ) : (
          <SimulatorView
            portfolio={progress.portfolio}
            onUpdatePortfolio={handleUpdatePortfolio}
            onResetPortfolio={handleResetPortfolio}
          />
        )}
      </main>

      <AuthModal
        key={authModalMode + String(authModalOpen)}
        isOpen={authModalOpen}
        initialMode={authModalMode}
        guestProgress={progress}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={(signedInUser, syncedProgress) => {
          setUser(signedInUser);
          setProgress(normalizeProgress(syncedProgress));
          showToast(`Welcome, ${signedInUser.name}! Progress synced.`);
        }}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-[#E6E4DC] bg-white px-4 py-3 text-xs font-semibold text-[#0B1727] shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-[#0D7C66]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
