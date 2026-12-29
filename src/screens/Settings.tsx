import { useState, type ReactNode } from 'react';
import { AtlasBand } from '../components/patterns/Patterns';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon, type IconName } from '../components/ui/Icon';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';
import { OptionCard } from '../components/ui/OptionCard';
import { Pill } from '../components/ui/Pill';
import { Sheet } from '../components/ui/Sheet';
import { useI18n } from '../i18n';
import { cn } from '../lib/cn';
import { resetProgress } from '../state/progress';
import { HowItWorks } from './HowItWorks';
import {
  actions,
  DAILY_GOALS,
  PALETTES,
  THEME_PREFERENCES,
  useAppState,
  type ThemePreference,
} from '../state/store';

function safeParse(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export interface SettingsProps {
  /** Return to the previous screen (Profile). */
  onBack: () => void;
}

const THEME_ICONS: Record<ThemePreference, IconName> = {
  light: 'sun',
  dark: 'moon',
  system: 'monitor',
};

function Section({
  id,
  title,
  hint,
  badge,
  children,
}: {
  id: string;
  title: string;
  hint?: string;
  badge?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <h2 id={id} className="text-base font-extrabold text-ink">
          {title}
        </h2>
        {badge}
      </div>
      {hint ? <p className="mt-1 text-sm leading-snug text-ink-soft">{hint}</p> : null}
      <div className="mt-3">{children}</div>
    </Card>
  );
}

/**
 * Settings screen — language, theme, daily goal and clearly labelled
 * placeholders for the account features of later phases. Everything here
 * writes to the local store immediately.
 */
export function Settings({ onBack }: SettingsProps) {
  const { t } = useI18n();
  const theme = useAppState((s) => s.theme);
  const palette = useAppState((s) => s.palette);
  const goal = useAppState((s) => s.dailyGoalMinutes);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const [howOpen, setHowOpen] = useState(false);

  if (howOpen) {
    return <HowItWorks onBack={() => setHowOpen(false)} />;
  }
  const [exportDone, setExportDone] = useState(false);
  const [pushStatus, setPushStatus] = useState<'idle' | 'enabled' | 'denied' | 'unsupported'>(() =>
    typeof window === 'undefined' || !('Notification' in window) ? 'unsupported' : Notification.permission === 'granted' ? 'enabled' : 'idle',
  );

  const enablePush = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setPushStatus('unsupported');
      return;
    }
    const result = await Notification.requestPermission();
    if (result === 'granted') {
      setPushStatus('enabled');
      try {
        new Notification('Swallow — Qaldirg‘och', { body: 'Dars vaqti keldi!' });
      } catch {
        /* ignore */
      }
    } else {
      setPushStatus('denied');
    }
  };

  const exportData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      state: safeParse('swallow.state.v1'),
      progress: safeParse('swallow.progress.v1'),
      analytics: safeParse('swallow.analytics.v1'),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `swallow-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setExportDone(true);
  };

  const confirmReset = () => {
    resetProgress();
    setResetOpen(false);
    setResetDone(true);
  };

  return (
    <div className="flex flex-col gap-4">
      <Section id="settings-language" title={t.settings.languageTitle} hint={t.settings.languageHint}>
        <LanguageSwitcher variant="segmented" />
      </Section>

      <Section id="settings-theme" title={t.settings.themeTitle} hint={t.settings.themeHint}>
        <div role="radiogroup" aria-labelledby="settings-theme" className="flex flex-col gap-2">
          {THEME_PREFERENCES.map((pref) => (
            <OptionCard
              key={pref}
              selected={theme === pref}
              onSelect={() => actions.setTheme(pref)}
              title={t.theme[pref]}
              description={pref === 'system' ? t.theme.systemHint : undefined}
              leading={
                <span className="flex size-10 items-center justify-center rounded-xl bg-surface-2 text-ink-soft">
                  <Icon name={THEME_ICONS[pref]} size={20} />
                </span>
              }
            />
          ))}
        </div>
      </Section>

      <Section id="settings-palette" title={t.settings.paletteTitle} hint={t.settings.paletteHint}>
        <div role="radiogroup" aria-labelledby="settings-palette" className="flex flex-col gap-2">
          {PALETTES.map((p) => (
            <OptionCard
              key={p}
              selected={palette === p}
              onSelect={() => actions.setPalette(p)}
              title={p.charAt(0).toUpperCase() + p.slice(1)}
            />
          ))}
        </div>
      </Section>

      <Section id="settings-goal" title={t.settings.goalTitle} hint={t.settings.goalHint}>
        <div
          role="radiogroup"
          aria-labelledby="settings-goal"
          className="grid grid-cols-3 gap-1 rounded-2xl border-2 border-line bg-surface-2 p-1"
        >
          {DAILY_GOALS.map((minutes) => {
            const selected = goal === minutes;
            return (
              <button
                key={minutes}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => actions.setDailyGoal(minutes)}
                className={cn(
                  'min-h-11 cursor-pointer rounded-xl px-2 text-sm font-bold transition-colors',
                  selected
                    ? 'bg-surface text-ink shadow-[0_2px_0_0_var(--sw-line-edge)]'
                    : 'text-ink-soft hover:bg-surface/60 hover:text-ink',
                )}
              >
                {t.settings.goalShort(minutes)}
              </button>
            );
          })}
        </div>
        {goal ? (
          <p className="mt-2.5 text-sm font-semibold text-primary">{t.settings.goalOption(goal)}</p>
        ) : null}
      </Section>

      <Section
        id="settings-account"
        title={t.settings.accountTitle}
        hint={t.settings.accountHint}
        badge={
          <Pill tone="gold" icon={<Icon name="clock" size={12} />}>
            {t.common.soon}
          </Pill>
        }
      >
        {/* PHASE 4 wiring: this button opens the Supabase sign-in sheet. */}
        <Button variant="secondary" fullWidth disabled>
          <Icon name="account" size={20} />
          {t.settings.signIn}
        </Button>
      </Section>

      <Section id="settings-storage" title={t.settings.storageTitle} hint={t.settings.storageHint}>
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface-2 px-3.5 py-3">
          <span className="text-sm font-bold text-ink-soft">{t.settings.storageStatusLabel}</span>
          <span className="text-sm font-extrabold text-ink">{t.settings.storageStatusValue}</span>
        </div>
        <div className="mt-3">
          <p className="mb-2 text-sm font-bold text-ink">{t.settings.exportTitle}</p>
          <Button variant="secondary" fullWidth onClick={exportData}>
            <Icon name="list" size={18} />
            {t.settings.exportButton}
          </Button>
          {exportDone ? (
            <p role="status" className="mt-2 text-sm font-semibold text-melon">{t.settings.exportDone}</p>
          ) : null}
        </div>
      </Section>

      <Section id="settings-push" title={t.settings.pushTitle} hint={t.settings.pushHint}>
        {pushStatus === 'unsupported' ? (
          <p className="text-sm font-semibold text-ink-soft">{t.settings.pushDenied}</p>
        ) : pushStatus === 'enabled' ? (
          <p role="status" className="text-sm font-semibold text-melon">{t.settings.pushEnabled}</p>
        ) : pushStatus === 'denied' ? (
          <p role="status" className="text-sm font-semibold text-wrong">{t.settings.pushDenied}</p>
        ) : (
          <Button variant="secondary" fullWidth onClick={enablePush}>
            <Icon name="clock" size={18} />
            {t.settings.pushEnable}
          </Button>
        )}
      </Section>

      <Section id="settings-how" title={t.settings.howItWorksTitle}>
        <Button variant="secondary" fullWidth onClick={() => setHowOpen(true)}>
          <Icon name="info" size={18} />
          {t.settings.howItWorksButton}
        </Button>
      </Section>

      <Section id="settings-reset" title={t.settings.resetTitle} hint={t.settings.resetHint}>
        <Button variant="secondary" fullWidth onClick={() => setResetOpen(true)}>
          <Icon name="close" size={18} />
          {t.settings.resetButton}
        </Button>
        {resetDone ? (
          <p role="status" className="mt-2.5 text-sm font-semibold text-melon">
            {t.settings.resetDone}
          </p>
        ) : null}
      </Section>

      <AtlasBand variant="lapis" className="mt-1" />

      <Button variant="secondary" size="lg" fullWidth onClick={onBack}>
        <Icon name="chevronLeft" size={20} />
        {t.settings.backLabel}
      </Button>

      <Sheet open={resetOpen} onClose={() => setResetOpen(false)} title={t.settings.resetConfirmTitle}>
        <p className="text-[15px] leading-relaxed text-ink-soft">{t.settings.resetConfirmText}</p>
        <Button fullWidth size="lg" className="mt-4" onClick={confirmReset}>
          {t.settings.resetConfirm}
        </Button>
        <Button variant="secondary" fullWidth className="mt-2.5" onClick={() => setResetOpen(false)}>
          {t.settings.resetCancel}
        </Button>
      </Sheet>
    </div>
  );
}
