import { MascotBubble } from '../components/mascot';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Pill } from '../components/ui/Pill';
import { getDemoUnit, getPracticeExercises, pick } from '../content';
import type { Exercise } from '../engine/types';
import { useI18n } from '../i18n';
import { useProgress } from '../state/progress';
import { useAppState } from '../state/store';

export interface PracticeProps {
  /** Start a mixed review session with these exercises. */
  onStartPractice: (exercises: Exercise[]) => void;
}

/**
 * Practice tab — mixed review of finished lessons.
 * The start button opens a short session drawn from completed lessons; each
 * correct answer earns a small amount of XP and tanga.
 */
export function Practice({ onStartPractice }: PracticeProps) {
  const { t, lang } = useI18n();
  const courseId = useAppState((s) => s.courseId);
  const unit = getDemoUnit(courseId);
  const lessonRecords = useProgress((s) => s.lessons);
  const completedIds = Object.keys(lessonRecords);
  const readyCount = unit ? unit.lessons.filter((lesson) => lesson.id in lessonRecords).length : completedIds.length;
  const canPractice = completedIds.length > 0;

  const start = () => {
    if (!canPractice) return;
    onStartPractice(getPracticeExercises(completedIds));
  };

  return (
    <div className="flex flex-col gap-5">
      <MascotBubble message={t.mascot.practice} state="thinking" size={108} />

      <Card tone="raised">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">{t.practice.heroTitle}</h2>
          <Pill tone={canPractice ? 'primary' : 'gold'} icon={<Icon name={canPractice ? 'practice' : 'clock'} size={12} />}>
            {t.practice.readyLabel(readyCount)}
          </Pill>
        </div>
        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{t.practice.heroText}</p>
        <Button fullWidth size="lg" className="mt-4" disabled={!canPractice} onClick={start}>
          <Icon name="play" size={18} />
          {t.practice.startButton}
        </Button>
        {!canPractice ? (
          <p className="mt-2.5 text-sm leading-snug text-ink-soft">{t.practice.lockedHint}</p>
        ) : null}
      </Card>

      {unit ? (
        <Card>
          <h2 className="text-base font-extrabold text-ink">{t.practice.topicsTitle}</h2>
          <p className="mt-0.5 text-sm text-ink-soft">{t.practice.topicsHint}</p>
          <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
            {unit.lessons.map((lesson) => (
              <li key={lesson.id}>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 py-1.5 pr-3.5 pl-1.5 text-sm font-semibold text-ink">
                  <span
                    aria-hidden="true"
                    className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-on-primary"
                  >
                    {lesson.index}
                  </span>
                  {pick(lesson.title, lang)}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      <Card>
        <h2 className="text-base font-extrabold text-ink">{t.practice.howTitle}</h2>
        <ul className="mt-3 flex list-none flex-col gap-3 p-0">
          {t.practice.howItems.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm leading-snug font-medium text-ink-soft">
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-melon-soft text-melon"
              >
                <Icon name="check" size={14} strokeWidth={3} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
