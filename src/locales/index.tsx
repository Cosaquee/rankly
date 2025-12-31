import { createContext, useContext, useState, ReactNode } from 'react';
import { en, type Translations } from './en';
import { pl } from './pl';

type Language = 'en' | 'pl';

const translations: Record<Language, Translations> = {
  en,
  pl,
};

interface LocaleContextType {
  locale: Language;
  setLocale: (locale: Language) => void;
  t: Translations;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Language>('en');

  const value = {
    locale,
    setLocale,
    t: translations[locale],
  };

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider');
  }
  return context;
}
