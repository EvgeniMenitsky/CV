import { useLanguage } from '../i18n/LanguageContext';
import { ArrowUpIcon } from './Icons';

export function Footer() {
  const { content } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <p className="footer-name">
            © {year} {content.footer.name}
          </p>
          <p className="footer-tagline">{content.footer.tagline}</p>
        </div>
        <a href="#top" className="back-to-top">
          <span>{content.ui.backToTop}</span>
          <ArrowUpIcon className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
