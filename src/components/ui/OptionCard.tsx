import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from './Icon';

export interface OptionCardProps {
  selected: boolean;
  onSelect: () => void;
  title: string;
  description?: string;
  /** Leading visual (course tile, language badge, …). */
  leading?: ReactNode;
  /** Short tag shown next to the title. */
  tag?: ReactNode;
  /** Use role="radio" inside a radiogroup (single choice) or "checkbox". */
  role?: 'radio' | 'checkbox';
  className?: string;
}

/**
 * Large, touch-friendly selectable card used in onboarding and settings.
 * Renders as a button; the parent group provides the radio semantics.
 */
export function OptionCard({
  selected,
  onSelect,
  title,
  description,
  leading,
  tag,
  role = 'radio',
  className,
}: OptionCardProps) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        'flex w-full cursor-pointer items-center gap-3 rounded-2xl border-2 p-3.5 text-left sm:p-4',
        'transition-[background-color,border-color,transform] duration-150 active:scale-[0.99]',
        selected
          ? 'border-primary bg-primary-soft shadow-[0_3px_0_0_var(--sw-primary)]'
          : 'border-line bg-surface hover:border-primary/60 hover:bg-surface-2',
        className,
      )}
    >
      {leading ? <span className="shrink-0">{leading}</span> : null}
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-base leading-snug font-bold text-ink">{title}</span>
          {tag}
        </span>
        {description ? (
          <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{description}</span>
        ) : null}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'flex size-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
          selected ? 'border-primary bg-primary text-on-primary' : 'border-line bg-surface text-transparent',
        )}
      >
        <Icon name="check" size={14} strokeWidth={3} />
      </span>
    </button>
  );
}
