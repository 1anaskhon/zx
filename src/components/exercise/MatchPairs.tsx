import { useEffect, useMemo, useRef, useState } from 'react';
import { hashString, seededShuffle } from '../../engine/check';
import type { ExerciseRendererProps, MatchPairsExercise } from '../../engine/types';
import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import { Icon } from '../ui/Icon';

type Side = 'left' | 'right';

/** 4. Match pairs. One tap selects, the next tap on the other column checks the pair. */
export function MatchPairsRenderer({ exercise, locked, onAnswer }: ExerciseRendererProps<MatchPairsExercise>) {
  const { t, lang } = useI18n();
  const [selected, setSelected] = useState<{ side: Side; id: string } | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [flash, setFlash] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const timers = useRef<number[]>([]);

  const rightOrder = useMemo(
    () => seededShuffle(exercise.pairs.map((pair) => pair.id), hashString(`${exercise.id}:right`)),
    [exercise],
  );

  useEffect(
    () => () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    },
    [],
  );

  const tap = (side: Side, id: string) => {
    if (locked || matched.includes(id)) return;
    if (selected === null || selected.side === side) {
      setSelected({ side, id });
      return;
    }
    if (selected.id === id) {
      const next = [...matched, id];
      setMatched(next);
      setSelected(null);
      if (next.length === exercise.pairs.length) {
        onAnswer({ exerciseId: exercise.id, correct: true, neededHelp: mistakes > 0 });
      }
      return;
    }
    const wrongIds = [selected.id, id];
    setMistakes((count) => count + 1);
    setSelected(null);
    setFlash(wrongIds);
    const timer = window.setTimeout(() => {
      setFlash((current) => current.filter((value) => !wrongIds.includes(value)));
    }, 700);
    timers.current.push(timer);
  };

  const item = (side: Side, id: string, text: string) => {
    const isMatched = matched.includes(id);
    const isSelected = selected !== null && selected.side === side && selected.id === id;
    const isFlash = flash.includes(id);
    return (
      <li key={`${side}-${id}`}>
        <button
          type="button"
          disabled={locked || isMatched}
          aria-pressed={isSelected}
          onClick={() => tap(side, id)}
          className={cn(
            'flex min-h-12 w-full items-center justify-between gap-1.5 rounded-2xl border-2 px-3 py-2.5 text-left text-sm leading-snug font-semibold transition-colors disabled:cursor-default',
            side === 'left' && 'font-mono text-[0.92rem]',
            isMatched && 'border-melon bg-melon-soft text-ink',
            !isMatched && isFlash && 'border-wrong bg-wrong-soft text-ink',
            !isMatched && !isFlash && isSelected && 'border-primary bg-primary-soft text-ink',
            !isMatched && !isFlash && !isSelected && !locked && 'cursor-pointer border-line bg-surface text-ink hover:border-primary/60',
            !isMatched && !isFlash && !isSelected && locked && 'border-line bg-surface text-ink-soft opacity-70',
          )}
        >
          <span className="min-w-0 flex-1 break-words">{text}</span>
          {isMatched ? <Icon name="check" size={16} strokeWidth={3} className="shrink-0 text-melon" /> : null}
        </button>
      </li>
    );
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-2.5">
        <ul className="flex list-none flex-col gap-2 p-0">
          {exercise.pairs.map((pair) => item('left', pair.id, pair.left[lang]))}
        </ul>
        <ul className="flex list-none flex-col gap-2 p-0">
          {rightOrder.map((id) => {
            const pair = exercise.pairs.find((value) => value.id === id);
            return pair ? item('right', id, pair.right[lang]) : null;
          })}
        </ul>
      </div>
      <p role="status" className={cn('min-h-5 text-sm font-bold', flash.length > 0 ? 'text-wrong' : 'text-ink-soft')}>
        {flash.length > 0 ? t.lesson.pairWrong : t.lesson.pairsProgress(matched.length, exercise.pairs.length)}
      </p>
    </div>
  );
}
