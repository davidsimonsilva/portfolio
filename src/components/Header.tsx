import React, { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
  onDownloadCV: () => void;
}

export default function Header({ activeSection, scrollToSection, onDownloadCV }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Início' },
    { id: 'journey', label: 'Experiência' },
    { id: 'projects', label: 'Projetos' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contato' }
  ];

  const handleMobileClick = (id: string) => {
    scrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-[#0d1117]/85 backdrop-blur-md border-b border-[#30363d] z-50 transition-all no-print">
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
        <button 
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2.5 font-bold font-mono tracking-tight text-white text-xs hover:opacity-90 transition-all cursor-pointer group"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-white font-extrabold tracking-wider">DAVID SIMON</span>
        </button>

        <nav className="hidden md:flex items-center gap-1 bg-[#161b22] p-1 rounded-lg border border-[#30363d] text-xs font-medium text-[#8b949e]">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`px-3 py-1.5 rounded-md transition-all cursor-pointer font-sans text-xs ${
                activeSection === item.id 
                  ? 'text-white bg-[#21262d] border border-[#30363d] font-semibold' 
                  : 'hover:text-[#c9d1d9] hover:bg-[#21262d]/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onDownloadCV}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#21262d] hover:bg-[#30363d] text-[#c9d1d9] hover:text-white font-semibold rounded-md text-xs transition-all border border-[#30363d] shadow-xs cursor-pointer active:scale-95"
            title="Baixar meu Currículo em PDF"
          >
            <FileText className="w-3.5 h-3.5 text-[#8b949e]" />
            <span>Baixar CV</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-[#8b949e] hover:text-white md:hidden bg-[#161b22] border border-[#30363d] rounded-md transition-all cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#161b22] border-b border-[#30363d] py-3 px-6 space-y-1 shadow-2xl transition-all">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleMobileClick(item.id)}
              className={`w-full text-left px-3 py-2 rounded-md text-xs font-medium transition-all cursor-pointer block ${
                activeSection === item.id 
                  ? 'text-white bg-[#21262d] font-semibold border border-[#30363d]' 
                  : 'text-[#8b949e] hover:text-white hover:bg-[#21262d]/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
