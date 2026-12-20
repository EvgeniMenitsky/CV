import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { assetUrl } from '../lib/assetUrl';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  LinkedInIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type CopyState = 'idle' | 'copied' | 'error';

function CopyEmailButton({ email }: { email: string }) {
  const { content } = useLanguage();
  const [state, setState] = useState<CopyState>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard API is not available');
      }

      await navigator.clipboard.writeText(email);
      setState('copied');
      timerRef.current = window.setTimeout(() => setState('idle'), 2200);
    } catch {
      setState('error');
      timerRef.current = window.setTimeout(() => setState('idle'), 2800);
    }
  };

  const label =
    state === 'copied'
      ? content.ui.copied
      : state === 'error'
        ? content.ui.copyError
        : content.ui.copyEmail;

  return (
    <button type="button" className="copy-button" onClick={handleCopy} aria-label={label}>
      {state === 'copied' ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite">{label}</span>
    </button>
  );
}

export function Contact() {
  const { content } = useLanguage();
  const { contact, cv, ui } = content;

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="shell">
        <div className="contact-panel">
          <SectionHeading
            id="contact-title"
            eyebrow={contact.eyebrow}
            title={contact.title}
            intro={contact.description}
          />

          <div className="contact-grid">
            <Reveal>
              <p className="contact-kicker">{contact.email.label}</p>
              <div className="contact-email-row">
                <a href={contact.email.href} className="contact-email">
                  {contact.email.value}
                </a>
                <CopyEmailButton email={contact.email.value} />
              </div>

              <div className="contact-actions">
                <a
                  href={assetUrl(cv.primary.file)}
                  download
                  className="btn btn-inverse-primary"
                  aria-label={`${cv.primary.label} — ${cv.primary.note}`}
                >
                  <DownloadIcon className="h-4 w-4" />
                  {cv.primary.label}
                </a>
                <a
                  href={assetUrl(cv.alternate.file)}
                  download
                  className="text-link-inverse"
                  aria-label={`${cv.alternate.label} — ${cv.alternate.note}`}
                >
                  {cv.alternate.label}
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>

              <p className="contact-note">{contact.note}</p>
            </Reveal>

            <Reveal delay={100}>
              <address className="contact-details">
                <a href={contact.phone.href} className="contact-detail">
                  <span className="contact-icon" aria-hidden="true">
                    <PhoneIcon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="contact-detail-label">{contact.phone.label}</span>
                    <span className="contact-detail-value">{contact.phone.value}</span>
                  </span>
                </a>

                <a
                  href={contact.linkedin.href}
                  className="contact-detail"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${contact.linkedin.label}: ${contact.linkedin.value} (${ui.opensInNewTab})`}
                >
                  <span className="contact-icon" aria-hidden="true">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="contact-detail-label">{contact.linkedin.label}</span>
                    <span className="contact-detail-value">{contact.linkedin.value}</span>
                  </span>
                </a>

                <div className="contact-detail">
                  <span className="contact-icon" aria-hidden="true">
                    <MapPinIcon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="contact-detail-label">{contact.location.label}</span>
                    <span className="contact-detail-value">{contact.location.value}</span>
                  </span>
                </div>
              </address>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
