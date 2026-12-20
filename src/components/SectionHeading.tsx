import { Reveal } from './Reveal';

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
}

export function SectionHeading({ id, eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <header className="section-header">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <Reveal delay={80}>
        <h2 id={id} className="section-title">
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={160}>
          <p className="section-intro">{intro}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
