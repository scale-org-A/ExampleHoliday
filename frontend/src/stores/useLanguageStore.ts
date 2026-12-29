import { create } from 'zustand';
import viDict from '../i18n/vi.json';
import enDict from '../i18n/en.json';

export type Language = 'vi' | 'en';

interface LanguageState {
  language: Language;
  translations: Record<string, any>;
  setLanguage: (lang: Language) => void;
  t: (keyPath: string) => string;
}

const dictionaries = {
  vi: viDict,
  en: enDict,
};

export const useLanguageStore = create<LanguageState>((set, get) => ({
  language: (localStorage.getItem('app_lang') as Language) || 'vi',
  translations: dictionaries[(localStorage.getItem('app_lang') as Language) || 'vi'],
  setLanguage: (lang: Language) => {
    localStorage.setItem('app_lang', lang);
    set({
      language: lang,
      translations: dictionaries[lang],
    });
  },
  t: (keyPath: string) => {
    const { translations } = get();
    const keys = keyPath.split('.');
    let current: any = translations;
    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key];
      } else {
        return keyPath;
      }
    }
    return typeof current === 'string' ? current : keyPath;
  },
}));
