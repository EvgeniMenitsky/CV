import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeSection, setActiveSection] = useState('');
  const idsKey = sectionIds.join('|');

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) return;

    const updateActiveSection = () => {
      const probeLine = window.innerHeight * 0.35;
      const currentSection = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= probeLine && rect.bottom > probeLine;
      });

      setActiveSection(currentSection?.id ?? '');
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
    // idsKey is derived from the section list and keeps listeners stable
    // while the labels change with the selected language.
  }, [idsKey]);

  return activeSection;
}
