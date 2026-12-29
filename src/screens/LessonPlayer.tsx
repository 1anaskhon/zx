import { useMemo, useState } from 'react';
import { CodeBlock } from '../components/exercise';
import { MascotBubble } from '../components/mascot';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Pill } from '../components/ui/Pill';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Sheet } from '../components/ui/Sheet';
import { getLessonContext, getLessonExercises, getLessonTeach, pick } from '../content';
import { EXERCISE_REGISTRY, getModelAnswer, type ExerciseResult } from '../engine';
import type { Exercise } from '../engine/types';
import { useI18n } from '../i18n';
import { cn } from '../lib/cn';
import { recordLesson, recordPractice, type LessonReward, type PracticeReward } from '../state/progress';
import { recordLessonAttempt } from '../state/analytics';

export interface LessonPlayerProps {
  /** Lesson to play. Leave out when `practice` is given. */
  lessonId?: string;
  /** Practice exercises. When set, the player runs a review session instead of a lesson. */
  practice?: Exercise[];
  /** Open another lesson (used by "Next lesson" on the result screen). */
  onOpenLesson: (lessonId: string) => void;
  /** Close the player and return to the previous screen. */
  onExit: () => void;
}

type Phase = 'intro' | 'answering' | 'feedback' | 'complete';

/**
 * Full-screen exercise player: one exercise at a time, instant feedback, then a
 * result screen. It plays a lesson (saving progress and paying XP and tanga on
 * the first completion) or a practice session (small reward per correct answer).
 */
