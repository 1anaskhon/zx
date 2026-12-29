import type { CourseMeta } from '../../content/types';
import { cn } from '../../lib/cn';

export interface CourseTileProps {
  course: CourseMeta;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZES = {
  sm: 'size-9 rounded-xl text-xs',
  md: 'size-11 rounded-2xl text-sm',
  lg: 'size-12 rounded-2xl text-base',
} as const;

/** Coloured course tile with the short course badge (Py, JS, C# …). */
export function CourseTile({ course, size = 'md', className }: CourseTileProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex shrink-0 items-center justify-center font-mono font-extrabold tracking-tight shadow-[inset_0_-3px_0_rgb(0_0_0/0.2)]',
        SIZES[size],
        className,
      )}
      style={{ backgroundColor: course.color, color: course.ink }}
    >
      {course.badge}
    </span>
  );
}
