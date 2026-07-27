import { en } from './en';
import { ko } from './ko';
import { es } from './es';

export type Lang = 'en' | 'ko' | 'es';
export type { Translations } from './en';

export const translations = { en, ko, es } as const;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang === 'ko' || lang === 'es') return lang;
  return 'en';
}

export function t(lang: Lang) {
  return translations[lang];
}
