import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { MoonIcon, SunIcon } from './Icons';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { content } = useLanguage();
  const isDark = theme === 'dark';
  const label = isDark ? content.ui.switchToLight : content.ui.switchToDark;

  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {isDark ? <SunIcon className="theme-toggle-icon" /> : <MoonIcon className="theme-toggle-icon" />}
    </button>
  );
}
