import { cn } from '../../lib/cn';

export interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
}

const ROUNDED: Record<NonNullable<SkeletonProps['rounded']>, string> = {
  sm: 'rounded-md',
  md: 'rounded-xl',
  lg: 'rounded-2xl',
  full: 'rounded-full',
};

export function Skeleton({ className, width, height, rounded = 'md' }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse bg-surface-2', ROUNDED[rounded], className)}
      style={{ width, height }}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border-2 border-line bg-surface p-5">
      <Skeleton height="1.25rem" width="60%" />
      <Skeleton height="0.9rem" width="90%" />
      <Skeleton height="0.9rem" width="75%" />
      <Skeleton height="2.5rem" width="100%" rounded="lg" />
    </div>
  );
}