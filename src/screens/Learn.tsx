import { useMemo, useState } from 'react';
import { DomeNode, type LessonStatus } from '../components/learn/DomeNode';
import { MascotBubble } from '../components/mascot';
import { AtlasBand, GirihBand, IslimiCorner, SuzaniDivider } from '../components/patterns/Patterns';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { CourseTile } from '../components/ui/CourseTile';
import { Icon } from '../components/ui/Icon';
import { Pill } from '../components/ui/Pill';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Sheet } from '../components/ui/Sheet';
import {
  CITIES,
  getCourse,
  getDemoUnit,
  getUpcomingStops,
  pick,
  type CourseMeta,
  type LessonMeta,
} from '../content';
import { useI18n } from '../i18n';
import { useProgress } from '../state/progress';
import { actions, useAppState } from '../state/store';

/** Left/right offset of each dome node, in steps of 56px, to make the Silk Road path wind down the screen. Index 0 is centred. */
const DIRECTIONS = [0, 1, 0, -1, 0] as const;
const AMPLITUDE = 56;

export interface LearnProps {
  /** Open the lesson player for a lesson id. */
  onOpenLesson: (lessonId: string) => void;
}

/**
 * Learn tab — the Silk Road journey.
 *
 * Unit 1 of the chosen course is shown as a path of tiled-dome lesson nodes.
 * Node states come from the local progress store: a lesson is done when it has
 * a record, the first unfinished lesson is active, and the rest are locked.
 */
