/** Swappable mascot wardrobe. The shop swaps these ids; the SVG layers re-colour. */

export type DoppiStyleId = 'chust' | 'bukhara' | 'namangan' | 'qoqon';
export type ChapanStyleId = 'atlas' | 'adras' | 'qora';

export interface DoppiStyle {
  base: string;
  band: string;
  ornament: string;
  outline: string;
  pattern: 'pepper' | 'floral';
}

export const DOPPI_STYLES: Record<DoppiStyleId, DoppiStyle> = {
  /** Default: black Chust do‘ppi with white pepper-shaped ornaments. */
  chust: {
    base: '#1c1d29',
    band: '#2b2f42',
    ornament: '#fffdf7',
    outline: '#0b0d16',
    pattern: 'pepper',
  },
  bukhara: {
    base: '#17326f',
    band: '#21408a',
    ornament: '#f2c258',
    outline: '#0a1838',
    pattern: 'pepper',
  },
  namangan: {
    base: '#a82822',
    band: '#7c1b17',
    ornament: '#f6e3b4',
    outline: '#450d0b',
    pattern: 'floral',
  },
  qoqon: {
    base: '#0d5b2a',
    band: '#0a4520',
    ornament: '#f2c258',
    outline: '#052a13',
    pattern: 'pepper',
  },
};

export const DOPPI_IDS = Object.keys(DOPPI_STYLES) as DoppiStyleId[];

export interface ChapanStyle {
  fabric: 'atlas' | 'adras' | 'lapis';
  /** Base colour of the weave. */
  weave: string;
  /** Secondary colour of the weave. */
  thread: string;
  /** Metallic / cream accent stripe. */
  accent: string;
  /** Collar and hem trim. */
  trim: string;
  outline: string;
}

export const CHAPAN_STYLES: Record<ChapanStyleId, ChapanStyle> = {
  /** Bright atlas silk: red ground, cream and gold stripes. */
  atlas: {
    fabric: 'atlas',
    weave: '#b92e2a',
    thread: '#0f9db5',
    accent: '#f6e3b4',
    trim: '#e5a823',
    outline: '#5c1310',
  },
  /** Adras: teal ground with cream and gold ikat stripes. */
  adras: {
    fabric: 'adras',
    weave: '#0f6f7e',
    thread: '#16407a',
    accent: '#f6e3b4',
    trim: '#e5a823',
    outline: '#083a44',
  },
  /** Deep lapis cloth with thin gold pinstripes. */
  qora: {
    fabric: 'lapis',
    weave: '#14284f',
    thread: '#2d4a8a',
    accent: '#e5a823',
    trim: '#e5a823',
    outline: '#081430',
  },
};

export const CHAPAN_IDS = Object.keys(CHAPAN_STYLES) as ChapanStyleId[];
