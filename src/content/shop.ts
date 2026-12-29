import type { ChapanStyleId, DoppiStyleId } from '../components/mascot/styles';
import type { Localized } from './types';

export type ShopItemKind = 'streak' | 'doppi' | 'chapan';

export interface ShopItem {
  id: string;
  kind: ShopItemKind;
  name: Localized;
  description: Localized;
  /** Price in tanga (coins). */
  price: number;
  /** Starter items are owned from the start and cannot be bought. */
  owned: boolean;
  /** Extra speech line shown in the preview sheet (falls back to the item description). */
  previewLine?: Localized;
  /** Mascot look used for the preview. */
  preview: { doppi?: DoppiStyleId; chapan?: ChapanStyleId };
}

/**
 * Shop catalogue. Progress (balancing, ownership, equipped items and freezes)
 * lives in the progress store under these ids. The mascot renders every style.
 */
export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'streak-freeze',
    kind: 'streak',
    name: { uz: 'Seriyani muzlatish', ru: 'Заморозка серии', en: 'Streak freeze' },
    description: {
      uz: 'Bir kun dars qoldirsangiz ham, seriya saqlanib qoladi.',
      ru: 'Даже если ты пропустишь день, серия сохранится.',
      en: 'Keeps your streak safe if you miss a day.',
    },
    previewLine: {
      uz: 'Muzlatish seriyani bir kunlik tanaffusdan saqlaydi.',
      ru: 'Заморозка спасёт серию от одного пропущенного дня.',
      en: 'A freeze saves your streak from one missed day.',
    },
    price: 200,
    owned: false,
    preview: {},
  },
  {
    id: 'doppi-chust',
    kind: 'doppi',
    name: { uz: 'Chust do‘ppisi', ru: 'Чустское дуппи', en: 'Chust do‘ppi' },
    description: {
      uz: 'Qora zamin, oq qalampir naqshlari — Qaldirg‘ochning sevimlisi.',
      ru: 'Чёрный фон и белые узоры-перчики — любимое дуппи Калдиргоча.',
      en: 'Black ground with white pepper motifs — Qaldirg‘och’s favourite.',
    },
    price: 0,
    owned: true,
    preview: { doppi: 'chust' },
  },
  {
    id: 'doppi-bukhara',
    kind: 'doppi',
    name: { uz: 'Buxoro do‘ppisi', ru: 'Бухарское дуппи', en: 'Bukhara do‘ppi' },
    description: {
      uz: 'Lapis ko‘k zaminda oltin naqshlar.',
      ru: 'Золотые узоры на лазурно-синем фоне.',
      en: 'Gold motifs on a lapis-blue ground.',
    },
    price: 150,
    owned: false,
    preview: { doppi: 'bukhara' },
  },
  {
    id: 'doppi-namangan',
    kind: 'doppi',
    name: { uz: 'Namangan do‘ppisi', ru: 'Наманганское дуппи', en: 'Namangan do‘ppi' },
    description: {
      uz: 'Qizil zaminda gul naqshlari.',
      ru: 'Цветочные узоры на красном фоне.',
      en: 'Floral motifs on a red ground.',
    },
    price: 250,
    owned: false,
    preview: { doppi: 'namangan' },
  },
  {
    id: 'doppi-qoqon',
    kind: 'doppi',
    name: { uz: 'Qo‘qon do‘ppisi', ru: 'Кокандское дуппи', en: 'Kokand do‘ppi' },
    description: {
      uz: 'Yashil baxmal, tilla qalampir naqshlari.',
      ru: 'Зелёный бархат с золотыми перчиками.',
      en: 'Green velvet with gold pepper motifs.',
    },
    price: 300,
    owned: false,
    preview: { doppi: 'qoqon' },
  },
  {
    id: 'chapan-atlas',
    kind: 'chapan',
    name: { uz: 'Atlas chapan', ru: 'Атласный чапан', en: 'Atlas chapan' },
    description: {
      uz: 'Yorqin atlas matodan tikilgan, oltin hoshiyali.',
      ru: 'Сшит из яркого атласа с золотой каймой.',
      en: 'Tailored from bright atlas fabric with gold trim.',
    },
    price: 200,
    owned: false,
    preview: { doppi: 'chust', chapan: 'atlas' },
  },
  {
    id: 'chapan-adras',
    kind: 'chapan',
    name: { uz: 'Adras chapan', ru: 'Адрасный чапан', en: 'Adras chapan' },
    description: {
      uz: 'An’anaviy adras matosidan, turkuaz yo‘l-yo‘l naqshlar bilan.',
      ru: 'Из традиционного адраса с бирюзовыми полосами.',
      en: 'Traditional adras fabric with turquoise stripes.',
    },
    price: 250,
    owned: false,
    preview: { doppi: 'chust', chapan: 'adras' },
  },
  {
    id: 'chapan-lapis',
    kind: 'chapan',
    name: { uz: 'Lapis chapan', ru: 'Тёмный чапан', en: 'Lapis chapan' },
    description: {
      uz: 'To‘q lapis mato, tilla hoshiya bilan.',
      ru: 'Тёмно-синяя ткань с золотой каймой.',
      en: 'Deep lapis cloth with gold trim.',
    },
    price: 300,
    owned: false,
    preview: { doppi: 'chust', chapan: 'qora' },
  },
];

export const SHOP_SECTIONS: readonly ShopItemKind[] = ['streak', 'doppi', 'chapan'];
