import { useId } from 'react';
import { cn } from '../../lib/cn';

/**
 * Uzbek ornament accents: girih geometry, islimi florals, suzani and
 * atlas/adras fabric bands.
 *
 * RULE: these are decoration only. Place them in headers, corner masks or as
 * dividers. Never put body text or code on top of a pattern.
 */

export interface GirihBandProps {
  className?: string;
  /** Any CSS colour; defaults to the current text colour. */
  color?: string;
  /** Tile size in px. */
  tile?: number;
}

/** Horizontal girih star band, faded at both ends. */
export function GirihBand({ className, color = 'currentColor', tile = 44 }: GirihBandProps) {
  const id = useId();
  return (
    <svg aria-hidden="true" focusable="false" className={cn('block h-full w-full', className)}>
      <defs>
        <pattern id={id} width={tile} height={tile} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round">
            <rect x={tile * 0.22} y={tile * 0.22} width={tile * 0.56} height={tile * 0.56} />
            <rect
              x={tile * 0.22}
              y={tile * 0.22}
              width={tile * 0.56}
              height={tile * 0.56}
              transform={`rotate(45 ${tile / 2} ${tile / 2})`}
            />
            <circle cx={tile / 2} cy={tile / 2} r={tile * 0.08} />
            <path
              d={`M0 ${tile * 0.5}H${tile * 0.09}M${tile * 0.91} ${tile * 0.5}H${tile}M${tile * 0.5} 0V${tile * 0.09}M${tile * 0.5} ${tile * 0.91}V${tile}`}
            />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export interface GirihBackdropProps {
  className?: string;
  color?: string;
  tile?: number;
}

/**
 * Girih field for decorated header areas. Apply a CSS mask on the wrapper so
 * the pattern dissolves before any text or code begins.
 */
export function GirihBackdrop({ className, color = 'currentColor', tile = 46 }: GirihBackdropProps) {
  const id = useId();
  const size = tile;
  const s = size;
  return (
    <svg aria-hidden="true" focusable="false" className={cn('block h-full w-full', className)}>
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round">
            <path d={`M${s / 2} 0L${s} ${s / 2}L${s / 2} ${s}L0 ${s / 2}Z`} />
            <path d={`M${s * 0.2} ${s * 0.2}H${s * 0.8}V${s * 0.8}H${s * 0.2}Z`} />
            <circle cx={s / 2} cy={s / 2} r={s * 0.07} />
            <path
              d={`M0 0L${s * 0.2} ${s * 0.2}M${s} 0L${s * 0.8} ${s * 0.2}M0 ${s}L${s * 0.2} ${s * 0.8}M${s} ${s}L${s * 0.8} ${s * 0.8}`}
            />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export interface IslimiCornerProps {
  /** Which corner the vine grows from. */
  corner?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  color?: string;
}

/** Islimi vine: a curling stem with leaves, a rosette and buds. */
export function IslimiCorner({ corner = 'top-right', className, color = 'currentColor' }: IslimiCornerProps) {
  const flipX = corner === 'top-left' || corner === 'bottom-left';
  const flipY = corner === 'bottom-left' || corner === 'bottom-right';
  return (
    <svg
      viewBox="0 0 140 140"
      aria-hidden="true"
      focusable="false"
      className={cn('pointer-events-none size-full', className)}
      style={{ transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})` }}
    >
      <g fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M138 10C112 8 84 14 64 28C46 41 36 58 34 76" />
        <path d="M138 34C118 34 100 40 86 52" />
        <path d="M76 20C70 32 62 40 50 46" />
        <path d="M34 76C33 86 38 94 48 98" />
        <path d="M48 98C58 101 68 97 72 86" />
        <path d="M72 86C75 78 72 70 64 68" />
        <path d="M86 52C96 56 100 66 96 76" />
        <path d="M64 28C62 38 66 46 76 50" />
      </g>
      <g fill={color}>
        <circle cx="48" cy="66" r="3.4" />
        <circle cx="33" cy="70" r="2.4" />
        <circle cx="40" cy="56" r="2.4" />
        <circle cx="104" cy="24" r="2.8" />
        <circle cx="60" cy="12" r="2.4" />
        <circle cx="96" cy="76" r="2.6" />
        <circle cx="112" cy="64" r="2" />
      </g>
      {/* Leaves */}
      <g fill={color} opacity="0.9">
        <path d="M74 34C82 32 88 36 90 42C82 44 76 42 72 38Z" />
        <path d="M22 84C28 82 34 84 38 88C32 92 26 92 22 88Z" />
        <path d="M96 88C102 84 108 84 114 86C110 92 102 94 96 92Z" />
      </g>
      {/* Rosette */}
      <g transform="translate(104 108)" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round">
        <circle cx="0" cy="0" r="5" fill={color} stroke="none" />
        <path d="M0-8C5-14 12-13 14-9C9-5 4-5 0-8Z" />
        <path d="M8 0C14 5 13 12 9 14C5 9 5 4 8 0Z" />
        <path d="M0 8C-5 14-12 13-14 9C-9 5-4 5 0 8Z" />
        <path d="M-8 0C-14-5-13-12-9-14C-5-9-5-4-8 0Z" />
      </g>
    </svg>
  );
}

export interface AtlasBandProps {
  className?: string;
  /** Fabric colourway. */
  variant?: 'atlas' | 'adras' | 'lapis';
}

const FABRICS: Record<NonNullable<AtlasBandProps['variant']>, string> = {
  atlas:
    'repeating-linear-gradient(90deg, #b92e2a 0 10px, #f6e3b4 10px 14px, #b92e2a 14px 22px, #e5a823 22px 28px, #0f9db5 28px 32px, #f6e3b4 32px 35px)',
  adras:
    'repeating-linear-gradient(90deg, #0f6f7e 0 8px, #f6e3b4 8px 11px, #0f6f7e 11px 16px, #e5a823 16px 20px, #16407a 20px 24px, #f6e3b4 24px 27px)',
  lapis:
    'repeating-linear-gradient(90deg, #14284f 0 9px, #e5a823 9px 11px, #14284f 11px 22px, #2d4a8a 22px 28px, #e5a823 28px 30px)',
};

/** Strip of atlas / adras / lapis fabric, shaped like a woven ribbon. */
export function AtlasBand({ className, variant = 'atlas' }: AtlasBandProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('h-2.5 w-full rounded-full border border-black/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]', className)}
      style={{ backgroundImage: FABRICS[variant] }}
    />
  );
}

export interface SuzaniDividerProps {
  className?: string;
  color?: string;
}

/** Symmetric suzani-style divider: two medallions and a central lozenge. */
export function SuzaniDivider({ className, color = 'currentColor' }: SuzaniDividerProps) {
  return (
    <svg
      viewBox="0 0 200 28"
      aria-hidden="true"
      focusable="false"
      className={cn('block h-7 w-full', className)}
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Lines */}
      <path d="M4 14H62M138 14H196" />
      {/* Centre lozenge */}
      <path d="M100 4L112 14L100 24L88 14Z" fill={color} fillOpacity="0.14" />
      <circle cx="100" cy="14" r="2.6" fill={color} stroke="none" />
      {/* Left medallion */}
      <g>
        <circle cx="76" cy="14" r="6" fill={color} fillOpacity="0.14" />
        <circle cx="76" cy="14" r="2" fill={color} stroke="none" />
        <path d="M76 4V8M76 20V24M66 14H70M82 14H86" />
        <path d="M69 7C71 9 71 11 70 12M83 21C81 19 81 17 82 16" />
      </g>
      {/* Right medallion (mirror) */}
      <g transform="translate(200 0) scale(-1 1)">
        <circle cx="76" cy="14" r="6" fill={color} fillOpacity="0.14" />
        <circle cx="76" cy="14" r="2" fill={color} stroke="none" />
        <path d="M76 4V8M76 20V24M66 14H70M82 14H86" />
        <path d="M69 7C71 9 71 11 70 12M83 21C81 19 81 17 82 16" />
      </g>
    </svg>
  );
}
