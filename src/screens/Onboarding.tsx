import { useState } from 'react';
import { MascotBubble } from '../components/mascot';
import { AtlasBand } from '../components/patterns/Patterns';
import { BrandMark } from '../components/ui/BrandMark';
import { Button } from '../components/ui/Button';
import { CourseTile } from '../components/ui/CourseTile';
import { Icon } from '../components/ui/Icon';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';
import { OptionCard } from '../components/ui/OptionCard';
import { Pill } from '../components/ui/Pill';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { COURSES, pick } from '../content';
import { useI18n } from '../i18n';
import { cn } from '../lib/cn';
import { actions, DAILY_GOALS, EXPERIENCE_LEVELS, useAppState, type DailyGoal, type ExperienceLevel } from '../state/store';
import type { MascotState } from '../components/mascot';

const STEPS = ['language', 'course', 'experience', 'goal'] as const;
const LAST_STEP = STEPS.length - 1;

const GOAL_ICONS: Record<DailyGoal, string> = { 5: '5', 10: '10', 15: '15' };

/**
 * Onboarding: interface language → course → experience level → daily goal.
 * Every choice is saved to the local store the moment it is picked.
 * The first lesson and sign-up steps arrive in later phases; for now the flow
 * finishes by entering the Learn tab.
 */
