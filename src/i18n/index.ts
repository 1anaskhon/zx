import { useAppState } from '../state/store';
import { en } from './en';
import type { Language } from './languages';
import { ru } from './ru';
import { uz, type Dictionary } from './uz';

export type { Dictionary } from './uz';
export { DEFAULT_LANGUAGE, isLanguage, LANGUAGES, type Language, type LanguageMeta } from './languages';

const DICTIONARIES: Record<Language, Dictionary> = { uz, ru, en };

const HTML_LANG: Record<Language, string> = { uz: 'uz-Latn', ru: 'ru', en: 'en' };

export function getDictionary(lang: Language): Dictionary {
  return DICTIONARIES[lang];
}

export function htmlLang(lang: Language): string {
  return HTML_LANG[lang];
}

/** Access the active language and its dictionary. */
export function useI18n(): { lang: Language; t: Dictionary } {
  const lang = useAppState((s) => s.language);
  return { lang, t: DICTIONARIES[lang] };
}
