import { useMemo, useState } from 'react';
import { checkOrderLines, shuffledLineOrder } from '../../engine/check';
import type { ExerciseRendererProps, OrderLinesExercise } from '../../engine/types';
import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';

/** 3. Put shuffled code lines in the right order. */
export function OrderLinesRenderer({ exercise, locked, onAnswer }: ExerciseRendererProps<OrderLinesExercise>) {
  const { t } = useI18n();
  const [placed, setPlaced] = useState<number[]>([]);
  const shuffled = useMemo(() => shuffledLineOrder(exercise), [exercise]);
  const remaining = shuffled.filter((i) => !placed.includes(i));
  const ready = placed.length === exercise.lines.length;

  const submit = () => {
    if (locked || !ready) return;
    onAnswer({ exerciseId: exercise.id, correct: checkOrderLines(exercise, placed), neededHelp: false });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border-2 border-dashed border-line bg-surface-2 p-2.5">
        {placed.length === 0 ? (
          <p className="px-2 py-5 text-center text-sm font-semibold text-muted">{t.lesson.orderEmpty}</p>
        ) : (
          <ol className="flex list-none flex-col gap-1.5 p-0">
            {placed.map((lineIndex, pos) => {
              const right = lineIndex === exercise.correctOrder[pos];
              return (
                <li key={lineIndex}>
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => setPlaced(placed.filter((value) => value !== lineIndex))}
                    aria-label={locked ? undefined : t.lesson.removeLineAria(exercise.lines[lineIndex])}
                    className={cn(
                      'w-full rounded-xl border-2 px-3 py-2 text-left font-mono text-[0.92rem] leading-snug whitespace-pre-wrap text-ink',
                      locked
                        ? right
                          ? 'border-melon bg-melon-soft'
                          : 'border-wrong bg-wrong-soft'
                        : 'cursor-pointer border-line bg-surface hover:border-primary/60',
                    )}
                  >
                    {exercise.lines[lineIndex]}
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {remaining.length > 0 ? (
        <ul className="flex list-none flex-col gap-2 p-0">
          {remaining.map((lineIndex) => (
            <li key={lineIndex}>
              <button
                type="button"
                disabled={locked}
                onClick={() => setPlaced([...placed, lineIndex])}
                aria-label={t.lesson.addLineAria(exercise.lines[lineIndex])}
                className="w-full cursor-pointer rounded-xl border-2 border-line bg-surface px-3 py-2 text-left font-mono text-[0.92rem] leading-snug whitespace-pre-wrap text-ink shadow-[0_3px_0_0_var(--sw-line-edge)] hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {exercise.lines[lineIndex]}
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <Button fullWidth size="lg" onClick={submit} disabled={locked || !ready}>
        {t.lesson.check}
      </Button>
    </div>
  );
}