export function LessonPlayer({ lessonId, practice, onOpenLesson, onExit }: LessonPlayerProps) {
  const { t, lang } = useI18n();
  const isPractice = practice !== undefined;
  const context = useMemo(() => (lessonId ? getLessonContext(lessonId) : null), [lessonId]);
  const exercises = useMemo(
    () => (isPractice ? (practice ?? []) : lessonId ? getLessonExercises(lessonId) : []),
    [isPractice, practice, lessonId],
  );

  const [index, setIndex] = useState(0);
  const [hintStep, setHintStep] = useState(0);
  const teach = useMemo(() => (lessonId && !isPractice ? getLessonTeach(lessonId) : null), [lessonId, isPractice]);
  const [phase, setPhase] = useState<Phase>(() => (teach ? 'intro' : 'answering'));

  const [results, setResults] = useState<ExerciseResult[]>([]);
  const [lastResult, setLastResult] = useState<ExerciseResult | null>(null);
  const [reward, setReward] = useState<LessonReward | null>(null);
  const [practiceReward, setPracticeReward] = useState<PracticeReward | null>(null);
  const [exitOpen, setExitOpen] = useState(false);

  if ((!context && !isPractice) || exercises.length === 0) {
    return (
      <div className="app-backdrop flex min-h-dvh flex-col items-center justify-center px-4">
        <Card tone="raised" className="w-full max-w-md text-center">
          <p className="text-[15px] leading-relaxed font-semibold text-ink-soft">{t.lesson.notFound}</p>
          <Button fullWidth size="lg" className="mt-4" onClick={onExit}>
            {t.lesson.backToPath}
          </Button>
        </Card>
      </div>
    );
  }

  const total = exercises.length;
  const exercise = exercises[index];
  const exerciseHints = exercise.hints && exercise.hints.length > 0 ? exercise.hints : exercise.hint ? [exercise.hint] : [];
  const correctCount = results.filter((result) => result.correct).length;
  const nextLesson = context
    ? (context.unit.lessons.find((lesson) => lesson.index === context.lesson.index + 1) ?? null)
    : null;
  const lessonTitle = context ? pick(context.lesson.title, lang) : '';
  const unitLabel = context ? t.learn.unitLabel(context.unit.index) : '';
  const headerLabel = isPractice ? t.practice.sessionLabel : `${unitLabel} · ${lessonTitle}`;

  const handleAnswer = (result: ExerciseResult) => {
    if (phase !== 'answering') return;
    if (hintStep > 0) result = { ...result, neededHelp: true };
    setResults((previous) => [...previous, result]);
    setLastResult(result);
    setPhase('feedback');
  };

  const handleContinue = () => {
    if (index < total - 1) {
      setIndex(index + 1);
      setHintStep(0);
      setPhase('answering');
      setLastResult(null);
      window.scrollTo({ top: 0 });
      return;
    }
    if (isPractice) {
      setPracticeReward(recordPractice(correctCount));
    } else if (lessonId !== undefined) {
      setReward(recordLesson(lessonId, correctCount, total));
      recordLessonAttempt(lessonId, correctCount, total);
    }
    setPhase('complete');
    window.scrollTo({ top: 0 });
  };

  /* ------------------------------------------------------------ result screen */
  if (phase === 'complete') {
    const firstCompletion = reward?.firstCompletion ?? false;
    const xpEarned = isPractice ? (practiceReward?.xpEarned ?? 0) : (reward?.xpEarned ?? 0);
    const tangaEarned = isPractice ? (practiceReward?.tangaEarned ?? 0) : (reward?.tangaEarned ?? 0);
    const streak = isPractice ? 0 : (reward?.streak ?? 0);
    const freezeUsed = !isPractice && (reward?.freezeUsed ?? false);
    const perfect = correctCount === total;
    const message = isPractice
      ? perfect
        ? t.mascot.lessonPerfect
        : t.mascot.practiceDone
      : !nextLesson && firstCompletion
        ? t.mascot.unitComplete
        : perfect
          ? t.mascot.lessonPerfect
          : t.mascot.lessonDone;

    return (
      <div className="app-backdrop min-h-dvh">
        <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pt-3 pb-8">
          <header className="flex items-center gap-3">
            <Button variant="icon" size="sm" onClick={onExit} aria-label={t.lesson.exit} title={t.lesson.exit}>
              <Icon name="close" size={18} />
            </Button>
            <ProgressBar className="flex-1" value={total} max={total} label={t.lesson.progressAria(total, total)} />
            <span className="min-w-[3.25rem] text-right text-sm font-extrabold text-ink-soft tabular-nums" aria-hidden="true">
              {total}/{total}
            </span>
          </header>

          <h1 className="mt-6 text-center text-2xl font-extrabold tracking-tight text-balance text-ink">
            {isPractice ? t.practice.completeTitle : t.lesson.completeTitle}
          </h1>
          <MascotBubble message={message} state="celebrating" size={140} layout="column" className="mt-4" />

          <Card tone="raised" className="mt-5 text-center">
            <p className="truncate text-[0.68rem] font-extrabold tracking-[0.14em] text-muted uppercase">
              {headerLabel}
            </p>
            <p className="mt-2 font-mono text-4xl leading-none font-extrabold">
              <span className="text-melon">{correctCount}</span>
              <span className="text-muted"> / {total}</span>
            </p>
            <p className="mt-1.5 text-sm font-semibold text-ink-soft">{t.lesson.correctLabel}</p>
            {isPractice || firstCompletion ? (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                {xpEarned > 0 ? (
                  <Pill tone="gold" icon={<Icon name="sparkles" size={13} />}>
                    {t.lesson.completeXp(xpEarned)}
                  </Pill>
                ) : null}
                {tangaEarned > 0 ? (
                  <Pill tone="gold" icon={<Icon name="coin" size={13} />}>
                    {t.lesson.completeTanga(tangaEarned)}
                  </Pill>
                ) : null}
              </div>
            ) : (
              <p className="mt-3 text-sm leading-snug text-ink-soft">{t.lesson.replayNote}</p>
            )}
            {streak > 0 ? (
              <p className="mt-3 flex items-center justify-center gap-1.5 text-sm font-bold text-ink-soft">
                <span aria-hidden="true" className="text-melon">
                  <Icon name="flame" size={15} />
                </span>
                {t.lesson.streakNote(streak)}
              </p>
            ) : null}
            {freezeUsed ? (
              <p className="mt-1.5 text-sm leading-snug font-semibold text-primary">{t.lesson.freezeUsedNote}</p>
            ) : null}
          </Card>

          <div className="mt-6 flex flex-col gap-2.5">
            {nextLesson ? (
              <Button size="lg" fullWidth onClick={() => onOpenLesson(nextLesson.id)}>
                {t.lesson.nextLesson}
                <Icon name="arrowRight" size={20} />
              </Button>
            ) : null}
            <Button
              variant={isPractice ? 'primary' : nextLesson ? 'secondary' : 'primary'}
              size="lg"
              fullWidth
              onClick={onExit}
            >
              {isPractice ? t.practice.back : t.lesson.backToPath}
            </Button>
          </div>
          {!isPractice && !nextLesson ? (
            <p className="mt-4 text-center text-sm leading-snug text-ink-soft">{t.lesson.unitFinishedNote}</p>
          ) : null}
        </div>
      </div>
    );
  }

  if (phase === 'intro' && teach) {
    return (
      <div className="app-backdrop min-h-dvh">
        <div className="mx-auto w-full max-w-2xl px-4 pt-3 pb-8">
          <header className="flex items-center gap-3">
            <Button variant="icon" size="sm" onClick={onExit} aria-label={t.lesson.exit} title={t.lesson.exit}>
              <Icon name="close" size={18} />
            </Button>
            <p className="truncate text-[0.68rem] font-extrabold tracking-[0.14em] text-muted uppercase">
              {headerLabel}
            </p>
          </header>

          <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">{t.lesson.teachTitle}</h1>

          <Card tone="raised" className="mt-4">
            <p className="text-[0.68rem] font-extrabold tracking-[0.14em] text-muted uppercase">{t.lesson.teachGoalLabel}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed font-semibold text-ink">{pick(teach.goal, lang)}</p>
          </Card>

          <h2 className="mt-6 text-lg font-extrabold tracking-tight text-ink">{t.lesson.teachSectionsTitle}</h2>
          <div className="mt-3 flex flex-col gap-4">
            {teach.sections.map((section, i) => (
              <Card key={i} tone="raised">
                <h3 className="text-base font-extrabold tracking-tight text-ink">{pick(section.title, lang)}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{pick(section.body, lang)}</p>
                {section.code ? (
                  <div className="mt-3">
                    <CodeBlock code={section.code} label={pick(section.title, lang)} />
                    {section.output ? (
                      <p className="mt-2 text-sm leading-snug text-ink-soft">
                        <span className="font-bold text-ink">{t.lesson.teachExampleOutput}</span>{' '}
                        <span className="font-mono whitespace-pre-wrap">{section.output}</span>
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </Card>
            ))}
          </div>

          {teach.pitfalls.length > 0 ? (
            <>
              <h2 className="mt-6 text-lg font-extrabold tracking-tight text-ink">{t.lesson.teachPitfallsTitle}</h2>
              <div className="mt-3 flex flex-col gap-4">
                {teach.pitfalls.map((p, i) => (
                  <Card key={i} tone="raised">
                    <h3 className="text-base font-extrabold tracking-tight text-ink">{pick(p.title, lang)}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{pick(p.body, lang)}</p>
                    {p.badCode ? (
                      <div className="mt-3">
                        <p className="text-sm font-bold text-wrong">{t.lesson.teachBad}</p>
                        <CodeBlock code={p.badCode} className="mt-1" />
                      </div>
                    ) : null}
                    {p.goodCode ? (
                      <div className="mt-2.5">
                        <p className="text-sm font-bold text-melon">{t.lesson.teachGood}</p>
                        <CodeBlock code={p.goodCode} className="mt-1" />
                      </div>
                    ) : null}
                  </Card>
                ))}
              </div>
            </>
          ) : null}

          <div className="mt-6 flex flex-col gap-2.5">
            <Button size="lg" fullWidth onClick={() => setPhase('answering')}>
              {t.lesson.teachStart}
              <Icon name="arrowRight" size={20} />
            </Button>
            <Button variant="secondary" size="lg" fullWidth onClick={() => setPhase('answering')}>
              {t.lesson.teachSkip}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  /* ---------------------------------------------------------------- answering */
  const Renderer = EXERCISE_REGISTRY[exercise.type].component;
  const model = lastResult !== null && !lastResult.correct ? getModelAnswer(exercise, lang) : null;

  return (
    <div className="app-backdrop min-h-dvh">
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pt-3">
        <header className="sticky top-0 z-10 -mx-4 border-b border-line bg-bg/90 px-4 pt-3 pb-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <Button
              variant="icon"
              size="sm"
              onClick={() => setExitOpen(true)}
              aria-label={t.lesson.exit}
              title={t.lesson.exit}
            >
              <Icon name="close" size={18} />
            </Button>
            <ProgressBar
              className="flex-1"
              value={results.length}
              max={total}
              label={t.lesson.progressAria(index + 1, total)}
            />
            <span className="min-w-[3.25rem] text-right text-sm font-extrabold text-ink-soft tabular-nums" aria-hidden="true">
              {index + 1}/{total}
            </span>
          </div>
          <p className="mt-2 truncate text-[0.68rem] font-extrabold tracking-[0.14em] text-muted uppercase">
            {headerLabel}
          </p>
        </header>

        <main className="flex-1 pt-5">
          <h1 id="exercise-prompt" className="text-xl font-extrabold tracking-tight text-balance text-ink sm:text-2xl">
            {pick(exercise.prompt, lang)}
          </h1>

          <div key={exercise.id} className="mt-4 animate-rise">
            <Renderer exercise={exercise} locked={phase === 'feedback'} onAnswer={handleAnswer} />
          </div>

          {phase === 'answering' && exerciseHints.length > 0 ? (
            <div className="mt-4 flex flex-col gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setHintStep((s) => Math.min(exerciseHints.length, s + 1))}
                disabled={hintStep >= exerciseHints.length}
              >
                <Icon name="info" size={16} />
                {hintStep === 0 ? t.lesson.hintButton : t.lesson.nextHint}
              </Button>
              {hintStep > 0 ? (
                <div className="rounded-2xl border-2 border-gold-400/40 bg-gold-100/40 p-3.5 text-sm leading-snug text-ink">
                  <p className="font-bold text-ink">{t.lesson.hintLabel}</p>
                  <p className="mt-1">{pick(exerciseHints[hintStep - 1], lang)}</p>
                </div>
              ) : null}
            </div>
          ) : null}

          {phase === 'feedback' && lastResult !== null ? (
            <section
              aria-live="polite"
              className={cn(
                'mt-6 rounded-3xl border-2 p-4 animate-rise',
                lastResult.correct ? 'border-melon/50 bg-melon-soft' : 'border-wrong/50 bg-wrong-soft',
              )}
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-8 shrink-0 items-center justify-center rounded-full text-white',
                    lastResult.correct ? 'bg-melon' : 'bg-wrong',
                  )}
                >
                  <Icon name={lastResult.correct ? 'check' : 'close'} size={18} strokeWidth={3} />
                </span>
                <h2 className={cn('text-lg font-extrabold tracking-tight', lastResult.correct ? 'text-melon' : 'text-wrong')}>
                  {lastResult.correct
                    ? t.lesson.cheers[index % t.lesson.cheers.length]
                    : t.lesson.wrongTitle}
                </h2>
              </div>

              {!lastResult.correct && model !== null ? (
                <div className="mt-3">
                  <p className="text-sm font-bold text-ink">{t.lesson.answerLabel}</p>
                  {model.code ? (
                    <CodeBlock code={model.text} className="mt-1.5" />
                  ) : (
                    <p className="mt-1 text-[15px] font-semibold text-ink">{model.text}</p>
                  )}
                  {exercise.hint ? (
                    <p className="mt-2.5 text-sm leading-snug text-ink-soft">
                      <span className="font-bold text-ink">{t.lesson.hintLabel}</span> {pick(exercise.hint, lang)}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {lastResult.correct && lastResult.neededHelp ? (
                <p className="mt-2 text-sm leading-snug text-ink-soft">{t.lesson.reviewNote}</p>
              ) : null}
            </section>
          ) : null}
        </main>

        {phase === 'feedback' ? (
          <footer className="safe-bottom sticky bottom-0 z-10 -mx-4 mt-6 border-t border-line bg-bg/95 px-4 pt-3 backdrop-blur">
            <Button fullWidth size="lg" onClick={handleContinue}>
              {index === total - 1 ? t.lesson.finishButton : t.common.continue}
              <Icon name="arrowRight" size={20} />
            </Button>
          </footer>
        ) : null}
      </div>

      <Sheet open={exitOpen} onClose={() => setExitOpen(false)} title={t.lesson.exitTitle}>
        <p className="text-[15px] leading-relaxed text-ink-soft">{t.lesson.exitText}</p>
        <Button fullWidth size="lg" className="mt-4" onClick={() => setExitOpen(false)}>
          {t.lesson.exitStay}
        </Button>
        <Button variant="secondary" fullWidth className="mt-2.5" onClick={onExit}>
          {t.lesson.exitLeave}
        </Button>
      </Sheet>
    </div>
  );
}
