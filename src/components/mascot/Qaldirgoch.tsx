import { useId } from 'react';
import { cn } from '../../lib/cn';
import { Chapan } from './Chapan';
import { Doppi } from './Doppi';
import type { ChapanStyleId, DoppiStyleId } from './styles';

export type MascotState = 'greeting' | 'happy' | 'celebrating' | 'thinking' | 'sad' | 'sleeping';

export interface QaldirgochProps {
  state?: MascotState;
  /** Do‘ppi style layer. Default: Chust do‘ppi with white pepper ornaments. */
  doppi?: DoppiStyleId;
  /** Chapan robe layer. Default: none. */
  chapan?: ChapanStyleId | 'none';
  /** Rendered height in px. Width follows the 240:280 viewBox. */
  size?: number;
  /** Accessible name. When omitted the drawing is decorative (aria-hidden). */
  title?: string;
  /** Gentle floating motion. Turned off automatically for reduced-motion users. */
  float?: boolean;
  className?: string;
}

/* Palette — kept in sync with the --color-swallow-* tokens in index.css. */
const BACK = '#22395C';
const BACK_SHEEN = '#41629A';
const OUTLINE = '#13233E';
const ORANGE = '#F2692C';
const CHEEK = '#F9A26B';
const BELLY = '#FBF6EA';
const BELLY_SHADE = '#E8DDC6';
const BEAK = '#F6B23E';
const BEAK_LOWER = '#E8952C';
const MOUTH = '#7A2A1C';
const TONGUE = '#EE7F70';
const FOOT = '#F0A13A';
const IRIS = '#1C2E52';
const PUPIL = '#0E1B33';
const EYE_WHITE = '#FFFDF7';
const TEAR = '#7FD3F0';

/** Wing rotation (degrees) around each shoulder for every state. */
const WING_ANGLES: Record<MascotState, { left: number; right: number }> = {
  greeting: { left: -60, right: 6 },
  happy: { left: -14, right: 14 },
  celebrating: { left: -64, right: 64 },
  thinking: { left: 4, right: -34 },
  sad: { left: 16, right: -16 },
  sleeping: { left: 8, right: -8 },
};

/** A tapered, round-tipped feather from (x1, y1) to (x2, y2). */
function feather(x1: number, y1: number, x2: number, y2: number, w: number): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const px = (-dy / len) * w;
  const py = (dx / len) * w;
  const cx1 = x1 + dx * 0.58 + px;
  const cy1 = y1 + dy * 0.58 + py;
  const cx2 = x1 + dx * 0.58 - px;
  const cy2 = y1 + dy * 0.58 - py;
  return `M ${x1} ${y1} Q ${cx1.toFixed(2)} ${cy1.toFixed(2)} ${x2} ${y2} Q ${cx2.toFixed(2)} ${cy2.toFixed(2)} ${x1} ${y1} Z`;
}

/* Face mask: orange cheeks and throat, dipping between the eyes. */
const FACE_PATH =
  'M 57 122 C 55 96 74 86 93 95 C 105 84 135 84 147 95 C 166 86 185 96 183 122 ' +
  'C 183 154 158 178 120 181 C 82 178 57 154 57 122 Z';

/* Throat patch that runs from under the beak down over the top of the belly. */
const THROAT_PATH = 'M 88 148 C 90 168 102 184 120 198 C 138 184 150 168 152 148 Z';

const WING_FEATHERS = [
  { o: [72, 180], tip: [28, 162], w: 9 },
  { o: [70, 188], tip: [20, 184], w: 9 },
  { o: [70, 198], tip: [22, 206], w: 9 },
  { o: [72, 208], tip: [38, 224], w: 8 },
  { o: [76, 216], tip: [58, 236], w: 7 },
] as const;

