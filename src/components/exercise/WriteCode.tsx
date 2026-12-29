import { useState } from 'react';
import { runTests, type PyRunError, type PyTestResult } from '../../engine/python';
import type { ExerciseRendererProps, WriteCodeExercise } from '../../engine/types';
import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { CodeEditor } from './CodeEditor';

interface Outcome {
  ok: boolean;
  error?: PyRunError;
  results: PyTestResult[];
}

/** 7. Write a short program from scratch; the lesson runner checks it against tests. */
export function WriteCodeRenderer({ exercise, locked, onAnswer }: ExerciseRendererProps<WriteCodeExercise>) {
  const { t } = useI18n();
  const [code, setCode] = useState(exercise.starterCode);
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  const submit = () => {
    if (locked || code.trim() === '') return;
    const run = runTests(code, exercise.tests, exercise.stdin);
    const result: Outcome = { ok: run.ok, error: run.error, results: run.results };
    setOutcome(result);
    const passed = run.ok && run.results.length > 0 && run.results.every((test) => test.passed);
    onAnswer({ exerciseId: exercise.id, correct: passed, neededHelp: false });
  };

  const passedCount = outcome?.results.filter((test) => test.passed).length ?? 0;
  const allPassed = outcome !== null && outcome.ok && passedCount === outcome.results.length;

  return (
    <div className="flex flex-col gap-4">
      {exercise.stdin !== undefined ? (
        <p className="text-sm font-semibold text-ink-soft">{t.lesson.stdinLabel(exercise.stdin)}</p>
      ) : null}
      <CodeEditor value={code} onChange={setCode} readOnly={locked} />

      {outcome && !outcome.ok && outcome.error ? (
        <p role="status" className="rounded-2xl bg-wrong-soft px-3.5 py-2.5 font-mono text-sm leading-snug text-wrong">
          {t.lesson.pythonError(outcome.error.line, outcome.error.name, outcome.error.message)}
        </p>
      ) : null}
      {outcome && outcome.ok ? (
        <p role="status" className={cn('text-sm font-bold', allPassed ? 'text-melon' : 'text-wrong')}>
          {t.lesson.testsSummary(passedCount, outcome.results.length)}
        </p>
      ) : null}

      <Button fullWidth size="lg" onClick={submit} disabled={locked || code.trim() === ''}>
        {t.lesson.check}
      </Button>
    </div>
  );
}
