import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './sections/Home';
import Journey from './sections/Journey';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'journey', 'projects', 'skills', 'contact'];
      
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollPosition + windowHeight >= documentHeight - 50) {
        setActiveSection('contact');
        return;
      }

      let currentSection = sections[0];
      const offsetMargin = windowHeight * 0.35;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.getBoundingClientRect().top;
          if (top <= offsetMargin) {
            currentSection = sectionId;
          }
        }
      }

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
    window.print();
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
        <Journey />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
