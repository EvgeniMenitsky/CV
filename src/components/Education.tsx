import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const { content } = useLanguage();
  const { education } = content;

  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="shell">
        <SectionHeading
          id="education-title"
          eyebrow={education.eyebrow}
          title={education.title}
        />

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.16fr)_minmax(17rem,0.84fr)] lg:gap-8">
          <div className="degree-stack">
            {education.degrees.map((degree) => (
              <Reveal key={degree.degree}>
                <article className="degree-card">
                  <p className="degree-period">{degree.period}</p>
                  <h3 className="degree-title">{degree.degree}</h3>
                  <p className="degree-field">{degree.field}</p>
                  <p className="degree-school">{degree.school}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <aside className="languages-card">
              <p className="meta-label">{education.languagesTitle}</p>
              <div className="mt-3">
                {education.languages.map((language) => (
                  <div key={language.name} className="language-row">
                    <span className="language-name">{language.name}</span>
                    <span className="language-level">{language.level}</span>
                  </div>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
