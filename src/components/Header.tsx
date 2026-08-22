import React, { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { NavItem } from '../types/portfolio';

interface HeaderProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
  onDownloadCV: () => void;
}

const MENU_ITEMS: NavItem[] = [
  { id: 'home', label: 'Início' },
  { id: 'journey', label: 'Experiência' },
  { id: 'projects', label: 'Projetos' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contato' }
];

export default function Header({ activeSection, scrollToSection, onDownloadCV }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
          aria-label="David Simon - Voltar ao início"
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-white font-mono font-extrabold tracking-wider text-xs">DAVID SIMON</span>
        </button>

        <nav 
          aria-label="Navegação Principal"
          className="hidden md:flex items-center gap-1 bg-[#161b22] p-1 rounded-lg border border-[#30363d] text-xs font-medium text-[#8b949e]"
        >
          {MENU_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              aria-current={activeSection === item.id ? 'page' : undefined}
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
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#238636] hover:bg-[#2ea043] text-white font-bold rounded-md text-xs transition-all border border-[#3fb950]/40 shadow-sm cursor-pointer active:scale-95"
            title="Baixar ou Visualizar Currículo em PDF"
            aria-label="Baixar ou Visualizar Currículo em PDF em nova aba"
          >
            <FileText className="w-3.5 h-3.5 text-white" aria-hidden="true" />
            <span>Baixar CV</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            className="p-1.5 text-[#8b949e] hover:text-white md:hidden bg-[#161b22] border border-[#30363d] rounded-md transition-all cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav 
          id="mobile-navigation"
          aria-label="Navegação Mobile"
          className="md:hidden bg-[#161b22] border-b border-[#30363d] py-3 px-6 space-y-1 shadow-2xl transition-all"
        >
          {MENU_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => handleMobileClick(item.id)}
              aria-current={activeSection === item.id ? 'page' : undefined}
              className={`w-full text-left px-3 py-2 rounded-md text-xs font-medium transition-all cursor-pointer block ${
                activeSection === item.id 
                  ? 'text-white bg-[#21262d] font-semibold border border-[#30363d]' 
                  : 'text-[#8b949e] hover:text-white hover:bg-[#21262d]/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
