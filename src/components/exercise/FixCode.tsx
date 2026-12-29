import { useState } from 'react';
import { checkFixCode } from '../../engine/check';
import type { ExerciseRendererProps, FixCodeExercise } from '../../engine/types';
import { useI18n } from '../../i18n';
import { Button } from '../ui/Button';
import { CodeEditor } from './CodeEditor';

/** 6. Fix the bug in a snippet. */
export function FixCodeRenderer({ exercise, locked, onAnswer }: ExerciseRendererProps<FixCodeExercise>) {
  const { t } = useI18n();
  const [code, setCode] = useState(exercise.brokenCode);

  const submit = () => {
    if (locked || code.trim() === '') return;
    onAnswer({ exerciseId: exercise.id, correct: checkFixCode(exercise, code), neededHelp: false });
  };

  return (
    <div className="flex flex-col gap-4">
      {exercise.stdin !== undefined ? (
        <p className="text-sm font-semibold text-ink-soft">{t.lesson.stdinLabel(exercise.stdin)}</p>
      ) : null}
      <CodeEditor value={code} onChange={setCode} readOnly={locked} />
      <Button fullWidth size="lg" onClick={submit} disabled={locked || code.trim() === ''}>
        {t.lesson.check}
      </Button>
    </div>
  );
}
