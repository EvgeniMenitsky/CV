import { useLanguage } from '../i18n/LanguageContext';
import { CheckIcon } from './Icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Expertise() {
  const { content } = useLanguage();
  const { expertise } = content;

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section band">
      <div className="shell">
        <SectionHeading
          id="expertise-title"
          eyebrow={expertise.eyebrow}
          title={expertise.title}
          intro={expertise.intro}
        />

        <Reveal>
          <div className="expertise-grid">
            {expertise.items.map((item) => (
              <article key={item.number} className="expertise-item">
                <div className="expertise-meta">
                  <span className="expertise-number">{item.number}</span>
                  <span className="expertise-kicker">{item.kicker}</span>
                </div>
                <h3 className="expertise-title">{item.title}</h3>
                <p className="expertise-description">{item.description}</p>
                <ul className="expertise-points">
                  {item.points.map((point) => (
                    <li key={point} className="check-line">
                      <CheckIcon />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
