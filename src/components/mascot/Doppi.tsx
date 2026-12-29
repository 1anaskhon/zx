import { DOPPI_STYLES, type DoppiStyleId } from './styles';

export interface DoppiProps {
  style: DoppiStyleId;
  /** Unique per mascot instance (from useId) so SVG ids never collide. */
  idPrefix: string;
}

/* Geometry lives in the mascot's 240 × 280 coordinate space. */
const CAP_PATH =
  'M 63 75 C 59 56 62 42 72 36 C 92 24 148 24 168 36 C 178 42 181 56 177 75 C 152 82 88 82 63 75 Z';
/** Band fill: its top edge follows the top ornament line exactly. */
const BAND_FILL = 'M 56 61 C 90 68.5 150 68.5 184 61 L 184 90 L 56 90 Z';
const BAND_TOP = 'M 56 61 C 90 68.5 150 68.5 184 61';
const BAND_BOTTOM = 'M 56 74.5 C 90 78.5 150 78.5 184 74.5';

const curveY = (base: number, ctrl: number, t: number) =>
  (1 - t) * (1 - t) * base + 2 * t * (1 - t) * ctrl + t * t * base;
const TICKS = [0.11, 0.22, 0.335, 0.45, 0.55, 0.665, 0.78, 0.89];

/** A single pepper-shaped ornament, pointing to the right. */
const PEPPER_PATH =
  'M 0 2 C 2 -6 10 -11 19 -10 C 27 -9 33 -4 36 2 C 30 4 24 3 19 5 C 12 7 4 6 0 2 Z';
const PEPPER_STEM = 'M -4 5 C -2 1 1 -1 5 0';

function PepperOrnaments({ color, base }: { color: string; base: string }) {
  const pepper = (key: string, transform: string) => (
    <g key={key} transform={transform}>
      <path d={PEPPER_STEM} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d={PEPPER_PATH} fill={color} />
      <g fill={base}>
        <circle cx="10" cy="-3" r="1.5" />
        <circle cx="17" cy="-5.5" r="1.5" />
        <circle cx="25" cy="-3.5" r="1.3" />
      </g>
    </g>
  );

  return (
    <g>
      {pepper('left', 'translate(70 46) rotate(-9)')}
      {pepper('right', 'translate(170 46) scale(-1 1) rotate(-9)')}
      {/* Central four-point star and dots */}
      <path d="M 120 36 L 123 43 L 130 46 L 123 49 L 120 56 L 117 49 L 110 46 L 117 43 Z" fill={color} />
      <circle cx="101" cy="53" r="1.8" fill={color} />
      <circle cx="139" cy="53" r="1.8" fill={color} />
      <circle cx="120" cy="30" r="1.6" fill={color} />
    </g>
  );
}

function FloralOrnaments({ color, base }: { color: string; base: string }) {
  const rosette = (key: string, cx: number, cy: number) => (
    <g key={key} transform={`translate(${cx} ${cy})`}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse key={angle} cx="0" cy="-8" rx="3.7" ry="7.5" transform={`rotate(${angle})`} fill={color} />
      ))}
      <circle r="4" fill={color} />
      <circle r="1.7" fill={base} />
    </g>
  );

  return (
    <g>
      {rosette('left', 90, 47)}
      {rosette('right', 150, 47)}
      <path d="M 70 54 C 77 52 82 47 84 40 C 77 42 71 47 70 54 Z" fill={color} />
      <path d="M 170 54 C 163 52 158 47 156 40 C 163 42 169 47 170 54 Z" fill={color} />
      <path d="M 120 35 L 124 43 L 132 47 L 124 51 L 120 59 L 116 51 L 108 47 L 116 43 Z" fill={color} />
      <circle cx="103" cy="35" r="2" fill={color} />
      <circle cx="137" cy="35" r="2" fill={color} />
      <circle cx="120" cy="28" r="1.7" fill={color} />
    </g>
  );
}

/**
 * Chust-style do‘ppi with a white pepper-pattern band.
 * It is its own SVG layer so the shop can swap styles without touching the bird.
 */
export function Doppi({ style, idPrefix }: DoppiProps) {
  const s = DOPPI_STYLES[style];
  const clipId = `${idPrefix}-doppi`;

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <path d={CAP_PATH} />
        </clipPath>
      </defs>

      {/* Quilted cap body */}
      <path d={CAP_PATH} fill={s.base} />

      {/* Embroidered band, clipped to the cap silhouette */}
      <g clipPath={`url(#${clipId})`}>
        <path d={BAND_FILL} fill={s.band} />
        <g fill="none" stroke={s.ornament} strokeWidth="1.5" strokeLinecap="round">
          <path d={BAND_TOP} />
          <path d={BAND_BOTTOM} />
          {TICKS.map((t) => {
            const x = (56 + 128 * t).toFixed(2);
            const y1 = (curveY(61, 68.5, t) + 1.6).toFixed(2);
            const y2 = (curveY(74.5, 78.5, t) - 1.4).toFixed(2);
            return <path key={t} d={`M ${x} ${y1} L ${x} ${y2}`} strokeWidth="1.3" />;
          })}
          {/* Inner arches inside every band cell */}
          {TICKS.slice(0, -1).map((t, i) => {
            const tMid = (t + TICKS[i + 1]) / 2;
            const xm = 56 + 128 * tMid;
            const yMid = curveY(74.5, 78.5, tMid) - 1.8;
            return (
              <path
                key={t}
                d={`M ${(xm - 4).toFixed(2)} ${yMid.toFixed(2)} Q ${xm.toFixed(2)} ${(yMid - 4.2).toFixed(2)} ${(xm + 4).toFixed(2)} ${yMid.toFixed(2)}`}
                strokeWidth="1.2"
              />
            );
          })}
        </g>
      </g>

      {/* Upper ornaments: pepper shapes (Chust) or islimi florals (Namangan) */}
      {s.pattern === 'pepper' ? (
        <PepperOrnaments color={s.ornament} base={s.base} />
      ) : (
        <FloralOrnaments color={s.ornament} base={s.base} />
      )}

      {/* Soft highlight on the crown */}
      <path
        d="M 80 37 C 94 30 112 28 128 29"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.22"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Outline */}
      <path d={CAP_PATH} fill="none" stroke={s.outline} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}
