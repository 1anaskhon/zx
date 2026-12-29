import { cn } from '../../lib/cn';

export interface BrandMarkProps {
  size?: number;
  className?: string;
}

/**
 * Small brand glyph: a swallow in flight inside a turquoise tile.
 * Decorative — the app name is always written next to it.
 */
export function BrandMark({ size = 36, className }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0', className)}
    >
      <rect width="48" height="48" rx="14" fill="var(--sw-primary)" />
      <path
        d="M10 22c6-7 13-8 18-5 3-3 6-5 10-6-2 4-5 7-8 9 3 2 5 5 6 9-4-2-7-4-9-7-4 5-10 9-17 9 4-3 7-6 8-9z"
        fill="#FBF6EA"
      />
      <path d="M26 18c1.5-1 3-1.5 4.6-1.6-.9 1.4-2 2.5-3.3 3.2z" fill="#F2692C" />
      <circle cx="20.5" cy="21" r="1.3" fill="#0D214A" />
    </svg>
  );
}
