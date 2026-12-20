import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  const { content } = useLanguage();
  const { experience } = content;

  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="shell">
        <SectionHeading
          id="experience-title"
          eyebrow={experience.eyebrow}
          title={experience.title}
          intro={experience.intro}
        />

        <Reveal>
          <article className="experience-card">
            <div className="experience-head">
              <div>
                <p className="experience-role">{experience.role}</p>
                <h3 className="experience-company">{experience.company}</h3>
              </div>
              <p className="experience-period">
                <span className="period-dot" aria-hidden="true" />
                {experience.period}
              </p>
            </div>

            <div className="experience-body">
              <p className="experience-summary">{experience.summary}</p>

              <div className="responsibility-grid">
                {experience.responsibilities.map((responsibility, index) => (
                  <div key={responsibility.title} className="responsibility">
                    <h4 className="responsibility-title">
                      <span className="responsibility-index" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {responsibility.title}
                    </h4>
                    <p className="responsibility-description">{responsibility.description}</p>
                  </div>
                ))}
              </div>

              <div className="experience-core">
                <span className="core-label">{experience.coreLabel}</span>
                <div className="flex flex-wrap gap-2">
                  {experience.coreStack.map((item) => (
                    <span key={item} className="pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
