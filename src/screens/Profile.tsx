import { useState } from 'react';
import { MascotBubble, Qaldirgoch } from '../components/mascot';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { CourseTile } from '../components/ui/CourseTile';
import { Icon, type IconName } from '../components/ui/Icon';
import { Pill } from '../components/ui/Pill';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Watermelon } from '../components/ui/Watermelon';
import { PYTHON_UNIT_1, getCourse, getLessonContext, pick } from '../content';
import { Certificate } from './Certificate';
import { hardestLessons } from '../state/analytics';
import { useI18n } from '../i18n';
import { cn } from '../lib/cn';
import { currentStreak, lessonsDoneOn, STREAK_BADGE_DAYS, useMascotLook, useProgress } from '../state/progress';
import { useAppState } from '../state/store';

export interface ProfileProps {
  onOpenSettings: () => void;
}

/* PHASE 3 HOOK — lives are still a placeholder until mistakes cost them. */
const LIVES_LEFT = 5;
const TOTAL_LIVES = 5;

/**
 * Profile tab — shows the learner's local choices (course, level, daily goal)
 * plus previews of the stats that later phases will track.
 */
export function Profile({ onOpenSettings }: ProfileProps) {
  const { t, lang } = useI18n();
  const [certOpen, setCertOpen] = useState(false);
  if (certOpen) return <Certificate onBack={() => setCertOpen(false)} />;
  const courseId = useAppState((s) => s.courseId);
  const level = useAppState((s) => s.experienceLevel);
  const goal = useAppState((s) => s.dailyGoalMinutes);
  const course = getCourse(courseId);
  const xp = useProgress((s) => s.xp);
  const tanga = useProgress((s) => s.tanga);
  const bestStreak = useProgress((s) => s.bestStreak);
  const streak = useProgress((s) => currentStreak(s));
  const lessonRecords = useProgress((s) => s.lessons);
  const lessonsToday = useProgress((s) => lessonsDoneOn(s));
  const look = useMascotLook();
  const hardest = hardestLessons(3);
  /* One daily-goal lesson per five minutes: 5 → 1, 10 → 2, 15 → 3. */
  const goalLessons = Math.max(1, Math.round((goal ?? 5) / 5));
  const goalProgress = Math.min(lessonsToday, goalLessons);

  /* Badges unlock from real progress. The streak badge uses the best streak, so it stays earned. */
  const earnedBadges = [
    Object.keys(lessonRecords).length > 0,
    bestStreak >= STREAK_BADGE_DAYS,
    PYTHON_UNIT_1.lessons.every((lesson) => lesson.id in lessonRecords),
  ];

  const stats: Array<{ key: string; icon: IconName; value: string; label: string }> = [
    { key: 'xp', icon: 'sparkles', value: `${xp}`, label: `${t.profile.xp} · ${t.profile.xpUnit}` },
    { key: 'streak', icon: 'flame', value: t.profile.streakValue(streak), label: t.profile.streak },
    { key: 'tanga', icon: 'coin', value: `${tanga}`, label: t.profile.tanga },
  ];

  return (
    <div className="flex flex-col gap-5">
      <MascotBubble message={t.mascot.profile} state="happy" size={108} />

      {/* Identity */}
      <Card tone="raised" className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-primary-soft"
        >
          <Qaldirgoch state="greeting" doppi={look.doppi} chapan={look.chapan} size={62} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-xl font-extrabold tracking-tight text-ink">{t.profile.guestName}</h2>
          <p className="mt-0.5 text-sm font-semibold text-ink-soft">{t.profile.guestStatus}</p>
          <p className="mt-1 text-xs leading-snug text-muted">{t.profile.deviceNote}</p>
        </div>
      </Card>

      {/* Stats */}
      <Card padding="sm" aria-label={t.profile.statsLabel}>
        <div className="grid grid-cols-3 divide-x divide-line">
          {stats.map((stat) => (
            <div key={stat.key} className="flex min-w-0 flex-col items-center gap-0.5 px-2 py-1 text-center">
              <span className="text-primary" aria-hidden="true">
                <Icon name={stat.icon} size={20} />
              </span>
              <span className="text-lg leading-tight font-extrabold text-ink">{stat.value}</span>
              <span className="text-[0.7rem] leading-tight font-bold text-muted">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-3 border-t border-line px-1 pt-3">
          <span className="flex shrink-0 items-center gap-0.5" role="img" aria-label={t.profile.livesAria(LIVES_LEFT, TOTAL_LIVES)}>
            {Array.from({ length: TOTAL_LIVES }, (_, i) => (
              <Watermelon key={i} state={i < LIVES_LEFT ? 'full' : 'lost'} size={22} />
            ))}
          </span>
          <span className="min-w-0">
            <span className="block text-sm leading-tight font-bold text-ink">{t.profile.lives}</span>
            <span className="block text-xs leading-snug text-muted">{t.profile.livesHint}</span>
          </span>
        </div>
      </Card>

      {/* Today’s goal */}
      <Card>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-extrabold text-ink">{t.profile.dailyGoalTitle}</h2>
          <span className="text-sm font-extrabold text-primary">
            {t.profile.dailyGoalValue(goalProgress, goalLessons)}
          </span>
        </div>
        <ProgressBar
          className="mt-2.5"
          value={goalProgress}
          max={goalLessons}
          tone="melon"
          label={t.profile.dailyGoalValue(goalProgress, goalLessons)}
        />
        <p className="mt-2.5 text-sm leading-snug text-ink-soft">
          {lessonsToday >= goalLessons ? t.profile.dailyGoalDone : t.profile.dailyGoalHint}
        </p>
      </Card>

      {/* Hardest lessons */}
      <Card>
        <h2 className="text-base font-extrabold text-ink">{t.profile.hardestTitle}</h2>
        {hardest.length === 0 ? (
          <p className="mt-2 text-sm leading-snug text-ink-soft">{t.profile.hardestEmpty}</p>
        ) : (
          <ul className="mt-3 flex list-none flex-col gap-2 p-0">
            {hardest.map((item) => {
              const ctx = getLessonContext(item.lessonId);
              const title = ctx ? pick(ctx.lesson.title, lang) : item.lessonId;
              const percent = item.total ? Math.round((item.correct / item.total) * 100) : 0;
              return (
                <li key={item.lessonId} className="flex items-center justify-between gap-3 rounded-2xl bg-surface-2 px-3.5 py-2.5">
                  <span className="min-w-0 truncate text-sm font-bold text-ink">{title}</span>
                  <span className="shrink-0 text-xs font-extrabold text-wrong">{t.profile.hardestAccuracy(percent)}</span>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      {/* Course choices */}
      <Card>
        <h2 className="text-base font-extrabold text-ink">{t.profile.courseTitle}</h2>
        <div className="mt-3 flex items-center gap-3">
          <CourseTile course={course} size="md" />
          <p className="min-w-0 text-base leading-tight font-bold text-ink">{pick(course.name, lang)}</p>
        </div>
        <dl className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-2xl bg-surface-2 p-3">
            <dt className="text-[0.7rem] font-bold tracking-wide text-muted uppercase">{t.profile.levelLabel}</dt>
            <dd className="mt-0.5 text-sm leading-snug font-bold text-ink">
              {level ? t.onboarding.experience[level].title : '—'}
            </dd>
          </div>
          <div className="rounded-2xl bg-surface-2 p-3">
            <dt className="text-[0.7rem] font-bold tracking-wide text-muted uppercase">{t.profile.goalLabel}</dt>
            <dd className="mt-0.5 text-sm leading-snug font-bold text-ink">
              {goal ? t.profile.goalValue(goal) : '—'}
            </dd>
          </div>
        </dl>
      </Card>

      {/* Badges preview */}
      <Card>
        <h2 className="text-base font-extrabold text-ink">{t.profile.badgesTitle}</h2>
        <ul className="mt-3 flex list-none justify-start gap-3 p-0">
          {t.profile.badges.map((badge, i) => {
            const earned = earnedBadges[i] ?? false;
            return (
              <li key={badge} className="flex w-20 flex-col items-center gap-1.5 text-center">
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-14 items-center justify-center rounded-full border-2',
                    earned
                      ? 'border-gold-500 bg-accent-soft text-[color:var(--sw-on-accent)]'
                      : 'border-dashed border-line bg-surface-2 text-muted',
                  )}
                >
                  <Icon name={earned ? 'badge' : 'lock'} size={20} />
                </span>
                <span className={cn('text-[0.7rem] leading-tight font-semibold', earned ? 'text-ink' : 'text-ink-soft')}>
                  {badge}
                </span>
                <span className="sr-only">{earned ? t.profile.badgeEarned : t.profile.badgeLocked}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-sm leading-snug text-ink-soft">{t.profile.badgesNote}</p>
        {PYTHON_UNIT_1.lessons.every((lesson) => lesson.id in lessonRecords) ? (
          <Button fullWidth size="lg" className="mt-3" onClick={() => setCertOpen(true)}>
            <Icon name="badge" size={18} />
            {t.profile.certificateButton}
          </Button>
        ) : null}
      </Card>

      {/* Account placeholder */}
      <Card>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-extrabold text-ink">{t.profile.accountTitle}</h2>
          <Pill tone="gold" icon={<Icon name="clock" size={12} />}>
            {t.common.soon}
          </Pill>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t.profile.accountTeaser}</p>
        <Button variant="secondary" fullWidth className="mt-3.5" disabled>
          <Icon name="account" size={20} />
          {t.profile.signIn}
        </Button>
      </Card>

      <Button size="lg" fullWidth onClick={onOpenSettings}>
        <Icon name="settings" size={20} />
        {t.profile.openSettings}
      </Button>
    </div>
  );
}
