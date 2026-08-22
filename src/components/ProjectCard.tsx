import React, { useState } from 'react';
import { Globe, Github, ArrowUpRight } from 'lucide-react';
import { Project } from '../types/portfolio';
import { InteractiveMockup } from './InteractiveMockup';
import { TechBadge } from './TechBadge';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [imgError, setImgError] = useState(false);
  const targetUrl = project.liveUrl || project.sourceUrl;

  return (
    <article 
      className="p-5 bg-[#161b22] border border-[#30363d] rounded-2xl flex flex-col justify-between gap-5 group hover:border-[#8b949e]/30 transition-all duration-300 shadow-lg"
      aria-labelledby={`project-title-${project.id}`}
    >
      {project.imageUrl && !imgError ? (
        <a
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={`Abrir ${project.title} em nova aba`}
          aria-label={`Ver detalhes ou aplicação de ${project.title}`}
          className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#0d1117] border border-[#30363d]/60 block focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <img
            src={project.imageUrl}
            alt={`Pré-visualização do projeto ${project.title}`}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </a>
      ) : (
        <InteractiveMockup screenBg="bg-[#0b0f19]" ariaLabel={`Pré-visualização do projeto ${project.title}`}>
          <div className="w-full h-full p-2 flex flex-col justify-between text-left select-none text-[7px] sm:text-[8px] font-mono">
            <div className="flex items-center justify-between border-b border-gray-800/60 pb-1">
              <span className="font-extrabold text-blue-400 flex items-center gap-1">
                <span>{project.mockupHeader.icon}</span> {project.mockupHeader.title}
              </span>
              <span className="text-[6px] text-blue-300">{project.mockupHeader.badge}</span>
            </div>

            <div className="space-y-0.5 text-[6px] text-gray-300 leading-tight">
              {project.mockupRows.map((row, idx) => (
                <div key={idx} className="flex justify-between items-center bg-[#161b22] px-1 py-0.5 rounded border border-[#30363d]">
                  <span className="text-gray-400">{row.label}</span>
                  <span className={
                    row.color === 'emerald' ? 'text-emerald-400' : 
                    row.color === 'purple' ? 'text-purple-300' : 'text-blue-400'
                  }>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 px-1 py-0.5 rounded flex justify-between items-center text-[6px] font-mono text-blue-300">
              <span>{project.mockupFooter.left}</span>
              <span>{project.mockupFooter.right}</span>
            </div>
          </div>
        </InteractiveMockup>
      )}

      <div className="space-y-2 text-left">
        <h3 id={`project-title-${project.id}`} className="text-base font-extrabold text-white group-hover:text-[#58a6ff] transition-colors flex items-center justify-between">
          <span>{project.title}</span>
        </h3>
        <p className="text-xs sm:text-sm text-[#8b949e] leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Tecnologias utilizadas">
          {project.tags.map((tag) => (
            <TechBadge key={tag} label={tag} />
          ))}
        </div>

        <div className="flex items-center gap-2 pt-1 border-t border-[#30363d]/50">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`Acessar aplicação em tempo real: ${project.title}`}
              aria-label={`Ver aplicação ${project.title} em nova aba`}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-[#1f6feb] hover:bg-[#388bfd] text-white font-extrabold rounded-lg text-xs transition-all shadow-md active:scale-95"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Ver Aplicação</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>
          )}

          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`Ver repositório do projeto no GitHub: ${project.title}`}
            aria-label={`Ver código-fonte e documentação de ${project.title} no GitHub`}
            className={`${project.liveUrl ? 'flex-1' : 'w-full'} flex items-center justify-center gap-1.5 px-3 py-2 bg-[#21262d] hover:bg-[#30363d] text-[#c9d1d9] hover:text-white font-bold rounded-lg text-xs border border-[#30363d] transition-all active:scale-95`}
          >
            <Github className="w-3.5 h-3.5 text-[#8b949e]" />
            <span>Código & Docs</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#8b949e]" />
          </a>
        </div>
      </div>
    </article>
  );
};
