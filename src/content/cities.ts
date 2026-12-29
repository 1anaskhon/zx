import type { CityId, Localized } from './types';

/** Cities of the learning journey, in unit order. Unit 1 = Samarkand. */
export const CITIES: Record<CityId, { name: Localized; landmark: Localized }> = {
  samarkand: {
    name: { uz: 'Samarqand', ru: 'Самарканд', en: 'Samarkand' },
    landmark: {
      uz: 'Registon maydoni',
      ru: 'Площадь Регистан',
      en: 'Registan Square',
    },
  },
  bukhara: {
    name: { uz: 'Buxoro', ru: 'Бухара', en: 'Bukhara' },
    landmark: {
      uz: 'Minorai Kalon',
      ru: 'Минарет Калян',
      en: 'Kalyan Minaret',
    },
  },
  khiva: {
    name: { uz: 'Xiva', ru: 'Хива', en: 'Khiva' },
    landmark: {
      uz: 'Ichan Qal’a',
      ru: 'Ичан-Кала',
      en: 'Itchan Kala',
    },
  },
  namangan: {
    name: { uz: 'Namangan', ru: 'Наманган', en: 'Namangan' },
    landmark: {
      uz: 'Gullar vodiysi',
      ru: 'Долина цветов',
      en: 'Valley of Flowers',
    },
  },
  tashkent: {
    name: { uz: 'Toshkent', ru: 'Ташкент', en: 'Tashkent' },
    landmark: {
      uz: 'Ko‘kaldosh madrasasi',
      ru: 'Медресе Кукельдаш',
      en: 'Kukeldash Madrasah',
    },
  },
};
