/**
 * Generates the PWA icons from inline SVG.
 * Usage: node scripts/generate-icons.mjs   (needs `sharp`, installed with --no-save)
 */
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const OUT = new URL('../public/icons/', import.meta.url);
const PUBLIC = new URL('../public/', import.meta.url);

const LAPIS = '#0D214A';
const BACK = '#22395C';
const OUTLINE = '#13233E';
const ORANGE = '#F2692C';
const BELLY = '#FBF6EA';
const BEAK = '#F6B23E';
const GOLD = '#E5A823';

function svg({ rounded }) {
  const bgRadius = rounded ? 104 : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <clipPath id="bg"><rect width="512" height="512" rx="${bgRadius}"/></clipPath>
    <clipPath id="head"><circle cx="236" cy="196" r="84"/></clipPath>
    <clipPath id="cap">
      <path d="M 160 144 C 152 114 160 92 178 82 C 212 64 262 64 296 82 C 314 92 322 114 314 144 C 282 156 192 156 160 144 Z"/>
    </clipPath>
  </defs>
  <g clip-path="url(#bg)">
    <rect width="512" height="512" fill="${LAPIS}"/>
    <!-- Ornament ring -->
    <circle cx="256" cy="256" r="238" fill="none" stroke="${GOLD}" stroke-opacity="0.4" stroke-width="4"/>
    <circle cx="256" cy="256" r="224" fill="none" stroke="#0F9DB5" stroke-opacity="0.55" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 22"/>
    <!-- Corner lozenges -->
    <g fill="${GOLD}" fill-opacity="0.75">
      <path d="M 44 56 l 14 14 -14 14 -14 -14z"/>
      <path d="M 468 56 l 14 14 -14 14 -14 -14z"/>
      <path d="M 44 428 l 14 14 -14 14 -14 -14z"/>
      <path d="M 468 428 l 14 14 -14 14 -14 -14z"/>
    </g>
    <!-- Cream medallion -->
    <circle cx="256" cy="262" r="196" fill="${BELLY}" stroke="#F0DFBD" stroke-width="8"/>

    <!-- Forked tail -->
    <path d="M 298 330 C 336 342 374 360 408 388 C 382 386 360 380 342 372 C 352 386 362 398 372 410 C 338 398 302 374 284 350 Z"
      fill="${BACK}" stroke="${OUTLINE}" stroke-width="7" stroke-linejoin="round"/>
    <!-- Belly + body -->
    <ellipse cx="236" cy="300" rx="94" ry="100" fill="${BACK}" stroke="${OUTLINE}" stroke-width="8"/>
    <ellipse cx="236" cy="318" rx="62" ry="68" fill="${BELLY}"/>
    <ellipse cx="236" cy="372" rx="42" ry="14" fill="#E8DDC6" opacity="0.8"/>
    <!-- Throat -->
    <path d="M 190 236 C 194 264 212 286 236 302 C 260 286 278 264 282 236 Z" fill="${ORANGE}"/>
    <!-- Raised wing -->
    <g transform="rotate(-38 150 286)">
      <ellipse cx="140" cy="300" rx="30" ry="58" fill="${BACK}" stroke="${OUTLINE}" stroke-width="8"/>
      <path d="M 128 252 C 102 238 84 220 74 198 C 100 204 126 220 142 240 Z" fill="${BACK}" stroke="${OUTLINE}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M 118 270 C 88 266 62 254 44 236 C 72 236 102 244 126 258 Z" fill="${BACK}" stroke="${OUTLINE}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M 116 296 C 86 300 58 294 36 280 C 64 274 94 276 120 284 Z" fill="${BACK}" stroke="${OUTLINE}" stroke-width="7" stroke-linejoin="round"/>
    </g>
    <!-- Right wing -->
    <ellipse cx="318" cy="318" rx="26" ry="58" fill="${BACK}" stroke="${OUTLINE}" stroke-width="8" transform="rotate(8 318 318)"/>

    <!-- Head -->
    <circle cx="236" cy="196" r="84" fill="${BACK}" stroke="${OUTLINE}" stroke-width="8"/>
    <!-- Face mask -->
    <g clip-path="url(#head)">
      <path d="M 138 214 C 136 176 164 160 192 174 C 210 156 262 156 280 174 C 308 160 336 176 334 214 C 334 270 294 300 236 302 C 178 300 138 270 138 214 Z" fill="${ORANGE}"/>
    </g>
    <!-- Cheeks -->
    <ellipse cx="168" cy="238" rx="12" ry="7" fill="#F9A26B"/>
    <ellipse cx="304" cy="238" rx="12" ry="7" fill="#F9A26B"/>
    <!-- Eyes -->
    <g>
      <circle cx="200" cy="206" r="30" fill="#FFFDF7" stroke="${OUTLINE}" stroke-width="6"/>
      <circle cx="204" cy="210" r="18" fill="#1C2E52"/>
      <circle cx="204" cy="210" r="9" fill="#0E1B33"/>
      <circle cx="196" cy="201" r="7" fill="#FFFFFF"/>
      <circle cx="272" cy="206" r="30" fill="#FFFDF7" stroke="${OUTLINE}" stroke-width="6"/>
      <circle cx="276" cy="210" r="18" fill="#1C2E52"/>
      <circle cx="276" cy="210" r="9" fill="#0E1B33"/>
      <circle cx="268" cy="201" r="7" fill="#FFFFFF"/>
    </g>
    <!-- Beak -->
    <ellipse cx="236" cy="246" rx="14" ry="9" fill="#7A2A1C" stroke="${OUTLINE}" stroke-width="5"/>
    <ellipse cx="236" cy="250" rx="8" ry="4" fill="#EE7F70"/>
    <path d="M 208 234 C 218 220 254 218 268 232 C 254 240 226 242 208 234 Z" fill="${BEAK}" stroke="${OUTLINE}" stroke-width="6" stroke-linejoin="round"/>

    <!-- Do‘ppi -->
    <path d="M 160 144 C 152 114 160 92 178 82 C 212 64 262 64 296 82 C 314 92 322 114 314 144 C 282 156 192 156 160 144 Z" fill="#1C1D29"/>
    <g clip-path="url(#cap)">
      <path d="M 148 118 C 196 132 280 132 326 118 L 326 162 L 148 162 Z" fill="#2B2F42"/>
      <g fill="none" stroke="#FFFDF7" stroke-width="4.5" stroke-linecap="round">
        <path d="M 148 118 C 196 132 280 132 326 118"/>
        <path d="M 148 142 C 196 155 280 155 326 142"/>
        <path d="M 180 123 V 145 M 204 127 V 150 M 236 128 V 152 M 268 127 V 150 M 292 123 V 145"/>
      </g>
      <!-- Pepper ornaments -->
      <g fill="#FFFDF7">
        <path d="M 186 94 C 189 82 202 76 214 78 C 225 80 233 87 236 95 C 228 98 220 97 213 99 C 203 102 192 100 186 94 Z"/>
        <path d="M 286 94 C 283 82 270 76 258 78 C 247 80 239 87 236 95 C 244 98 252 97 259 99 C 269 102 280 100 286 94 Z"/>
      </g>
      <g fill="#1C1D29">
        <circle cx="201" cy="88" r="3.4"/>
        <circle cx="213" cy="86" r="3.4"/>
        <circle cx="222" cy="90" r="3"/>
        <circle cx="271" cy="88" r="3.4"/>
        <circle cx="259" cy="86" r="3.4"/>
        <circle cx="250" cy="90" r="3"/>
      </g>
    </g>
    <path d="M 160 144 C 152 114 160 92 178 82 C 212 64 262 64 296 82 C 314 92 322 114 314 144 C 282 156 192 156 160 144 Z"
      fill="none" stroke="#0B0D16" stroke-width="7" stroke-linejoin="round"/>

    <!-- Sparkles -->
    <g fill="${GOLD}">
      <path d="M 108 136 l 5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5z"/>
      <path d="M 398 152 l 4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z"/>
    </g>
    <circle cx="392" cy="228" r="7" fill="#0F9DB5"/>
  </g>
</svg>`;
}

await mkdir(OUT, { recursive: true });

const svgAny = svg({ rounded: true });
const svgMaskable = svg({ rounded: false });

await writeFile(new URL('favicon.svg', OUT), svgAny);
await writeFile(new URL('icon.svg', OUT), svgAny);

const render = async (markup, size, file) => {
  await sharp(Buffer.from(markup)).resize(size, size).png().toFile(new URL(file, OUT).pathname);
};

await render(svgAny, 192, 'icon-192.png');
await render(svgAny, 512, 'icon-512.png');
await render(svgMaskable, 512, 'icon-maskable-512.png');
await render(svgMaskable, 180, 'apple-touch-icon.png');

// Plain SVG favicon at the public root as well.
await writeFile(new URL('favicon.svg', PUBLIC), svgAny);

console.log('Icons written to public/icons');
