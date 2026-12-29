import { cn } from '../../lib/cn';

export interface WatermelonProps {
  /** 'full' = a life left, 'lost' = a life spent. */
  state?: 'full' | 'lost';
  size?: number;
  className?: string;
}

/** A watermelon slice — one life. */
export function Watermelon({ state = 'full', size = 22, className }: WatermelonProps) {
  const lost = state === 'lost';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0', className)}
    >
      {/* Rind */}
      <path
        d="M2.5 5.5a16 16 0 0 1 19 0c-.9 8-8 14.5-19 0z"
        fill={lost ? 'var(--sw-line)' : '#0D7303'}
        stroke={lost ? 'var(--sw-line)' : '#075101'}
        strokeWidth="1.2"
        strokeLinejoin="round"
        transform="rotate(180 12 12)"
      />
      {/* Flesh */}
      <path
        d="M5 7.7a12.4 12.4 0 0 1 14 0c-.9 5.6-6 10-14 0z"
        fill={lost ? 'var(--sw-surface-2)' : '#EF4B4B'}
        transform="rotate(180 12 12)"
      />
      {!lost ? (
        <>
          <circle cx="9.3" cy="13.4" r="1" fill="#2A1205" />
          <circle cx="13.6" cy="14.2" r="1" fill="#2A1205" />
          <circle cx="12" cy="10.9" r="0.9" fill="#2A1205" />
        </>
      ) : null}
    </svg>
  );
}
