import { useState } from 'react';
import { pick } from '../../content/types';
import { checkChoose } from '../../engine/check';
import type { ChooseExercise, ExerciseRendererProps } from '../../engine/types';
import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/** 1. Pick the right answer from a list. */
export function ChooseRenderer({ exercise, locked, onAnswer }: ExerciseRendererProps<ChooseExercise>) {
  const { t, lang } = useI18n();
  const [picked, setPicked] = useState<string | null>(null);
  const correctId = exercise.correctOptionId;

  const submit = () => {
    if (locked || picked === null) return;
    onAnswer({ exerciseId: exercise.id, correct: checkChoose(exercise, picked), neededHelp: false });
  };

  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-labelledby="exercise-prompt" className="flex flex-col gap-2.5">
        {exercise.options.map((option, i) => {
          const selected = picked === option.id;
          const isCorrect = locked && option.id === correctId;
          const isWrongPick = locked && selected && option.id !== correctId;
          return (
            <button
              key={option.id}
              type="button"
              disabled={locked}
              aria-pressed={selected}
              onClick={() => setPicked(option.id)}
              className={cn(
                'flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 px-3.5 py-3 text-left transition-colors',
                !locked && 'cursor-pointer',
                !locked && !selected && 'border-line bg-surface text-ink hover:border-primary/60 hover:bg-primary-soft/40',
                !locked && selected && 'border-primary bg-primary-soft text-ink',
                isCorrect && 'border-melon bg-melon-soft text-ink',
                isWrongPick && 'border-wrong bg-wrong-soft text-ink',
                locked && !isCorrect && !isWrongPick && 'border-line bg-surface text-ink-soft opacity-70',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold',
                  isCorrect
                    ? 'bg-melon text-white'
                    : isWrongPick
                      ? 'bg-wrong text-white'
                      : selected
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-2 text-ink-soft',
                )}
              >
                {LETTERS[i] ?? i + 1}
              </span>
              <span
                className={cn(
                  'min-w-0 flex-1 text-[15px] leading-snug font-semibold break-words',
                  option.code && 'font-mono text-[0.95rem]',
                )}
              >
                {pick(option.text, lang)}
              </span>
              {isCorrect ? <Icon name="check" size={20} strokeWidth={3} className="shrink-0 text-melon" /> : null}
              {isWrongPick ? <Icon name="close" size={18} strokeWidth={3} className="shrink-0 text-wrong" /> : null}
            </button>
          );
        })}
      </div>
      <Button fullWidth size="lg" onClick={submit} disabled={locked || picked === null}>
        {t.lesson.check}
      </Button>
    </div>
  );
}
