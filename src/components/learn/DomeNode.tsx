import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import { Icon } from '../ui/Icon';

export type LessonStatus = 'done' | 'active' | 'locked';

export interface DomeNodeProps {
  /** 1-based lesson number. */
  index: number;
  title: string;
  status: LessonStatus;
  /** Full accessible label, e.g. "Lesson 1: Hello, world!. Current lesson". */
  ariaLabel: string;
  onOpen: () => void;
}

interface Palette {
  dome: string;
  edge: string;
  edgeOpacity: number;
  rib: string;
  ribOpacity: number;
  plinth: string;
  finial: string;
}

/** Tiled-dome palette per state. Locked uses theme tokens so it works in light and dark. */
const PALETTES: Record<LessonStatus, Palette> = {
  active: {
    dome: '#0F9DB5',
    edge: '#075A69',
    edgeOpacity: 1,
    rib: '#C8F3FA',
    ribOpacity: 0.6,
    plinth: '#E5A823',
    finial: '#E5A823',
  },
  done: {
    dome: '#239A1F',
    edge: '#0A4A03',
    edgeOpacity: 1,
    rib: '#CDF0C9',
    ribOpacity: 0.5,
    plinth: '#E5A823',
    finial: '#E5A823',
  },
  locked: {
    dome: 'var(--sw-surface-2)',
    edge: 'var(--sw-muted)',
    edgeOpacity: 0.55,
    rib: 'var(--sw-muted)',
    ribOpacity: 0.3,
    plinth: 'var(--sw-line)',
    finial: 'var(--sw-muted)',
  },
};

/**
 * A lesson node shaped like a tiled Samarkand dome.
 * active = turquoise tile with gold finial and pulsing ring,
 * done = watermelon green with a check, locked = muted with a padlock.
 */
export function DomeNode({ index, title, status, ariaLabel, onOpen }: DomeNodeProps) {
  const { t } = useI18n();
  const p = PALETTES[status];
  const inactive = status === 'locked';

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={ariaLabel}
      aria-haspopup="dialog"
      className={cn(
        'group relative flex w-36 cursor-pointer flex-col items-center gap-0.5 rounded-3xl px-1 py-1.5 text-center transition-transform duration-150',
        inactive ? 'hover:-translate-y-0.5' : 'hover:-translate-y-1 active:translate-y-0',
      )}
    >
      <span className="relative flex size-24 items-center justify-center">
        {status === 'active' ? (
          <span aria-hidden="true" className="absolute inset-2 animate-ring rounded-full border-[3px] border-primary" />
        ) : null}
        <svg viewBox="0 0 96 104" className="size-24 overflow-visible" aria-hidden="true" focusable="false">
          {/* Finial */}
          <path d="M 48 3 V 9" stroke={p.finial} strokeWidth="3" strokeLinecap="round" />
          <circle cx="48" cy="4.5" r="4" fill={p.finial} stroke={p.edge} strokeOpacity={p.edgeOpacity} strokeWidth="2" />
          {/* Plinth */}
          <rect x="6" y="86" width="84" height="14" rx="5" fill={p.plinth} stroke={p.edge} strokeOpacity={p.edgeOpacity} strokeWidth="2.5" />
          {/* Dome */}
          <path
            d="M 12 86 V 56 C 12 32 34 14 48 12 C 62 14 84 32 84 56 V 86 Z"
            fill={p.dome}
            stroke={p.edge}
            strokeOpacity={p.edgeOpacity}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Tile ribs */}
          <g fill="none" stroke={p.rib} strokeOpacity={p.ribOpacity} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 22 80 V 58 C 22 43 36 29 48 25 C 60 29 74 43 74 58 V 80" />
            <path d="M 32 80 V 60 C 32 49 40 40 48 37 C 56 40 64 49 64 60 V 80" />
            <path d="M 12 72 H 22 M 74 72 H 84" />
          </g>
          {/* Base shadow line */}
          <path d="M 14 86 H 82" stroke={p.edge} strokeOpacity={inactive ? 0 : 0.35} strokeWidth="2" />
        </svg>
        {/* Centre mark: lesson number, padlock or check */}
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center pb-2.5" aria-hidden="true">
          {status === 'locked' ? (
            <Icon name="lock" size={26} className="text-muted" />
          ) : status === 'done' ? (
            <Icon name="check" size={30} strokeWidth={3.2} className="text-white drop-shadow-[0_2px_0_rgb(0_0_0/0.25)]" />
          ) : (
            <span className="text-[1.9rem] leading-none font-extrabold text-white drop-shadow-[0_2px_0_rgb(7_90_105/0.9)]">
              {index}
            </span>
          )}
        </span>
      </span>

      <span
        className={cn(
          'mt-0.5 max-w-full truncate rounded-full px-3 py-1 text-sm leading-tight font-bold',
          status === 'active' && 'bg-primary text-on-primary',
          status === 'done' && 'bg-melon-soft text-melon',
          status === 'locked' && 'bg-surface-2 text-ink-soft',
        )}
      >
        {title}
      </span>
      {status === 'active' ? (
        <span className="text-xs leading-tight font-bold text-primary">{t.common.active}</span>
      ) : status === 'done' ? (
        <span className="text-xs leading-tight font-bold text-melon">{t.common.done}</span>
      ) : null}
    </button>
  );
}