export function Onboarding() {
  const { t, lang } = useI18n();
  const courseId = useAppState((s) => s.courseId);
  const experienceLevel = useAppState((s) => s.experienceLevel);
  const dailyGoal = useAppState((s) => s.dailyGoalMinutes);

  const [step, setStep] = useState(0);
  const stepKey = STEPS[step];

  const canContinue =
    stepKey === 'language' || stepKey === 'course'
      ? true
      : stepKey === 'experience'
        ? experienceLevel !== null
        : dailyGoal !== null;

  const goBack = () => setStep((s) => Math.max(0, s - 1));
  const goNext = () => {
    if (!canContinue) return;
    if (step === LAST_STEP) {
      actions.completeOnboarding();
      return;
    }
    setStep((s) => Math.min(LAST_STEP, s + 1));
  };

  const mascot: { state: MascotState; line: string } =
    stepKey === 'language'
      ? { state: 'greeting', line: t.mascot.onboardingLanguage }
      : stepKey === 'course'
        ? { state: 'happy', line: t.mascot.onboardingCourse }
        : stepKey === 'experience'
          ? { state: 'thinking', line: t.mascot.onboardingExperience }
          : step === LAST_STEP && dailyGoal !== null
            ? { state: 'celebrating', line: t.mascot.onboardingFinish }
            : { state: 'happy', line: t.mascot.onboardingGoal };

  const headingId = `onboarding-${stepKey}-title`;

  return (
    <div className="app-backdrop flex min-h-dvh flex-col">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col px-4 pt-4 pb-8 sm:px-6 sm:pt-8">
        {/* Header: back / brand, step progress, theme toggle */}
        <div className="flex items-center gap-3">
          {step > 0 ? (
            <Button variant="icon" size="md" onClick={goBack} aria-label={t.common.back} title={t.common.back}>
              <Icon name="chevronLeft" size={20} />
            </Button>
          ) : (
            <BrandMark size={40} />
          )}
          <div className="min-w-0 flex-1">
            <ProgressBar
              value={step + 1}
              max={STEPS.length}
              label={`${t.onboarding.stepLabel} ${step + 1} / ${STEPS.length}`}
              tone="primary"
            />
          </div>
          <ThemeToggle />
        </div>

        <p className="mt-4 text-xs font-extrabold tracking-[0.16em] text-muted uppercase" aria-hidden="true">
          {t.onboarding.stepLabel} {step + 1} / {STEPS.length}
        </p>

        {/* Mascot guidance */}
        <MascotBubble
          key={`${stepKey}-${mascot.state}`}
          message={mascot.line}
          state={mascot.state}
          size={116}
          className="mt-3 animate-fade"
        />

        {/* Step body */}
        <div key={step} className="mt-5 flex-1 animate-rise">
          {stepKey === 'language' ? (
            <section>
              <h2 id={headingId} className="text-2xl font-extrabold tracking-tight text-balance text-ink">
                {t.onboarding.languageTitle}
              </h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{t.onboarding.languageSubtitle}</p>
              <LanguageSwitcher variant="cards" className="mt-4" />
              <AtlasBand variant="atlas" className="mt-5" />
            </section>
          ) : null}

          {stepKey === 'course' ? (
            <section>
              <h2 id={headingId} className="text-2xl font-extrabold tracking-tight text-balance text-ink">
                {t.onboarding.courseTitle}
              </h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{t.onboarding.courseSubtitle}</p>
              <div role="radiogroup" aria-labelledby={headingId} className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {COURSES.map((course) => (
                  <OptionCard
                    key={course.id}
                    selected={course.id === courseId}
                    onSelect={() => actions.setCourse(course.id)}
                    title={pick(course.name, lang)}
                    description={pick(course.blurb, lang)}
                    leading={<CourseTile course={course} size="md" />}
                    tag={course.demoUnitId ? <Pill tone="melon">{t.onboarding.demoTag}</Pill> : undefined}
                  />
                ))}
              </div>
            </section>
          ) : null}

          {stepKey === 'experience' ? (
            <section>
              <h2 id={headingId} className="text-2xl font-extrabold tracking-tight text-balance text-ink">
                {t.onboarding.experienceTitle}
              </h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{t.onboarding.experienceSubtitle}</p>
              <div role="radiogroup" aria-labelledby={headingId} className="mt-4 flex flex-col gap-2.5">
                {EXPERIENCE_LEVELS.map((level: ExperienceLevel, i) => (
                  <OptionCard
                    key={level}
                    selected={experienceLevel === level}
                    onSelect={() => actions.setExperienceLevel(level)}
                    title={t.onboarding.experience[level].title}
                    description={t.onboarding.experience[level].description}
                    leading={
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-surface-2 text-ink-soft">
                        <Icon name={i === 0 ? 'sparkles' : i === 1 ? 'learn' : 'star'} size={22} />
                      </span>
                    }
                  />
                ))}
              </div>
            </section>
          ) : null}

          {stepKey === 'goal' ? (
            <section>
              <h2 id={headingId} className="text-2xl font-extrabold tracking-tight text-balance text-ink">
                {t.onboarding.goalTitle}
              </h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{t.onboarding.goalSubtitle}</p>
              <div role="radiogroup" aria-labelledby={headingId} className="mt-4 flex flex-col gap-2.5">
                {DAILY_GOALS.map((minutes) => (
                  <OptionCard
                    key={minutes}
                    selected={dailyGoal === minutes}
                    onSelect={() => actions.setDailyGoal(minutes)}
                    title={`${t.onboarding.goal[minutes].title} · ${t.settings.goalShort(minutes)}`}
                    description={t.onboarding.goal[minutes].description}
                    leading={
                      <span className="flex size-11 flex-col items-center justify-center rounded-2xl bg-gold-100 text-gold-800">
                        <span className="text-base leading-none font-extrabold">{GOAL_ICONS[minutes]}</span>
                        <span className="mt-0.5 text-[0.6rem] leading-none font-bold">{t.common.minuteShort}</span>
                      </span>
                    }
                  />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        {/* Footer action */}
        <div className="mt-7">
          <Button size="lg" fullWidth onClick={goNext} disabled={!canContinue}>
            {step === LAST_STEP ? t.onboarding.finish : t.common.continue}
            <Icon name={step === LAST_STEP ? 'play' : 'arrowRight'} size={20} />
          </Button>
          {step > 0 ? (
            <button
              type="button"
              onClick={goBack}
              className={cn(
                'mx-auto mt-3 block min-h-11 cursor-pointer rounded-xl px-4 text-sm font-bold text-ink-soft',
                'hover:bg-surface-2 hover:text-ink',
              )}
            >
              {t.common.back}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
