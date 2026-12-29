import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export type PillTone = 'gold' | 'melon' | 'primary' | 'neutral';

const TONES: Record<PillTone, string> = {
  gold: 'bg-accent-soft text-[color:var(--sw-on-accent)] dark:text-accent',
  melon: 'bg-melon-soft text-melon',
  primary: 'bg-primary-soft text-primary',
  neutral: 'bg-surface-2 text-ink-soft',
};

export interface PillProps {
  tone?: PillTone;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Small rounded label for tags and statuses. */
export function Pill({ tone = 'neutral', icon, children, className }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs leading-none font-bold whitespace-nowrap',
        TONES[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
