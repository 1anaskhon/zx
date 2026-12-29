import type { HTMLAttributes, Ref } from 'react';
import { cn } from '../../lib/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** 'raised' adds the soft brand shadow used for hero cards. */
  tone?: 'default' | 'raised' | 'soft';
  padding?: 'none' | 'sm' | 'md';
  ref?: Ref<HTMLDivElement>;
}

const TONES = {
  default: 'bg-surface border-line shadow-soft',
  raised: 'bg-surface border-line shadow-lift',
  soft: 'bg-surface-2 border-line',
} as const;

const PADDING = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
} as const;

/** Rounded surface for grouped content. */
export function Card({ tone = 'default', padding = 'md', className, ref, ...rest }: CardProps) {
  return (
    <div
      ref={ref}
      className={cn('rounded-3xl border', TONES[tone], PADDING[padding], className)}
      {...rest}
    />
  );
}
