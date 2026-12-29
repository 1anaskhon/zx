/** Interface languages. Uzbek Latin is the default. */
export type Language = 'uz' | 'ru' | 'en';

export interface LanguageMeta {
  code: Language;
  /** Name of the language in the language itself. */
  native: string;
  /** Two-letter badge shown in compact controls. */
  short: string;
}

export const LANGUAGES: readonly LanguageMeta[] = [
  { code: 'uz', native: 'O‘zbekcha', short: 'UZ' },
  { code: 'ru', native: 'Русский', short: 'RU' },
  { code: 'en', native: 'English', short: 'EN' },
];

export const DEFAULT_LANGUAGE: Language = 'uz';

export function isLanguage(value: unknown): value is Language {
  return value === 'uz' || value === 'ru' || value === 'en';
}
