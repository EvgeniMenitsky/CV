import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function About() {
  const { content } = useLanguage();
  const { about } = content;

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="shell">
        <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.32fr)_minmax(18rem,0.68fr)] lg:gap-16">
          <Reveal>
            <div>
              {about.paragraphs.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? 'prose-lead' : 'prose-copy'}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8">
              <p className="meta-label">{about.domainsLabel}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {about.domains.map((domain) => (
                  <span key={domain} className="chip">
                    {domain}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <aside className="facts-card">
              <p className="meta-label">{about.factsTitle}</p>
              <dl className="mt-3">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="fact">
                    <dt className="fact-label">{fact.label}</dt>
                    <dd className="fact-value">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
