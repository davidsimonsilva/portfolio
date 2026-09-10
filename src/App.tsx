import React from 'react';
import Header from './components/Header';
import Home from './sections/Home';
import Journey from './sections/Journey';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import { useActiveSection } from './hooks/useActiveSection';
import { HOME_INFO } from './data/portfolioData';

const SECTIONS = ['home', 'projects', 'skills', 'journey', 'contact'];

export default function App() {
  const activeSection = useActiveSection(SECTIONS);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleDownloadCV = () => {
    window.open(HOME_INFO.cvUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] antialiased font-sans flex flex-col selection:bg-blue-500/30 selection:text-blue-200">
      <Header 
        activeSection={activeSection} 
        scrollToSection={scrollToSection} 
        onDownloadCV={handleDownloadCV} 
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 sm:px-8 mt-20 md:mt-24 pb-16">
        <Home />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </div>
  );
}

