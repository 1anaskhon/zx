import { CHAPAN_STYLES, type ChapanStyleId } from './styles';

export interface ChapanProps {
  style: ChapanStyleId;
  /** Unique per mascot instance (from useId) so SVG ids never collide. */
  idPrefix: string;
}

/* Geometry lives in the mascot's 240 × 280 coordinate space. */
const LEFT_PANEL =
  'M 108 132 L 86 138 C 60 150 48 178 50 208 C 52 230 62 246 80 252 L 118 252 ' +
  'C 112 228 108 206 106 184 C 104 164 104 148 108 132 Z';
const RIGHT_PANEL =
  'M 132 132 L 154 138 C 180 150 192 178 190 208 C 188 230 178 246 160 252 L 122 252 ' +
  'C 128 228 132 206 134 184 C 136 164 136 148 132 132 Z';

/** Collar trim along the open front edge. */
const LEFT_FRONT_TRIM = 'M 108 135 C 104 150 104 166 106 184 C 108 206 112 228 118 250';
const RIGHT_FRONT_TRIM = 'M 132 135 C 136 150 136 166 134 184 C 132 206 128 228 122 250';
/** Hem trim. */
const LEFT_HEM_TRIM = 'M 82 250.5 C 96 252 108 252 117 250.5';
const RIGHT_HEM_TRIM = 'M 158 250.5 C 144 252 132 252 123 250.5';

/**
 * Chapan robe — a separate SVG layer over the belly and under the wings,
 * so the shop can swap fabrics later without touching the bird.
 */
export function Chapan({ style, idPrefix }: ChapanProps) {
  const s = CHAPAN_STYLES[style];
  const patternId = `${idPrefix}-chapan-${style}`;

  const stripes =
    s.fabric === 'atlas' ? (
      <>
        <rect width="18" height="18" fill={s.weave} />
        <rect x="0" width="4" height="18" fill={s.accent} />
        <rect x="8" width="3" height="18" fill={s.trim} />
        <rect x="14" width="2.4" height="18" fill={s.thread} />
        <circle cx="6" cy="9" r="1.3" fill={s.accent} />
        <circle cx="12.5" cy="4" r="1" fill={s.accent} />
      </>
    ) : s.fabric === 'adras' ? (
      <>
        <rect width="16" height="16" fill={s.weave} />
        <rect x="0" width="3.2" height="16" fill={s.accent} />
        <rect x="6.5" width="2.4" height="16" fill={s.trim} />
        <rect x="11" width="3" height="16" fill={s.thread} />
        <path d="M 3.2 0 L 6.5 4 M 3.2 8 L 6.5 12 M 8.9 2 L 11 5" stroke={s.accent} strokeWidth="1" fill="none" />
      </>
    ) : (
      <>
        <rect width="14" height="14" fill={s.weave} />
        <rect x="0" width="1.6" height="14" fill={s.accent} />
        <rect x="7" width="1" height="14" fill={s.thread} />
        <rect x="10.5" width="1" height="14" fill={s.thread} />
      </>
    );

  return (
    <g>
      <defs>
        <pattern id={patternId} width={s.fabric === 'atlas' ? 18 : s.fabric === 'adras' ? 16 : 14} height={s.fabric === 'atlas' ? 18 : s.fabric === 'adras' ? 16 : 14} patternUnits="userSpaceOnUse">
          {stripes}
        </pattern>
      </defs>

      {/* Front panels */}
      <path d={LEFT_PANEL} fill={`url(#${patternId})`} stroke={s.outline} strokeWidth="2.8" strokeLinejoin="round" />
      <path d={RIGHT_PANEL} fill={`url(#${patternId})`} stroke={s.outline} strokeWidth="2.8" strokeLinejoin="round" />

      {/* Collar and hem trim */}
      <g fill="none" stroke={s.trim} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d={LEFT_FRONT_TRIM} />
        <path d={RIGHT_FRONT_TRIM} />
        <path d={LEFT_HEM_TRIM} />
        <path d={RIGHT_HEM_TRIM} />
      </g>
      {/* Thin inner line on the trim for a woven look */}
      <g fill="none" stroke={s.outline} strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round">
        <path d={LEFT_FRONT_TRIM} />
        <path d={RIGHT_FRONT_TRIM} />
      </g>

      {/* Collar seam */}
      <path d="M 88 141 C 98 148 104 156 108 166" fill="none" stroke={s.outline} strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      <path d="M 152 141 C 142 148 136 156 132 166" fill="none" stroke={s.outline} strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}
