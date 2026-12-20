import { useLanguage } from '../i18n/LanguageContext';
import { assetUrl } from '../lib/assetUrl';
import { ArrowUpRightIcon, CheckIcon, DownloadIcon, MapPinIcon } from './Icons';

export function Hero() {
  const { content } = useLanguage();
  const { hero, cv, ui } = content;

  return (
    <section id="top" aria-labelledby="hero-title" className="hero relative overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="shell relative">
        <div className="grid gap-12 pt-28 pb-16 sm:pt-36 lg:grid-cols-[minmax(0,1.08fr)_minmax(22rem,0.92fr)] lg:items-center lg:gap-14 lg:pt-40 lg:pb-20">
          <div>
            <p className="eyebrow hero-enter">{hero.eyebrow}</p>
            <h1 id="hero-title" className="hero-name hero-enter" style={{ animationDelay: '80ms' }}>
              <span className="block">{hero.firstName}</span>
              <span className="block">
                {hero.lastName}
                <span className="hero-name-dot">.</span>
              </span>
            </h1>
            <p className="hero-headline hero-enter" style={{ animationDelay: '160ms' }}>
              {hero.headline}
            </p>
            <p className="hero-description hero-enter" style={{ animationDelay: '220ms' }}>
              {hero.description}
            </p>
            <div className="hero-actions hero-enter" style={{ animationDelay: '280ms' }}>
              <a
                href={assetUrl(cv.primary.file)}
                download
                className="btn btn-primary"
                aria-label={`${cv.primary.label} — ${cv.primary.note}`}
              >
                <DownloadIcon className="h-4 w-4" />
                {cv.primary.label}
              </a>
              <a href="#contact" className="btn btn-secondary">
                {hero.contactCta}
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>
            <p className="hero-location hero-enter" style={{ animationDelay: '340ms' }}>
              <MapPinIcon className="h-4 w-4" />
              {hero.location}
            </p>
          </div>

          <aside
            className="qa-card hero-card hero-enter"
            style={{ animationDelay: '180ms' }}
            aria-label={ui.profileCardLabel}
          >
            <div className="qa-card-top">
              <p className="qa-card-eyebrow">{hero.report.eyebrow}</p>
              <span className="qa-card-status">{hero.report.status}</span>
            </div>
            <p className="qa-card-title">{hero.report.title}</p>
            <ul className="qa-checks">
              {hero.report.checks.map((check) => (
                <li key={check} className="qa-check">
                  <span className="qa-check-icon" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <span>{check}</span>
                </li>
              ))}
            </ul>
            <div className="qa-card-footer">
              <div>
                <p className="qa-card-scope-label">{hero.report.scopeLabel}</p>
                <p className="qa-card-scope-value">{hero.report.scopeValue}</p>
              </div>
              <p className="qa-card-scope-note">{hero.report.scopeNote}</p>
            </div>
          </aside>
        </div>

        <div
          className="hero-metrics hero-enter"
          style={{ animationDelay: '400ms' }}
          aria-label={ui.metricsLabel}
        >
          <div className="metrics-grid">
            {hero.metrics.map((metric) => (
              <div key={metric.label} className="metric">
                <p className="metric-value">{metric.value}</p>
                <p className="metric-label">{metric.label}</p>
              </div>
            ))}
          </div>
          <p className="metrics-note">{hero.metricsNote}</p>
        </div>
      </div>
    </section>
  );
}
