import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import { HOME_CORE_STACKS, HOME_INFO } from '../data/portfolioData';
import { TechBadge } from '../components/TechBadge';

export default function Home() {
  return (
    <section id="home" className="py-12 sm:py-16 flex flex-col justify-center relative scroll-mt-24" aria-label="Apresentação Principal">
      <div className="space-y-6 max-w-3xl">

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-none">
            {HOME_INFO.name}
          </h1>
          <p className="text-lg sm:text-xl font-bold text-[#58a6ff] tracking-tight">
            {HOME_INFO.role}
          </p>
        </div>

        <p className="text-xs sm:text-sm text-[#8b949e] leading-relaxed max-w-2xl font-normal">
          {HOME_INFO.bioPart1}
          <strong className="text-white font-semibold">{HOME_INFO.bioHighlight}</strong>
          {HOME_INFO.bioPart2}
        </p>

        <div className="space-y-3.5 pt-1 w-full flex flex-col items-start">
          <div className="flex flex-wrap gap-1.5 items-center" aria-label="Principais tecnologias">
            <span className="text-[10px] uppercase font-mono text-[#8b949e] tracking-wider flex items-center mr-1">Core:</span>
            {HOME_CORE_STACKS.map(stack => (
              <TechBadge key={stack} label={stack} variant="core" />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full" aria-label="Links de Contato Rápido">
            <span className="text-[10px] uppercase font-mono text-[#8b949e] tracking-wider flex items-center mr-1">Contato:</span>

            <a 
              href={`mailto:${HOME_INFO.email}`}
              aria-label="Enviar E-mail para David Simon"
              className="text-[10px] font-mono font-medium text-[#c9d1d9] bg-[#161b22] px-2.5 py-1 rounded-md border border-[#30363d] flex items-center gap-1.5 hover:border-[#58a6ff]/50 hover:text-white transition-all cursor-pointer"
            >
              <Mail className="w-3 h-3 text-[#58a6ff]" aria-hidden="true" />
              <span>E-mail</span>
            </a>

            <a 
              href={HOME_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Acessar Perfil do LinkedIn em nova aba"
              className="text-[10px] font-mono font-medium text-[#c9d1d9] bg-[#161b22] px-2.5 py-1 rounded-md border border-[#30363d] flex items-center gap-1.5 hover:border-[#0077b5]/50 hover:text-white transition-all cursor-pointer"
            >
              <Linkedin className="w-3 h-3 text-[#0077b5]" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a 
              href={HOME_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Acessar Perfil do GitHub em nova aba"
              className="text-[10px] font-mono font-medium text-[#c9d1d9] bg-[#161b22] px-2.5 py-1 rounded-md border border-[#30363d] flex items-center gap-1.5 hover:border-white/30 hover:text-white transition-all cursor-pointer"
            >
              <Github className="w-3 h-3 text-[#8b949e]" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
