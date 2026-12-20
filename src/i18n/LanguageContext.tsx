import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { contentByLanguage } from '../content';
import type { Language, SiteContent } from '../content';
import { detectInitialLanguage, persistLanguage } from './language';

interface LanguageContextValue {
  language: Language;
  content: SiteContent;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function updateMeta(id: string, value: string): void {
  const element = document.getElementById(id);
  if (element instanceof HTMLMetaElement) {
    element.content = value;
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(detectInitialLanguage);
  const content = contentByLanguage[language];

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    persistLanguage(nextLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.meta.title;

    updateMeta('meta-description', content.meta.description);
    updateMeta('og-title', content.meta.title);
    updateMeta('og-description', content.meta.description);
    updateMeta('og-locale', language === 'ru' ? 'ru_RU' : 'en_US');
    updateMeta('og-image-alt', content.meta.ogImageAlt);
    updateMeta('twitter-title', content.meta.title);
    updateMeta('twitter-description', content.meta.description);
    updateMeta('twitter-image-alt', content.meta.ogImageAlt);
  }, [language, content]);

  const value = useMemo<LanguageContextValue>(
    () => ({ language, content, setLanguage }),
    [language, content, setLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }

  return context;
}
