import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Skills() {
  const { content } = useLanguage();
  const { skills } = content;

  return (
    <section id="skills" aria-labelledby="skills-title" className="section band">
      <div className="shell">
        <SectionHeading
          id="skills-title"
          eyebrow={skills.eyebrow}
          title={skills.title}
          intro={skills.intro}
        />

        <Reveal>
          <h3 className="capabilities-heading">{skills.capabilitiesTitle}</h3>
          <div className="capability-grid">
            {skills.capabilities.map((group) => (
              <div key={group.title} className="capability">
                <h4 className="capability-title">{group.title}</h4>
                <ul className="capability-list">
                  {group.items.map((item) => (
                    <li key={item} className="dot-line">
                      <span className="dot-line-mark" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="tools-panel">
            <div className="tools-head">
              <h3 className="tools-title">{skills.toolsTitle}</h3>
              <p className="tools-intro">{skills.toolsIntro}</p>
            </div>
            <div className="tool-groups">
              {skills.toolGroups.map((group) => (
                <div key={group.label} className="tool-group">
                  <h4 className="tool-label">{group.label}</h4>
                  <div className="tool-pills">
                    {group.items.map((item) => (
                      <span key={item} className="pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