export function Learn({ onOpenLesson }: LearnProps) {
  const { t, lang } = useI18n();
  const courseId = useAppState((s) => s.courseId);
  const course = getCourse(courseId);
  const unit = getDemoUnit(courseId);
  const lessonRecords = useProgress((s) => s.lessons);
  const [opened, setOpened] = useState<{ lesson: LessonMeta; status: LessonStatus } | null>(null);

  const completedLessonIds = useMemo<ReadonlySet<string>>(
    () => new Set(Object.keys(lessonRecords)),
    [lessonRecords],
  );

  const lessonStates = useMemo(() => {
    if (!unit) return [];
    let activeAssigned = false;
    return unit.lessons.map((lesson): { lesson: LessonMeta; status: LessonStatus } => {
      if (completedLessonIds.has(lesson.id)) return { lesson, status: 'done' };
      if (!activeAssigned) {
        activeAssigned = true;
        return { lesson, status: 'active' };
      }
      return { lesson, status: 'locked' };
    });
  }, [unit, completedLessonIds]);

  if (!unit) {
    return <CourseSoon course={course} />;
  }

  const doneCount = lessonStates.filter((s) => s.status === 'done').length;
  const total = unit.lessons.length;
  const percent = total ? Math.round((doneCount / total) * 100) : 0;
  const allDone = total > 0 && doneCount === total;
  const city = CITIES[unit.city];
  const cityLabel = pick(city.name, lang);
  const upcoming = getUpcomingStops(unit.index);
  const sheetLesson = opened?.lesson ?? null;
  const sheetRecord = sheetLesson ? lessonRecords[sheetLesson.id] : undefined;

  const statusLabel = (status: LessonStatus) =>
    status === 'active' ? t.common.active : status === 'done' ? t.common.done : t.common.locked;

  const startLesson = (lessonId: string) => {
    setOpened(null);
    onOpenLesson(lessonId);
  };

  return (
    <div className="overflow-x-clip">
      <MascotBubble
        message={allDone ? t.mascot.unitComplete : t.mascot.learnReady}
        state={allDone ? 'celebrating' : 'greeting'}
        size={108}
        className="mb-5"
      />

      {/* Unit hero */}
      <Card tone="raised" padding="none" className="overflow-hidden">
        {/* Decorative girih strip — no text sits on the pattern */}
        <div className="relative h-10 overflow-hidden bg-lapis-800" aria-hidden="true">
          <div className="absolute inset-0 text-turquoise-300/55 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
            <GirihBand tile={40} />
          </div>
          <div className="absolute -top-1 right-1.5 size-12 text-gold-400/85">
            <IslimiCorner corner="top-right" />
          </div>
        </div>
        <div className="p-5">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="primary">{t.learn.unitLabel(unit.index)}</Pill>
            <Pill tone="neutral" icon={<Icon name="globe" size={13} />}>
              {cityLabel} · {pick(city.landmark, lang)}
            </Pill>
          </div>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-balance text-ink">
            {pick(unit.title, lang)}
          </h2>
          <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{pick(unit.summary, lang)}</p>

          <div className="mt-4 flex items-center justify-between gap-3 text-sm font-bold">
            <span className="text-ink-soft">{t.learn.unitProgress(doneCount, total)}</span>
            <span className="text-primary">{percent}%</span>
          </div>
          <ProgressBar
            className="mt-1.5"
            value={doneCount}
            max={total}
            label={t.learn.unitProgress(doneCount, total)}
          />
        </div>
      </Card>

      {/* Journey path */}
      <section aria-labelledby="path-title" className="mt-8">
        <div className="flex items-center justify-between gap-3">
          <h2 id="path-title" className="text-lg font-extrabold tracking-tight text-ink">
            {t.learn.pathLabel}
          </h2>
          <span className="text-xs font-bold tracking-wide text-muted uppercase">{cityLabel}</span>
        </div>
        <SuzaniDivider className="mt-1 text-gold-600 dark:text-gold-400" />

        <ol className="mt-5 flex list-none flex-col items-center gap-10 p-0">
          {lessonStates.map(({ lesson, status }, i) => {
            const dir = DIRECTIONS[i % DIRECTIONS.length];
            const nextDir = i < lessonStates.length - 1 ? DIRECTIONS[(i + 1) % DIRECTIONS.length] : null;
            const dx = nextDir === null ? 0 : nextDir - dir;
            const title = pick(lesson.title, lang);
            return (
              <li key={lesson.id} className="relative" style={{ transform: `translateX(${dir * AMPLITUDE}px)` }}>
                <DomeNode
                  index={lesson.index}
                  title={title}
                  status={status}
                  ariaLabel={t.learn.nodeAria(lesson.index, title, statusLabel(status))}
                  onOpen={() => setOpened({ lesson, status })}
                />
                {/* Dotted trail to the next dome */}
                {nextDir !== null ? (
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    viewBox="-130 0 260 56"
                    className="pointer-events-none absolute top-[calc(100%-6px)] left-1/2 h-14 w-[260px] -translate-x-1/2 overflow-visible"
                    fill="none"
                  >
                    <path
                      d={`M 0 0 C 0 28, ${dx * AMPLITUDE} 26, ${dx * AMPLITUDE} 52`}
                      stroke="var(--sw-muted)"
                      strokeOpacity="0.6"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="0.1 10"
                    />
                  </svg>
                ) : null}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Locked next stops */}
      <section aria-labelledby="stops-title" className="mt-10">
        <h2 id="stops-title" className="text-lg font-extrabold tracking-tight text-ink">
          {t.learn.upcomingTitle}
        </h2>
        <p className="mt-1 text-sm text-ink-soft">{t.learn.upcomingHint(unit.index)}</p>
        <ul className="mt-4 flex list-none flex-col gap-2.5 p-0">
          {upcoming.map((stop) => (
            <li key={stop.city}>
              <Card tone="soft" padding="sm" className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-2xl border-2 border-dashed border-line bg-surface text-muted"
                >
                  <Icon name="lock" size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.68rem] font-extrabold tracking-[0.14em] text-muted uppercase">
                    {t.learn.unitLabel(stop.unitIndex)}
                  </span>
                  <span className="block truncate text-base leading-tight font-bold text-ink">
                    {pick(CITIES[stop.city].name, lang)}
                  </span>
                  <span className="block truncate text-xs font-medium text-ink-soft">
                    {pick(CITIES[stop.city].landmark, lang)}
                  </span>
                </span>
                <Pill tone="neutral" icon={<Icon name="lock" size={12} />}>
                  {t.common.locked}
                </Pill>
              </Card>
            </li>
          ))}
        </ul>
        <AtlasBand variant="adras" className="mt-6" />
      </section>

      {/* Lesson sheet */}
      <Sheet
        open={opened !== null}
        onClose={() => setOpened(null)}
        title={
          opened === null
            ? ''
            : opened.status === 'locked'
              ? t.learn.openLockedTitle
              : opened.status === 'done'
                ? t.learn.openDoneTitle
                : t.learn.openActiveTitle
        }
        topSlot={
          <div className="px-5 pt-5">
            <AtlasBand variant="atlas" />
          </div>
        }
      >
        {sheetLesson && opened ? (
          <div>
            <p className="text-[0.68rem] font-extrabold tracking-[0.14em] text-muted uppercase">
              {t.learn.unitLabel(unit.index)} · {cityLabel}
            </p>
            <h3 className="mt-1 text-xl font-extrabold tracking-tight text-ink">
              {sheetLesson.index}. {pick(sheetLesson.title, lang)}
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
              {pick(sheetLesson.summary, lang)}
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <Pill tone="primary" icon={<Icon name="clock" size={13} />}>
                {t.learn.exerciseMeta(sheetLesson.exerciseCount, sheetLesson.estimatedMinutes)}
              </Pill>
              {opened.status === 'active' ? (
                <Pill tone="gold">{t.common.active}</Pill>
              ) : opened.status === 'done' ? (
                <Pill tone="melon" icon={<Icon name="check" size={13} />}>
                  {t.common.done}
                </Pill>
              ) : (
                <Pill tone="neutral" icon={<Icon name="lock" size={13} />}>
                  {t.common.locked}
                </Pill>
              )}
            </div>

            {opened.status === 'locked' ? (
              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-surface-2 p-3.5 text-sm leading-snug font-semibold text-ink-soft">
                <Icon name="lock" size={18} className="mt-0.5 shrink-0" />
                <p>{t.learn.openLockedText}</p>
              </div>
            ) : opened.status === 'done' ? (
              <>
                {sheetRecord ? (
                  <p className="mt-4 rounded-2xl bg-melon-soft px-3.5 py-3 text-sm font-bold text-melon">
                    {t.learn.lastResult(sheetRecord.correct, sheetRecord.total)}
                  </p>
                ) : null}
                <Button fullWidth size="lg" className="mt-3" onClick={() => startLesson(sheetLesson.id)}>
                  <Icon name="play" size={18} />
                  {t.learn.retryLesson}
                </Button>
              </>
            ) : (
              <Button fullWidth size="lg" className="mt-4" onClick={() => startLesson(sheetLesson.id)}>
                <Icon name="play" size={18} />
                {t.learn.startLesson}
              </Button>
            )}

            <Button variant="secondary" fullWidth className="mt-2.5" onClick={() => setOpened(null)}>
              {t.common.close}
            </Button>
          </div>
        ) : null}
      </Sheet>
    </div>
  );
}

/** Shown when the chosen course has no lessons yet. Offers the ready Python demo path. */
function CourseSoon({ course }: { course: CourseMeta }) {
  const { t, lang } = useI18n();
  const name = pick(course.name, lang);

  return (
    <div>
      <MascotBubble
        message={t.mascot.learnCourseSoon}
        state="sleeping"
        size={124}
        layout="column"
        className="mb-5"
      />
      <Card tone="raised" className="text-center">
        <div className="mx-auto w-fit">
          <CourseTile course={course} size="lg" />
        </div>
        <h2 className="mt-3 text-xl font-extrabold tracking-tight text-balance text-ink">
          {t.learn.courseSoonTitle(name)}
        </h2>
        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{t.learn.courseSoonText(name)}</p>
        <Button fullWidth size="lg" className="mt-5" onClick={() => actions.setCourse('python')}>
          {t.learn.courseSoonButton}
          <Icon name="arrowRight" size={20} />
        </Button>
      </Card>
    </div>
  );
}
