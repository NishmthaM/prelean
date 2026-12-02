import {
  ArrowRight,
  Award,
  Brain,
  Check,
  CheckCircle2,
  Flame,
  Layers,
  Lock,
  Sparkles,
  Sprout,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { BADGES, WORLD1_LESSONS, WORLDS, getTodaysChallenge } from '../data/curriculum';
import { getLevelInfo } from '../logic/progression';
import type { AuthUser, BadgeDefinition, UserProgress } from '../types/stockquest';

interface DashboardProps {
  user: AuthUser | null;
  progress: UserProgress;
  todayIso: string;
  onStartLesson: (lessonId: string) => void;
  onStartReview: () => void;
  onViewWorlds: () => void;
  onOpenAuth: () => void;
  onCompleteDailyChallenge: (xpReward: number) => void;
}

function BadgeIcon({ icon, unlocked }: { icon: BadgeDefinition['icon']; unlocked: boolean }) {
  const cls = `h-5 w-5 ${unlocked ? 'text-[#0D7C66]' : 'text-slate-400'}`;
  switch (icon) {
    case 'sprout':
      return <Sprout className={cls} />;
    case 'brain':
      return <Brain className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'award':
      return <Award className={cls} />;
    case 'flame':
      return <Flame className={cls} />;
    case 'zap':
      return <Zap className={cls} />;
    case 'trending':
      return <TrendingUp className={cls} />;
    case 'target':
      return <Target className={cls} />;
  }
}

export function Dashboard({
  user,
  progress,
  todayIso,
  onStartLesson,
  onStartReview,
  onViewWorlds,
  onOpenAuth,
  onCompleteDailyChallenge,
}: DashboardProps) {
  const levelInfo = getLevelInfo(progress.xp);
  const completedIds = Object.keys(progress.completedLessons);
  const completedWorld1Count = WORLD1_LESSONS.filter((l) => Boolean(progress.completedLessons[l.id])).length;
  const allWorld1Done = completedWorld1Count === WORLD1_LESSONS.length;
  const world2Unlocked = progress.unlockedWorlds.includes(2);

  // Next unlocked lesson
  const nextLesson =
    WORLD1_LESSONS.find((l) => !progress.completedLessons[l.id]) ?? WORLD1_LESSONS[0];

  // Daily Challenge local interaction
  const dailyChallenge = getTodaysChallenge();
  const alreadyAnsweredToday = progress.dailyChallengeAnsweredDate === todayIso;
  const [selectedDailyOpt, setSelectedDailyOpt] = useState<string | null>(
    alreadyAnsweredToday ? dailyChallenge.correctOptionId : null
  );
  const [dailyStatus, setDailyStatus] = useState<'idle' | 'wrong' | 'correct'>(
    alreadyAnsweredToday ? 'correct' : 'idle'
  );

  function handleSelectDailyOption(optionId: string) {
    if (dailyStatus === 'correct' || alreadyAnsweredToday) return;
    setSelectedDailyOpt(optionId);
    if (optionId === dailyChallenge.correctOptionId) {
      setDailyStatus('correct');
      onCompleteDailyChallenge(dailyChallenge.xpReward);
    } else {
      setDailyStatus('wrong');
    }
  }

  const recentWins = Object.values(progress.completedLessons)
    .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
    .slice(0, 4);

  const world2 = WORLDS[1];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {!user && (
        <div className="flex flex-col gap-3 rounded-2xl border border-[#DCEBFF] bg-[#F0F7FF] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#0B1727]">
            <span aria-hidden="true" className="mr-1.5">👋</span>
            You&apos;re learning as a <strong className="font-semibold">guest</strong> — progress saves in this browser. Create a free account to keep it everywhere.
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="whitespace-nowrap shrink-0 rounded-xl bg-[#0D7C66] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#096452]"
          >
            Save my progress
          </button>
        </div>
      )}

      {/* Hero Bento Grid */}
      <section aria-label="Learning overview" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="sq-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-radial from-[#E0F2FE]/70 to-transparent"
          />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              LEVEL {levelInfo.level} · {levelInfo.title}
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1727] sm:text-4xl">
              {user ? `Welcome back, ${user.name}` : 'Welcome to StockQuest'}
            </h1>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Your next quest is ready. Five minutes, one big idea, instant feedback.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => (allWorld1Done && !progress.worldReviews[1]?.passed ? onStartReview() : onStartLesson(nextLesson.id))}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#0D7C66] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#096452] active:scale-[0.99]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>
                  {allWorld1Done && !progress.worldReviews[1]?.passed
                    ? 'Take World 1 Review'
                    : completedWorld1Count > 0
                      ? 'Continue learning'
                      : 'Start learning'}
                </span>
              </button>

              <div className="min-w-[160px] flex-1 max-w-[220px]">
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EAE7DC]">
                  <div
                    className="h-full rounded-full bg-[#0D7C66] transition-all duration-300"
                    style={{ width: `${levelInfo.progressPercent}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs font-medium text-slate-500">
                  {levelInfo.nextLevelTitle
                    ? `${levelInfo.xpToNext} XP to ${levelInfo.nextLevelTitle}`
                    : 'Max rank reached!'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          <div className="sq-card rounded-2xl p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Total XP
            </p>
            <div className="mt-3 inline-flex rounded-xl bg-[#DBEAFE] px-3 py-1 font-display text-2xl font-bold text-[#1D4ED8] font-mono-num">
              {progress.xp}
            </div>
          </div>

          <div className="sq-card rounded-2xl p-5">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <Flame className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
              <span>Day Streak</span>
            </p>
            <div className="mt-3 inline-flex rounded-xl bg-[#FEF3C7] px-3 py-1 font-display text-2xl font-bold text-[#B45309] font-mono-num">
              {progress.streak}
            </div>
          </div>

          <div className="sq-card rounded-2xl p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Lessons Done
            </p>
            <div className="mt-3 inline-flex rounded-xl bg-[#CCFBF1] px-3 py-1 font-display text-2xl font-bold text-[#0F766E] font-mono-num">
              {completedWorld1Count}/10
            </div>
          </div>

          <div className="sq-card rounded-2xl p-5">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <Trophy className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
              <span>Badges</span>
            </p>
            <div className="mt-3 inline-flex rounded-xl bg-[#FEF3C7] px-3 py-1 font-display text-2xl font-bold text-[#92400E] font-mono-num">
              {progress.unlockedBadges.length}/{BADGES.length}
            </div>
          </div>
        </div>
      </section>

      {/* Learning Journey Path */}
      <section aria-label="Your learning journey" className="sq-card rounded-3xl p-6 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
              Your Learning Journey
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-[#0B1727]">
              World 1 · Stock Market Foundations
            </h2>
          </div>
          <button
            type="button"
            onClick={onViewWorlds}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0284C7] hover:underline"
          >
            <span>View all 8 worlds</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 overflow-x-auto pb-2">
          <div className="flex min-w-[760px] items-start justify-between gap-2 px-1">
            {WORLD1_LESSONS.map((lesson, idx) => {
              const record = progress.completedLessons[lesson.id];
              const isCompleted = Boolean(record);
              const prevCompleted =
                idx === 0 || Boolean(progress.completedLessons[WORLD1_LESSONS[idx - 1].id]);
              const isCurrent = !isCompleted && prevCompleted;
              const isUnlocked = isCompleted || isCurrent;

              return (
                <div key={lesson.id} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center">
                    <button
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => onStartLesson(lesson.id)}
                      aria-label={`Lesson ${lesson.order}: ${lesson.title}${isCompleted ? ' (completed)' : isCurrent ? ' (up next)' : ' (locked)'}`}
                      title={`${lesson.order}. ${lesson.title}`}
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-sm font-bold transition-all ${
                        isCompleted
                          ? 'border-[#10B981] bg-[#ECFDF5] text-[#059669] hover:scale-105'
                          : isCurrent
                            ? 'border-[#0D7C66] bg-white text-[#0D7C66] ring-4 ring-[#CCFBF1] hover:scale-105'
                            : 'cursor-not-allowed border-[#E2DFD5] bg-[#F4F1EA] text-slate-400'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-5 w-5 stroke-[2.5]" />
                      ) : isCurrent ? (
                        <span className="font-mono-num">{lesson.order}</span>
                      ) : (
                        <Lock className="h-4 w-4" />
                      )}
                    </button>
                    <span className="mt-1.5 h-4 text-[11px] font-semibold text-[#059669] font-mono-num">
                      {isCompleted ? `${record.quizScore}%` : isCurrent ? 'Next' : ''}
                    </span>
                  </div>
                  <div
                    className={`mx-1.5 -mt-5 h-0.5 flex-1 rounded-full ${
                      isCompleted ? 'bg-[#10B981]' : 'bg-[#CFE8E2]'
                    }`}
                  />
                </div>
              );
            })}

            {/* Review Gate Node */}
            <div className="flex items-center">
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  disabled={!allWorld1Done}
                  onClick={onStartReview}
                  aria-label={`World 1 Knowledge Assessment${allWorld1Done ? '' : ' (locked)'}`}
                  title="World 1 Knowledge Assessment"
                  className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all ${
                    progress.worldReviews[1]?.passed
                      ? 'border-[#F59E0B] bg-[#FEF3C7] text-[#B45309]'
                      : allWorld1Done
                        ? 'border-[#0D7C66] bg-[#0D7C66] text-white ring-4 ring-[#CCFBF1] hover:scale-105'
                        : 'cursor-not-allowed border-[#E2DFD5] bg-[#F4F1EA] text-slate-400'
                  }`}
                >
                  <Trophy className="h-5 w-5" />
                </button>
                <span className="mt-1.5 h-4 text-[11px] font-semibold text-slate-500">
                  Review
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          {allWorld1Done
            ? progress.worldReviews[1]?.passed
              ? `World 1 Review passed (${progress.worldReviews[1].scorePercent}%) — World 2 unlocked!`
              : 'All 10 lessons complete — take the World 1 Knowledge Assessment to unlock World 2!'
            : `Up next: ${nextLesson.title}`}
        </p>
      </section>

      {/* Daily Challenge & Badge Cabinet */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#FDE68A] bg-[#FFFDF0] p-6 shadow-xs lg:col-span-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                Daily Challenge
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#0B1727]">
                One question. +{dailyChallenge.xpReward} XP.
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FEF3C7] text-[#E11D48]">
              <Target className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#0B1727]">
            {dailyChallenge.question}
          </h3>

          <div className="mt-5 space-y-2.5">
            {dailyChallenge.options.map((opt, index) => {
              const letter = String.fromCharCode(65 + index);
              const isSelected = selectedDailyOpt === opt.id;
              const isCorrectOption = opt.id === dailyChallenge.correctOptionId;
              const showGreen = dailyStatus === 'correct' && isCorrectOption;
              const showRed = dailyStatus === 'wrong' && isSelected;

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={dailyStatus === 'correct'}
                  onClick={() => handleSelectDailyOption(opt.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                    showGreen
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                      : showRed
                        ? 'border-rose-300 bg-rose-50 text-rose-900'
                        : 'border-[#EAE4CE] bg-white text-[#0B1727] hover:border-[#D6CCB0]'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                      showGreen
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : showRed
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
          </div>

          {dailyStatus === 'wrong' && (
            <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800">
              Not quite — think about what keeps investors protected from fraud. Try another option!
            </p>
          )}

          {dailyStatus === 'correct' && (
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{dailyChallenge.explanation}</span>
            </div>
          )}
        </div>

        <div className="sq-card rounded-3xl p-6 lg:col-span-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
            Achievements
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-[#0B1727]">
            Badge cabinet
          </h3>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {BADGES.map((badge) => {
              const unlocked = progress.unlockedBadges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`flex flex-col items-center rounded-2xl border p-3.5 text-center transition-all ${
                    unlocked
                      ? 'border-[#A7F3D0] bg-[#ECFDF5]/70'
                      : 'border-[#ECEAE2] bg-[#FAF9F5] opacity-75'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      unlocked ? 'bg-white shadow-xs' : 'bg-[#EFECE4]'
                    }`}
                  >
                    <BadgeIcon icon={badge.icon} unlocked={unlocked} />
                  </div>
                  <p className="mt-2.5 text-xs font-bold text-[#0B1727]">{badge.name}</p>
                  <p className="mt-0.5 text-[11px] leading-tight text-slate-500">
                    {badge.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recently Completed & Coming Up */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="sq-card rounded-3xl p-6 lg:col-span-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D7C66]">
            Recently Completed
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-[#0B1727]">
            Your latest wins
          </h3>

          {recentWins.length === 0 ? (
            <div className="mt-4 rounded-2xl bg-[#FAF9F5] px-4 py-4 text-sm text-slate-600">
              Nothing yet — your first lesson is five minutes away. <span aria-hidden="true">⚡</span>
            </div>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {recentWins.map((win) => (
                <li
                  key={win.lessonId}
                  className="flex items-center justify-between rounded-2xl border border-[#ECEAE2] bg-[#FAF9F5] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0B1727]">{win.title}</p>
                      <p className="text-xs text-slate-500 font-mono-num">
                        Quiz score {win.quizScore}%
                      </p>
                    </div>
                  </div>
                  <span className="rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-xs font-bold text-[#0284C7] font-mono-num">
                    +{win.xpEarned} XP
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="sq-card rounded-3xl p-6 lg:col-span-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
            {world2Unlocked ? 'Unlocked Next' : 'Coming Up'}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-[#0B1727]">
            {world2.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600">{world2.subtitle}</p>

          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-600">
            {world2.topics.slice(0, 6).map((topic) => (
              <div key={topic} className="flex items-center gap-2">
                {world2Unlocked ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D7C66]" />
                ) : (
                  <Lock className="h-4 w-4 shrink-0 text-slate-400" />
                )}
                <span className="truncate">{topic}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#DCEBFF] bg-[#F0F7FF] px-4 py-3 text-xs font-medium text-[#0B1727]">
            <span>
              {world2Unlocked
                ? 'World 2 is unlocked! Preview the World 2 syllabus in Worlds.'
                : 'Pass the World 1 review with 60%+ to unlock it.'}
            </span>
            <button
              type="button"
              onClick={onViewWorlds}
              className="ml-3 shrink-0 font-semibold text-[#0284C7] hover:underline"
            >
              Open map →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
