import type { Language } from '../content';

export const LANGUAGE_STORAGE_KEY = 'ym-cv-language';

function isLanguage(value: string | null): value is Language {
  return value === 'en' || value === 'ru';
}

export function readStoredLanguage(): Language | null {
  if (typeof window === 'undefined') return null;

  try {
    const value = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isLanguage(value) ? value : null;
  } catch {
    return null;
  }
}

export function detectBrowserLanguage(): Language {
  if (typeof navigator === 'undefined') return 'en';

  const preferred =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages[0]
      : navigator.language;

  return preferred && preferred.toLowerCase().startsWith('ru') ? 'ru' : 'en';
}

export function detectInitialLanguage(): Language {
  return readStoredLanguage() ?? detectBrowserLanguage();
}

export function persistLanguage(language: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Storage can be unavailable in private mode or blocked by the browser.
  }
}
