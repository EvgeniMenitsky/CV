import { useLanguage } from '../i18n/LanguageContext';

interface LanguageSwitcherProps {
  className?: string;
}

const LANGUAGES = ['en', 'ru'] as const;

export function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { language, setLanguage, content } = useLanguage();

  return (
    <div className={`lang-switch ${className}`.trim()} role="group" aria-label={content.ui.languageLabel}>
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          className="lang-option"
          aria-pressed={language === code}
          lang={code}
          onClick={() => setLanguage(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
