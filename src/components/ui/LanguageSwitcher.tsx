import { LANGUAGES, useI18n, type Language } from '../../i18n';
import { actions, useAppState } from '../../state/store';
import { cn } from '../../lib/cn';
import { Icon } from './Icon';

export interface LanguageSwitcherProps {
  /** 'cards' — big onboarding choice; 'segmented' — compact control for settings. */
  variant?: 'cards' | 'segmented';
  className?: string;
}

const SHORT_BY_CODE: Record<Language, string> = { uz: 'UZ', ru: 'RU', en: 'EN' };

/** Switch the interface language. Uzbek Latin is the default. */
export function LanguageSwitcher({ variant = 'segmented', className }: LanguageSwitcherProps) {
  const { t } = useI18n();
  const current = useAppState((s) => s.language);

  if (variant === 'cards') {
    return (
      <div
        role="radiogroup"
        aria-label={t.common.languageLabel}
        className={cn('flex flex-col gap-2.5', className)}
      >
        {LANGUAGES.map((lang) => {
          const selected = lang.code === current;
          return (
            <button
              key={lang.code}
              type="button"
              role="radio"
              aria-checked={selected}
              lang={lang.code}
              onClick={() => actions.setLanguage(lang.code)}
              className={cn(
                'flex min-h-16 w-full cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left',
                'transition-[background-color,border-color,transform] duration-150 active:scale-[0.99]',
                selected
                  ? 'border-primary bg-primary-soft shadow-[0_3px_0_0_var(--sw-primary)]'
                  : 'border-line bg-surface hover:border-primary/60 hover:bg-surface-2',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'flex size-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold tracking-wide',
                  selected ? 'bg-primary text-on-primary' : 'bg-surface-2 text-ink-soft',
                )}
              >
                {lang.short}
              </span>
              <span className="flex-1 text-lg font-bold text-ink">{lang.native}</span>
              <span
                aria-hidden="true"
                className={cn(
                  'flex size-6 shrink-0 items-center justify-center rounded-full border-2',
                  selected ? 'border-primary bg-primary text-on-primary' : 'border-line text-transparent',
                )}
              >
                <Icon name="check" size={14} strokeWidth={3} />
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label={t.common.languageLabel}
      className={cn('grid grid-cols-3 gap-1 rounded-2xl liquid-glass p-1', className)}
    >
      {LANGUAGES.map((lang) => {
        const selected = lang.code === current;
        return (
          <button
            key={lang.code}
            type="button"
            role="radio"
            aria-checked={selected}
            lang={lang.code}
            onClick={() => actions.setLanguage(lang.code)}
            className={cn(
              'flex min-h-11 cursor-pointer flex-col items-center justify-center rounded-xl px-2 py-1.5 text-center transition-colors',
              selected
                ? 'bg-surface/75 text-ink shadow-[0_2px_0_0_var(--sw-line-edge)] backdrop-blur-sm'
                : 'text-ink-soft hover:bg-surface/60 hover:text-ink',
            )}
          >
            <span className="text-sm leading-tight font-bold">{lang.native}</span>
            <span className="text-[0.65rem] leading-tight font-semibold tracking-wider text-muted">
              {SHORT_BY_CODE[lang.code]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
