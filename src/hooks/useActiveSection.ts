import { useState, useEffect } from 'react';

export function useActiveSection(sections: string[]): string {
  const [activeSection, setActiveSection] = useState<string>(sections[0] || 'home');

  useEffect(() => {
    const handleScroll = () => {
      const headerOffset = 100;
      const scrollPosition = window.scrollY + headerOffset;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (window.scrollY + windowHeight >= documentHeight - 50) {
        setActiveSection(sections[sections.length - 1]);
        return;
      }

      let currentSection = sections[0];
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = sectionId;
            break;
          }
        }
      }

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return activeSection;
}
