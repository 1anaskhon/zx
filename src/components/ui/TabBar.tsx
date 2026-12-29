import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import { Icon, type IconName } from './Icon';

export type TabId = 'learn' | 'practice' | 'shop' | 'profile';

export const TABS: ReadonlyArray<{ id: TabId; icon: IconName }> = [
  { id: 'learn', icon: 'learn' },
  { id: 'practice', icon: 'practice' },
  { id: 'shop', icon: 'shop' },
  { id: 'profile', icon: 'profile' },
];

export interface TabBarProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

/** Floating bottom tab bar. Each target is at least 56px tall. */
export function TabBar({ active, onChange }: TabBarProps) {
  const { t } = useI18n();

  return (
    <nav
      aria-label={t.tabs.label}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="pointer-events-auto mx-auto grid max-w-md grid-cols-4 gap-1 rounded-[1.75rem] liquid-glass p-1.5 shadow-lift">
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onChange(tab.id)}
              className={cn(
                'flex min-h-14 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1.5 text-xs font-bold transition-colors',
                isActive ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-surface-2 hover:text-ink',
              )}
            >
              <Icon name={tab.icon} size={22} strokeWidth={isActive ? 2.4 : 2} />
              <span className="leading-none">{t.tabs[tab.id]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