/** Left wing, drawn in its neutral pose. Mirror it for the right wing. */
function WingShape() {
  return (
    <g>
      <ellipse cx="68" cy="200" rx="22" ry="36" fill={BACK} stroke={OUTLINE} strokeWidth="2.8" />
      {[...WING_FEATHERS].reverse().map((f) => (
        <path
          key={`${f.tip[0]}-${f.tip[1]}`}
          d={feather(f.o[0], f.o[1], f.tip[0], f.tip[1], f.w)}
          fill={BACK}
          stroke={OUTLINE}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      ))}
      {/* Feather sheen near the tips */}
      <g fill="none" stroke={BACK_SHEEN} strokeWidth="1.8" strokeLinecap="round">
        {WING_FEATHERS.map((f) => {
          const x1 = f.tip[0] + (f.o[0] - f.tip[0]) * 0.16;
          const y1 = f.tip[1] + (f.o[1] - f.tip[1]) * 0.16;
          const x2 = f.tip[0] + (f.o[0] - f.tip[0]) * 0.42;
          const y2 = f.tip[1] + (f.o[1] - f.tip[1]) * 0.42;
          return <path key={`${f.tip[0]}-sheen`} d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`} />;
        })}
      </g>
    </g>
  );
}

function Lashes() {
  return (
    <g fill="none" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round">
      <path d="M 73 108 L 66 102" />
      <path d="M 77 103 L 73 95" />
      <path d="M 82 100 L 81 92" />
      <path d="M 167 108 L 174 102" />
      <path d="M 163 103 L 167 95" />
      <path d="M 158 100 L 159 92" />
    </g>
  );
}

function OpenEye({ cx, cy, lookX = 0, lookY = 0 }: { cx: number; cy: number; lookX?: number; lookY?: number }) {
  const ix = cx + 2 + lookX;
  const iy = cy + 2 + lookY;
  return (
    <g>
      <circle cx={cx} cy={cy} r="21" fill={EYE_WHITE} stroke={OUTLINE} strokeWidth="3" />
      <circle cx={ix} cy={iy} r="12.5" fill={IRIS} />
      <circle cx={ix} cy={iy} r="6.5" fill={PUPIL} />
      <circle cx={ix - 6} cy={iy - 7} r="4.8" fill="#FFFFFF" />
      <circle cx={ix + 6.5} cy={iy + 7} r="2.2" fill="#FFFFFF" opacity="0.9" />
    </g>
  );
}

function Eyes({ state }: { state: MascotState }) {
  switch (state) {
    case 'happy':
    case 'celebrating':
      return (
        <g fill="none" stroke={OUTLINE} strokeWidth="5.5" strokeLinecap="round">
          <path d="M 78 123 Q 92 105 106 123" />
          <path d="M 134 123 Q 148 105 162 123" />
        </g>
      );
    case 'sleeping':
      return (
        <g fill="none" stroke={OUTLINE} strokeWidth="5.5" strokeLinecap="round">
          <path d="M 78 119 Q 92 133 106 119" />
          <path d="M 134 119 Q 148 133 162 119" />
        </g>
      );
    case 'thinking':
      return (
        <g>
          <OpenEye cx={92} cy={119} lookX={3} lookY={-4} />
          <OpenEye cx={148} cy={119} lookX={3} lookY={-4} />
          <Lashes />
        </g>
      );
    case 'sad':
      return (
        <g>
          <OpenEye cx={92} cy={120} lookY={2} />
          <OpenEye cx={148} cy={120} lookY={2} />
          <Lashes />
          {/* Raised inner brows */}
          <g fill="none" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round">
            <path d="M 72 103 L 89 96" />
            <path d="M 168 103 L 151 96" />
          </g>
          {/* Tear */}
          <path
            d="M 78 132 C 82 138 85 142 85 146 A 7 7 0 1 1 71 146 C 71 142 74 138 78 132 Z"
            fill={TEAR}
            stroke="#2C7FA6"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="75" cy="146" r="2.2" fill="#FFFFFF" opacity="0.85" />
        </g>
      );
    default:
      return (
        <g>
          <OpenEye cx={92} cy={119} />
          <OpenEye cx={148} cy={119} />
          <Lashes />
        </g>
      );
  }
}

function Beak({ state }: { state: MascotState }) {
  const open = state === 'greeting' || state === 'happy' || state === 'celebrating';

  if (open) {
    return (
      <g>
        {/* Open mouth */}
        <ellipse cx="121" cy="144" rx="10" ry="6.5" fill={MOUTH} stroke={OUTLINE} strokeWidth="2.2" />
        <ellipse cx="121" cy="147" rx="5.5" ry="2.8" fill={TONGUE} />
        {/* Lower beak */}
        <path
          d="M 108 140 C 112 159 132 159 136 140 L 130 142 C 128 150 116 150 114 142 Z"
          fill={BEAK_LOWER}
          stroke={OUTLINE}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Upper beak */}
        <path
          d="M 104 136 C 110 128 130 127 137 135 C 128 140 113 141 104 136 Z"
          fill={BEAK}
          stroke={OUTLINE}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M 110 132 C 114 130 120 130 124 131" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    );
  }

  return (
    <g>
      {/* Closed lower beak */}
      <path
        d="M 110 138 C 114 147 128 147 133 138 C 126 142 116 142 110 138 Z"
        fill={BEAK_LOWER}
        stroke={OUTLINE}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Upper beak */}
      <path
        d="M 104 136 C 110 128 130 127 137 135 C 128 140 113 141 104 136 Z"
        fill={BEAK}
        stroke={OUTLINE}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {state === 'sad' ? (
        <path d="M 112 151 Q 121 146 130 151" fill="none" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
      ) : null}
      {state === 'thinking' ? (
        <path d="M 134 131 Q 141 129 146 132" fill="none" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" />
      ) : null}
    </g>
  );
}

/** Decorative extras that sit outside the body: sparkles, confetti, zzz, thought bubble. */
function StateExtras({ state }: { state: MascotState }) {
  switch (state) {
    case 'happy':
      return (
        <g fill="#E5A823" className="animate-twinkle" style={{ transformOrigin: '30px 70px' }}>
          <path d="M 30 54 L 34 66 L 46 70 L 34 74 L 30 86 L 26 74 L 14 70 L 26 66 Z" />
          <path d="M 206 62 L 209 71 L 218 74 L 209 77 L 206 86 L 203 77 L 194 74 L 203 71 Z" fill="#0F9DB5" />
        </g>
      );
    case 'celebrating':
      return (
        <g>
          <g className="animate-twinkle" style={{ transformOrigin: '30px 64px' }}>
            <path d="M 28 44 L 33 58 L 47 63 L 33 68 L 28 82 L 23 68 L 9 63 L 23 58 Z" fill="#E5A823" />
            <circle cx="52" cy="94" r="5" fill="#0F9DB5" />
            <circle cx="16" cy="94" r="3.5" fill="#F2692C" />
          </g>
          <g className="animate-twinkle" style={{ transformOrigin: '210px 70px', animationDelay: '0.6s' }}>
            <path d="M 210 40 L 214 54 L 228 58 L 214 62 L 210 76 L 206 62 L 192 58 L 206 54 Z" fill="#0F9DB5" />
            <rect x="48" y="26" width="8" height="8" rx="2" fill="#0D7303" transform="rotate(24 52 30)" />
            <rect x="186" y="90" width="9" height="9" rx="2" fill="#F2692C" transform="rotate(-18 190 94)" />
          </g>
          <g className="animate-twinkle" style={{ transformOrigin: '120px 22px', animationDelay: '1.1s' }}>
            <circle cx="112" cy="16" r="4" fill="#E5A823" />
            <circle cx="134" cy="20" r="3" fill="#F2692C" />
            <circle cx="90" cy="34" r="3.5" fill="#0F9DB5" />
          </g>
        </g>
      );
    case 'thinking':
      return (
        <g>
          <circle cx="192" cy="70" r="3.2" fill={EYE_WHITE} stroke={OUTLINE} strokeWidth="2.4" />
          <circle cx="200" cy="60" r="4.6" fill={EYE_WHITE} stroke={OUTLINE} strokeWidth="2.4" />
          <ellipse cx="214" cy="42" rx="22" ry="15" fill={EYE_WHITE} stroke={OUTLINE} strokeWidth="2.6" />
          <g fill="#0D214A">
            <circle cx="205" cy="43" r="2.4" />
            <circle cx="214" cy="43" r="2.4" />
            <circle cx="223" cy="43" r="2.4" />
          </g>
        </g>
      );
    case 'sleeping':
      return (
        <g fill="#E5A823" fontWeight="800" fontFamily="inherit">
          <text x="182" y="92" fontSize="23" className="animate-z" style={{ animationDelay: '0s' }}>
            Z
          </text>
          <text x="198" y="68" fontSize="17" className="animate-z" style={{ animationDelay: '0.7s' }}>
            z
          </text>
          <text x="211" y="48" fontSize="12" className="animate-z" style={{ animationDelay: '1.4s' }}>
            z
          </text>
        </g>
      );
    default:
      return null;
  }
}

/**
 * Qaldirg‘och — the Swallow mascot.
 *
 * Flat SVG built from separate layers: tail, feet, body, throat, optional
 * chapan robe, wings, head and the swappable do‘ppi. States only change poses,
 * eyes, beak and a few decorative extras, so the character stays consistent.
 */
export function Qaldirgoch({
  state = 'greeting',
  doppi = 'chust',
  chapan = 'none',
  size = 200,
  title,
  float = false,
  className,
}: QaldirgochProps) {
  const idPrefix = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const wings = WING_ANGLES[state];

  return (
    <svg
      viewBox="0 0 240 280"
      width={size}
      height={(size * 280) / 240}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      className={cn('block h-auto max-w-full overflow-visible select-none', float && 'animate-float', className)}
    >
      {/* Tail — forked, behind the body */}
      <g>
        <path
          d="M 148 212 C 178 220 208 232 236 250 C 216 250 200 248 184 244 C 192 254 200 262 208 271 C 182 262 154 246 138 228 Z"
          fill={BACK}
          stroke={OUTLINE}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M 160 228 C 184 236 206 244 228 249" fill="none" stroke={BACK_SHEEN} strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Feet */}
      <g fill="none" stroke={FOOT} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 98 244 L 98 264 M 98 264 L 87 272 M 98 264 L 98 274 M 98 264 L 109 272" />
        <path d="M 142 244 L 142 264 M 142 264 L 131 272 M 142 264 L 142 274 M 142 264 L 153 272" />
      </g>
      <g fill={OUTLINE} opacity="0.35">
        <circle cx="87" cy="272" r="2" />
        <circle cx="98" cy="274" r="2" />
        <circle cx="109" cy="272" r="2" />
        <circle cx="131" cy="272" r="2" />
        <circle cx="142" cy="274" r="2" />
        <circle cx="153" cy="272" r="2" />
      </g>

      {/* Body */}
      <ellipse cx="120" cy="190" rx="68" ry="70" fill={BACK} stroke={OUTLINE} strokeWidth="3" />

      {/* Belly */}
      <ellipse cx="120" cy="202" rx="46" ry="50" fill={BELLY} />
      <ellipse cx="120" cy="238" rx="31" ry="10" fill={BELLY_SHADE} opacity="0.7" />
      <path d="M 90 186 C 88 196 90 208 96 216" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />

      {/* Orange throat running down the chest */}
      <path d={THROAT_PATH} fill={ORANGE} />
      <path d="M 106 176 L 112 192 L 120 182 L 128 194 L 134 178" fill="none" stroke="#D8531C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />

      {/* Chapan robe layer (optional, swappable in the shop) */}
      {chapan !== 'none' ? <Chapan style={chapan} idPrefix={idPrefix} /> : null}

      {/* Left wing */}
      <g transform={`rotate(${wings.left} 76 168)`}>
        {state === 'greeting' ? (
          <g className="animate-wave" style={{ transformOrigin: '76px 168px' }}>
            <WingShape />
          </g>
        ) : (
          <WingShape />
        )}
      </g>
      {/* Right wing (mirrored) */}
      <g transform={`rotate(${wings.right} 164 168)`}>
        <g transform="translate(240 0) scale(-1 1)">
          <WingShape />
        </g>
      </g>

      {/* Head */}
      <g>
        <circle cx="120" cy="116" r="60" fill={BACK} stroke={OUTLINE} strokeWidth="3" />
        {/* Face mask */}
        <path d={FACE_PATH} fill={ORANGE} />
        {/* Soft orange shading under the mask rim */}
        <path d="M 70 100 C 80 92 88 92 95 97" fill="none" stroke="#FF8A4F" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M 170 100 C 160 92 152 92 145 97" fill="none" stroke="#FF8A4F" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        {/* Crest tufts poking out from under the do‘ppi */}
        <path d={feather(88, 99, 62, 86, 6)} fill={BACK} stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
        <path d={feather(93, 93, 73, 76, 5.5)} fill={BACK} stroke={OUTLINE} strokeWidth="2.6" strokeLinejoin="round" />
        {/* Cheeks */}
        <ellipse cx="72" cy="146" rx="8.5" ry="5" fill={CHEEK} />
        <ellipse cx="168" cy="146" rx="8.5" ry="5" fill={CHEEK} />
        <Eyes state={state} />
        <Beak state={state} />
      </g>

      {/* Do‘ppi layer (swappable in the shop) */}
      <Doppi style={doppi} idPrefix={idPrefix} />

      {/* State decorations */}
      <StateExtras state={state} />
    </svg>
  );
}
