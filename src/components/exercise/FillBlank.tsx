import { useMemo, useState } from 'react';
import { checkFillBlank, hashString, seededShuffle } from '../../engine/check';
import type { ExerciseRendererProps, FillBlankExercise } from '../../engine/types';
import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';

/** 2. Fill the gap in a code line from a word bank. */
export function FillBlankRenderer({ exercise, locked, onAnswer }: ExerciseRendererProps<FillBlankExercise>) {
  const { t } = useI18n();
  const [value, setValue] = useState<string | null>(null);
  const bank = useMemo(() => seededShuffle(exercise.bank, hashString(`${exercise.id}:bank`)), [exercise]);
  const [before, after] = exercise.parts;
  const correct = locked && checkFillBlank(exercise, value);

  const submit = () => {
    if (locked || value === null) return;
    onAnswer({ exerciseId: exercise.id, correct: checkFillBlank(exercise, value), neededHelp: false });
  };

  return (
    <div className="flex flex-col gap-4">
      <pre
        className={cn(
          'overflow-x-auto rounded-2xl border-2 bg-lapis-900 px-4 py-3.5 font-mono text-[0.95rem] leading-[1.9] whitespace-pre-wrap text-cream-50',
          locked ? (correct ? 'border-melon-400' : 'border-wrong') : 'border-lapis-700',
        )}
      >
        <code>
          {before}
          <button
            type="button"
            disabled={locked || value === null}
            onClick={() => setValue(null)}
            aria-label={value === null ? t.lesson.blankAria : t.lesson.blankClearAria}
            className={cn(
              'mx-0.5 inline-flex min-h-8 min-w-[5.5rem] items-center justify-center rounded-lg border-2 border-dashed px-2 py-0.5 align-middle font-mono text-[0.95rem] leading-tight',
              value === null
                ? 'border-gold-400/80 bg-lapis-800 text-gold-300'
                : 'border-solid border-gold-400 bg-lapis-700 text-gold-100',
              !locked && value !== null && 'cursor-pointer hover:bg-lapis-600',
            )}
          >
            {value ?? '?'}
          </button>
          {after}
        </code>
      </pre>

      <div role="group" aria-label={t.lesson.wordBankLabel} className="flex flex-wrap gap-2">
        {bank.map((word) => {
          const used = value === word;
          return (
            <button
              key={word}
              type="button"
              disabled={locked}
              aria-pressed={used}
              onClick={() => setValue(used ? null : word)}
              className={cn(
                'min-h-11 rounded-xl border-2 px-3.5 font-mono text-[0.95rem] font-semibold transition-colors disabled:cursor-not-allowed',
                used
                  ? 'border-primary bg-primary-soft text-primary'
                  : 'border-line bg-surface text-ink shadow-[0_3px_0_0_var(--sw-line-edge)] hover:bg-surface-2',
                locked && !used && 'opacity-60',
              )}
            >
              {word}
            </button>
          );
        })}
      </div>

      <Button fullWidth size="lg" onClick={submit} disabled={locked || value === null}>
        {t.lesson.check}
      </Button>
    </div>
  );
}
