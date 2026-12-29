import { useId, useState } from 'react';
import { checkPredictOutput } from '../../engine/check';
import type { ExerciseRendererProps, PredictOutputExercise } from '../../engine/types';
import { useI18n } from '../../i18n';
import { Button } from '../ui/Button';
import { CodeBlock } from './CodeBlock';

/** 5. Predict what a snippet prints. */
export function PredictOutputRenderer({ exercise, locked, onAnswer }: ExerciseRendererProps<PredictOutputExercise>) {
  const { t } = useI18n();
  const [answer, setAnswer] = useState('');
  const inputId = useId();
  const trimmed = answer.trim();

  const submit = () => {
    if (locked || trimmed === '') return;
    onAnswer({ exerciseId: exercise.id, correct: checkPredictOutput(exercise, answer), neededHelp: false });
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <CodeBlock code={exercise.code} label={t.lesson.codeLabel} />
        {exercise.stdin !== undefined ? (
          <p className="mt-2 text-sm font-semibold text-ink-soft">{t.lesson.stdinLabel(exercise.stdin)}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor={inputId} className="block text-sm font-bold text-ink-soft">
          {t.lesson.predictLabel}
        </label>
        <input
          id={inputId}
          type="text"
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          readOnly={locked}
          onKeyDown={(event) => {
            if (event.key === 'Enter') submit();
          }}
          placeholder={t.lesson.predictPlaceholder}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          className="mt-1.5 h-13 w-full rounded-2xl border-2 border-line bg-surface px-4 font-mono text-base text-ink placeholder:font-sans placeholder:text-muted focus:border-primary"
        />
      </div>

      <Button fullWidth size="lg" onClick={submit} disabled={locked || trimmed === ''}>
        {t.lesson.check}
      </Button>
    </div>
  );
}
