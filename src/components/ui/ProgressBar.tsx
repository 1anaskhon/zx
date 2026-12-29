import { cn } from '../../lib/cn';

export interface ProgressBarProps {
  value: number;
  max: number;
  /** Accessible name, e.g. "Unit progress". */
  label: string;
  tone?: 'primary' | 'gold' | 'melon';
  size?: 'sm' | 'md';
  className?: string;
}

const TONES = {
  primary: 'bg-primary',
  gold: 'bg-accent',
  melon: 'bg-melon',
} as const;

/** Horizontal progress bar with progressbar semantics. */
export function ProgressBar({ value, max, label, tone = 'primary', size = 'md', className }: ProgressBarProps) {
  const safeMax = Math.max(1, max);
  const safeValue = Math.min(Math.max(0, value), safeMax);
  const percent = Math.round((safeValue / safeMax) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={safeValue}
      aria-valuetext={`${percent}%`}
      className={cn('w-full overflow-hidden rounded-full bg-[var(--sw-ring-track)]', size === 'sm' ? 'h-2' : 'h-3', className)}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-500 ease-out', TONES[tone])}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
