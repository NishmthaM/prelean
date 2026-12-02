import { ArrowLeft, Check, Clock, Lock, Sparkles, Trophy, Zap } from 'lucide-react';
import { WORLD1_LESSONS, WORLDS } from '../data/curriculum';
import type { UserProgress } from '../types/stockquest';

interface WorldsViewProps {
  selectedWorldId: number | null;
  progress: UserProgress;
  onSelectWorld: (worldId: number | null) => void;
  onStartLesson: (lessonId: string) => void;
  onStartReview: () => void;
}

export function WorldsView({
  selectedWorldId,
  progress,
  onSelectWorld,
  onStartLesson,
  onStartReview,
}: WorldsViewProps) {
  if (selectedWorldId === 1) {
    const world = WORLDS[0];
    const completedCount = WORLD1_LESSONS.filter(
      (l) => Boolean(progress.completedLessons[l.id])
    ).length;
    const allLessonsDone = completedCount === WORLD1_LESSONS.length;
    const reviewResult = progress.worldReviews[1];

    return (
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
        <button
          type="button"
          onClick={() => onSelectWorld(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B1727]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All worlds</span>
        </button>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              World 1
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0B1727]">
              {world.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{world.subtitle}</p>
          </div>

          <div className="sq-card rounded-2xl px-5 py-3.5 text-right shrink-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Progress
            </p>
            <p className="mt-0.5 font-display text-2xl font-bold text-[#0B1727] font-mono-num">
              {completedCount}/10
            </p>
          </div>
        </div>

        <div className="relative mt-8 space-y-4">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[23px] top-8 w-0.5 bg-[#CFE8E2]"
          />

          {WORLD1_LESSONS.map((lesson, idx) => {
            const record = progress.completedLessons[lesson.id];
            const isCompleted = Boolean(record);
            const prevDone =
              idx === 0 || Boolean(progress.completedLessons[WORLD1_LESSONS[idx - 1].id]);
            const isCurrent = !isCompleted && prevDone;
            const isUnlocked = isCompleted || isCurrent;

            return (
              <div key={lesson.id} className="relative flex items-center gap-4">
                <div
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 font-mono-num text-sm font-bold ${
                    isCompleted
                      ? 'border-[#10B981] bg-[#ECFDF5] text-[#059669]'
                      : isCurrent
                        ? 'border-[#0D7C66] bg-white text-[#0D7C66] ring-4 ring-[#CCFBF1]'
                        : 'border-[#E2DFD5] bg-[#F4F1EA] text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5 stroke-[2.5]" />
                  ) : isCurrent ? (
                    <span>{lesson.order}</span>
                  ) : (
                    <Lock className="h-4 w-4" />
                  )}
                </div>

                <button
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => onStartLesson(lesson.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all ${
                    isCurrent
                      ? 'border-[#0D7C66] bg-white shadow-sm ring-1 ring-[#0D7C66]/20 hover:bg-[#F7FCFA]'
                      : isCompleted
                        ? 'border-[#E6E4DC] bg-white hover:border-[#0D7C66]/50'
                        : 'cursor-not-allowed border-[#ECEAE2] bg-[#F7F5EF] opacity-70'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-base font-bold text-[#0B1727]">
                        {lesson.order}. {lesson.title}
                      </span>
                      {isCurrent && (
                        <span className="rounded-md bg-[#CCFBF1] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0F766E]">
                          Up next
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {isUnlocked
                        ? lesson.questionHook
                        : 'Finish the previous lesson to unlock'}
                    </p>
                  </div>

                  {isUnlocked && (
                    <div className="shrink-0 text-right">
                      <div className="flex items-center justify-end gap-2 text-xs text-slate-500 font-mono-num">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {lesson.durationMinutes} min
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-0.5 font-semibold text-[#0284C7]">
                          <Zap className="h-3 w-3" />+{lesson.xpReward} XP
                        </span>
                      </div>
                      {isCompleted && (
                        <p className="mt-1 text-xs font-bold text-[#059669] font-mono-num">
                          Quiz {record.quizScore}%
                        </p>
                      )}
                    </div>
                  )}
                </button>
              </div>
            );
          })}

          {/* Level Review Gate */}
          <div className="relative flex items-center gap-4 pt-2">
            <div
              className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 ${
                reviewResult?.passed
                  ? 'border-[#F59E0B] bg-[#FEF3C7] text-[#B45309]'
                  : allLessonsDone
                    ? 'border-[#0D7C66] bg-[#0D7C66] text-white ring-4 ring-[#CCFBF1]'
                    : 'border-[#E2DFD5] bg-[#F4F1EA] text-slate-400'
              }`}
            >
              <Trophy className="h-5 w-5" />
            </div>

            <button
              type="button"
              disabled={!allLessonsDone}
              onClick={onStartReview}
              className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all ${
                allLessonsDone
                  ? 'border-[#F59E0B] bg-[#FFFDF2] shadow-sm hover:bg-[#FFF9DB]'
                  : 'cursor-not-allowed border-[#FDE68A]/70 bg-[#FFFDF5] opacity-80'
              }`}
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                  Level Review · The Gate to World 2
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-[#0B1727]">
                  World 1 Knowledge Assessment
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {reviewResult
                    ? `Best score: ${reviewResult.scorePercent}% (${reviewResult.passed ? 'Passed — World 2 Unlocked' : 'Need 60%+ to unlock World 2'})`
                    : allLessonsDone
                      ? '5 practical questions · Score 60%+ to unlock World 2 (+100 XP)'
                      : 'Complete all 10 lessons to open the review.'}
                </p>
              </div>
              {allLessonsDone && (
                <span className="shrink-0 rounded-xl bg-[#0D7C66] px-4 py-2 text-xs font-semibold text-white">
                  {reviewResult ? 'Retake Review' : 'Start Review'}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (selectedWorldId !== null) {
    const world = WORLDS.find((w) => w.id === selectedWorldId);
    if (world) {
      const unlocked = progress.unlockedWorlds.includes(world.id);
      return (
        <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
          <button
            type="button"
            onClick={() => onSelectWorld(null)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B1727]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All worlds</span>
          </button>

          <div className="sq-card mt-5 rounded-3xl p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D7C66]">
              World {world.id} · {unlocked ? 'Unlocked' : 'Locked'}
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold text-[#0B1727]">
              {world.title}
            </h1>
            <p className="mt-2 text-sm text-slate-600">{world.subtitle}</p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {world.topics.map((topic, i) => (
                <div
                  key={topic}
                  className="flex items-center gap-3 rounded-2xl border border-[#E6E4DC] bg-[#FAF9F5] px-4 py-3 text-sm"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#0D7C66] border border-[#E6E4DC] font-mono-num">
                    {i + 1}
                  </span>
                  <span className="font-medium text-[#0B1727]">{topic}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#DCEBFF] bg-[#F0F7FF] p-4 text-sm text-[#0B1727]">
              <p className="font-semibold">
                {unlocked
                  ? 'You unlocked this world by passing World 1!'
                  : 'Pass the previous world’s Knowledge Assessment (60%+) to unlock this world.'}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Interactive lessons for Worlds 2–8 plug directly into this progression engine. While World 1 is live in full, you can experiment with chart & valuation tools in the Visual Lab and Simulator right now.
              </p>
            </div>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
          The StockQuest Map
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1727] sm:text-4xl">
          Eight worlds, one analyst
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm text-slate-600 sm:text-base">
          Each world ends with a review. Score 60%+ to unlock the next — mastery is the only key.
        </p>
      </div>

      <div className="relative mx-auto mt-10 max-w-4xl">
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-1/2 top-8 bottom-8 w-0.5 -translate-x-1/2 bg-[#A7DDD2]"
        />

        <div className="space-y-6">
          {WORLDS.map((world, idx) => {
            const isUnlocked = progress.unlockedWorlds.includes(world.id);
            const isLeft = idx % 2 === 0;
            const completedInWorld1 =
              world.id === 1
                ? WORLD1_LESSONS.filter((l) => Boolean(progress.completedLessons[l.id])).length
                : 0;
            const reviewPassed = Boolean(progress.worldReviews[world.id]?.passed);

            const cardContent = (
              <button
                type="button"
                onClick={() => onSelectWorld(world.id)}
                className={`w-full rounded-2xl border p-5 text-left transition-all ${
                  isUnlocked
                    ? 'border-[#0D7C66]/40 bg-white shadow-sm hover:border-[#0D7C66] hover:shadow-md'
                    : 'border-[#E6E4DC] bg-[#F7F5EF] hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isUnlocked ? 'text-[#0284C7]' : 'text-slate-400'
                    }`}
                  >
                    World {world.id}
                  </span>
                  {world.id === 1 && (
                    <span className="text-xs font-semibold text-[#0D7C66] font-mono-num">
                      {completedInWorld1}/10 lessons
                    </span>
                  )}
                </div>
                <h2 className="mt-1 font-display text-lg font-bold text-[#0B1727]">
                  {world.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {world.id === 1
                    ? reviewPassed
                      ? 'Completed & Review passed'
                      : `${completedInWorld1}/10 lessons · Review pending`
                    : isUnlocked
                      ? 'Unlocked — view syllabus preview'
                      : `Pass World ${world.id - 1}'s review (60%+) to unlock`}
                </p>
              </button>
            );

            return (
              <div
                key={world.id}
                className="relative grid grid-cols-1 items-center gap-4 md:grid-cols-11"
              >
                <div className="md:col-span-5">
                  {isLeft ? cardContent : <div className="hidden md:block" />}
                </div>

                <div className="hidden md:flex md:col-span-1 justify-center">
                  <button
                    type="button"
                    onClick={() => onSelectWorld(world.id)}
                    aria-label={`Open World ${world.id}: ${world.title}`}
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 font-display text-base font-bold transition-transform hover:scale-105 ${
                      isUnlocked
                        ? 'border-[#0D7C66] bg-white text-[#0D7C66] ring-4 ring-[#CCFBF1]'
                        : 'border-[#E2DFD5] bg-[#F4F1EA] text-slate-400'
                    }`}
                  >
                    {isUnlocked ? (
                      reviewPassed ? (
                        <Sparkles className="h-5 w-5 text-[#0D7C66]" />
                      ) : (
                        world.id
                      )
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="md:col-span-5">
                  {!isLeft ? cardContent : <div className="hidden md:block" />}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-md rounded-2xl border border-[#DCEBFF] bg-[#F0F7FF] px-5 py-3 text-center text-xs font-medium text-[#0B1727]">
          All 8 worlds follow one clear progression path — master each review to advance.
        </div>
      </div>
    </div>
  );
}
