import type { ButtonHTMLAttributes, Ref } from 'react';
import { cn } from '../../lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'icon';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary shadow-[0_4px_0_0_var(--sw-primary-edge)] hover:bg-primary-hover ' +
    'active:translate-y-[2px] active:shadow-[0_2px_0_0_var(--sw-primary-edge)] disabled:shadow-[0_2px_0_0_var(--sw-primary-edge)]',
  secondary:
    'bg-surface text-ink border-2 border-line shadow-[0_4px_0_0_var(--sw-line-edge)] hover:bg-surface-2 ' +
    'active:translate-y-[2px] active:shadow-[0_2px_0_0_var(--sw-line-edge)] disabled:shadow-[0_2px_0_0_var(--sw-line-edge)]',
  ghost: 'bg-transparent text-primary hover:bg-primary-soft',
  icon: 'bg-surface text-ink border-2 border-line shadow-[0_3px_0_0_var(--sw-line-edge)] hover:bg-surface-2 active:translate-y-[1px] active:shadow-[0_2px_0_0_var(--sw-line-edge)] disabled:shadow-[0_2px_0_0_var(--sw-line-edge)]',
};

const SIZES: Record<ButtonVariant, Record<ButtonSize, string>> = {
  primary: {
    sm: 'h-10 px-4 text-sm rounded-xl',
    md: 'h-12 px-5 text-base rounded-2xl',
    lg: 'h-14 px-6 text-lg rounded-2xl',
  },
  secondary: {
    sm: 'h-10 px-4 text-sm rounded-xl',
    md: 'h-12 px-5 text-base rounded-2xl',
    lg: 'h-14 px-6 text-lg rounded-2xl',
  },
  ghost: {
    sm: 'h-10 px-3 text-sm rounded-xl',
    md: 'h-12 px-4 text-base rounded-2xl',
    lg: 'h-14 px-5 text-lg rounded-2xl',
  },
  icon: {
    sm: 'size-10 rounded-xl',
    md: 'size-11 rounded-2xl',
    lg: 'size-12 rounded-2xl',
  },
};

/**
 * Main action button.
 * Variants: primary (filled turquoise), secondary (outlined), ghost (text only),
 * icon (square, icon only — always give it an aria-label).
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  type = 'button',
  ref,
  ...rest
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-semibold select-none',
        'transition-[transform,background-color,color,border-color,box-shadow] duration-150',
        'disabled:cursor-not-allowed disabled:opacity-60 disabled:saturate-[0.65]',
        VARIANTS[variant],
        SIZES[variant][size],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    />
  );
}
