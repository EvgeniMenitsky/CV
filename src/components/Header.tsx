import { useEffect, useRef, useState } from 'react';
import { SECTION_IDS } from '../constants';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScrolled } from '../hooks/useScrolled';
import { useLanguage } from '../i18n/LanguageContext';
import { assetUrl } from '../lib/assetUrl';
import { ArrowRightIcon, CloseIcon, DownloadIcon, MenuIcon } from './Icons';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const { content } = useLanguage();
  const activeSection = useActiveSection(SECTION_IDS);
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const cvHref = assetUrl(content.cv.primary.file);
  const fullName = `${content.hero.firstName} ${content.hero.lastName}`;
  const brandLabel = `${fullName} — ${content.experience.role}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (menuOpen) {
      if (!dialog.open) dialog.showModal();
      const closeButton = dialog.querySelector<HTMLButtonElement>('[data-dialog-close]');
      closeButton?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    desktopQuery.addEventListener('change', handleViewportChange);
    return () => desktopQuery.removeEventListener('change', handleViewportChange);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="shell flex h-16 items-center gap-6 sm:h-[4.5rem]">
          <a href="#top" className="brand" aria-label={brandLabel}>
            <span className="brand-mark" aria-hidden="true">
              {content.ui.brandMark}
              <span className="brand-dot" />
            </span>
            <span className="brand-text hidden sm:flex">
              <span className="brand-name">{fullName}</span>
              <span className="brand-role">{content.experience.role}</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={content.ui.mainNavigation}>
            {content.ui.navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher className="hidden lg:inline-flex" />
            <ThemeToggle />
            <a
              href={cvHref}
              download
              className="cv-button hidden lg:inline-flex"
              aria-label={`${content.cv.primary.label} — ${content.cv.primary.note}`}
            >
              <DownloadIcon className="h-4 w-4" />
              <span>{content.ui.cvShort}</span>
            </a>
            <button
              type="button"
              className="icon-button lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label={content.ui.openMenu}
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        className="mobile-menu lg:hidden"
        aria-label={content.ui.menuTitle}
        onClose={() => setMenuOpen(false)}
      >
        <div className="mobile-menu-inner shell">
          <div className="mobile-topbar">
            <a href="#top" className="brand" aria-label={brandLabel} onClick={closeMenu}>
              <span className="brand-mark" aria-hidden="true">
                {content.ui.brandMark}
                <span className="brand-dot" />
              </span>
              <span className="brand-text hidden sm:flex">
                <span className="brand-name">{fullName}</span>
                <span className="brand-role">{content.experience.role}</span>
              </span>
            </a>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                className="icon-button"
                onClick={closeMenu}
                aria-label={content.ui.closeMenu}
                data-dialog-close
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          <nav className="mobile-nav" aria-label={content.ui.mainNavigation}>
            {content.ui.navItems.map((item, index) => (
              <a key={item.id} href={`#${item.id}`} className="mobile-nav-link" onClick={closeMenu}>
                <span className="mobile-nav-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="mobile-nav-label">{item.label}</span>
                <ArrowRightIcon className="mobile-nav-arrow h-5 w-5" />
              </a>
            ))}
          </nav>

          <div className="mobile-footer">
            <div className="mobile-footer-row">
              <LanguageSwitcher />
              <span className="meta-label">{content.cv.primary.note}</span>
            </div>
            <a href={cvHref} download className="btn btn-primary w-full" onClick={closeMenu}>
              <DownloadIcon className="h-4 w-4" />
              {content.cv.primary.label}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
