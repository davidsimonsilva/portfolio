import React, { useState } from 'react';
import { Calendar, Globe, GraduationCap, Award, Briefcase } from 'lucide-react';

interface Job {
  id: string;
  role: string;
  company: string;
  website?: string;
  duration: string;
  location: string;
  highlight: string;
  skills: string[];
}

interface EducationItem {
  id: string;
  course: string;
  institution: string;
  website?: string;
  duration: string;
  location: string;
  highlight: string;
  skills: string[];
  isCert?: boolean;
}

export default function Journey() {
  const [activeTab, setActiveTab] = useState<'work' | 'education'>('work');

  const jobs: Job[] = [
    {
      id: "agricaph-apoio-tecnico",
      role: "Apoio Técnico (Transformação Digital)",
      company: "Agricaph Consultoria e Gestão",
      website: "https://www.agricaph.com.br",
      duration: "Setembro de 2025 – Atual",
      location: "Uberaba, MG",
      highlight: "Atuação no planejamento de requisitos, mapeamento de processos operacionais rurais e definição da arquitetura para a futura plataforma offline/web/mobile da empresa.",
      skills: ["React Native", "TypeScript", "Node.js", "Arquitetura Offline"]
    },
    {
      id: "pottencial-front-jr",
      role: "Desenvolvedor Front-end Junior",
      company: "Pottencial",
      website: "https://pottencial.com.br",
      location: "Uberaba, MG",
      duration: "Novembro de 2024 – Julho de 2025 (9 meses)",
      highlight: "Evolução e sustentação de múltiplos portais corporativos de alta demanda. Atuação em histórias de ponta a ponta no Azure DevOps, refinamentos técnicos e garantia de qualidade (SonarCloud Nota A).",
      skills: ["React", "TypeScript", "Material UI", "Axios", "Azure DevOps", "SonarCloud"]
    },
    {
      id: "pottencial-front-trainee",
      role: "Desenvolvedor Front-end Trainee",
      company: "Pottencial",
      website: "https://pottencial.com.br",
      location: "Uberaba, MG",
      duration: "Abril de 2022 – Outubro de 2024 (2 anos e 7 meses)",
      highlight: "Desenvolvimento e manutenção de portais, correção de bugs e liderança técnica na migração completa de uma funcionalidade crítica de JS para TS no novo ecossistema.",
      skills: ["React", "JavaScript", "Axios", "Azure DevOps", "SonarCloud", "Git"]
    },
    {
      id: "agricaph-dev-aprendiz",
      role: "Desenvolvedor de Software (Aprendiz)",
      company: "Agricaph Consultoria e Gestão",
      website: "https://www.agricaph.com.br",
      location: "Uberaba, MG",
      duration: "Dezembro de 2020 – Março de 2022 (1 ano e 4 meses)",
      highlight: "Digitalização de fluxos e processos manuais rurais da empresa desenvolvendo telas e módulos móveis funcionais em React Native.",
      skills: ["React Native", "JavaScript", "Mobile Flow"]
    },
    {
      id: "agricaph-aprendiz-dados",
      role: "Aprendiz com Gerenciamento de Dados",
      company: "Agricaph Consultoria e Gestão",
      website: "https://www.agricaph.com.br",
      location: "Uberaba, MG",
      duration: "Março de 2020 – Março de 2022 (2 anos)",
      highlight: "Consolidação e análise operacional/financeira de indicadores agrícolas em planilhas para tomada de decisão e suporte técnico administrativo a clientes.",
      skills: ["Microsoft Excel", "Análise de Dados"]
    }
  ];

  const educationItems: EducationItem[] = [
    {
      id: "edu-anhanguera",
      course: "Análise e Desenvolvimento de Sistemas",
      institution: "Anhanguera Educacional",
      website: "https://www.anhanguera.com",
      duration: "2021 — 2023",
      location: "Uberaba, MG",
      highlight: "Foco em engenharia de software, modelagem de sistemas estruturados, banco de dados relacionais e aplicação de processos ágeis integrados.",
      skills: ["Desenvolvimento de Software", "Banco de Dados", "Modelagem de Sistemas", "Redes de Computadores", "Metodologias Ágeis", "UI/UX & Produto"],
      isCert: false
    },
    {
      id: "cert-scrum",
      course: "Scrum Foundation (SFPC™)",
      institution: "Certiprof",
      website: "https://certiprof.com",
      duration: "Certificação Internacional",
      location: "Online",
      highlight: "Validação internacional de domínio do framework Scrum, abrangendo o desenvolvimento ágil, papéis de times de desenvolvimento e cerimônias ágeis.",
      skills: ["scrum", "agile"],
      isCert: true
    },
    {
      id: "cert-cebrac",
      course: "Desenvolvimento Web Profissional",
      institution: "CEBRAC",
      website: "https://www.cebrac.com.br",
      duration: "Formação Técnica",
      location: "Uberaba, MG",
      highlight: "Aprendizado prático aprofundado dos fundamentos de desenvolvimento front-end, lógica de programação estruturada e modelagem de portais corporativos responsivos.",
      skills: ["HTML", "JS", "CSS", "lógica de programação"],
      isCert: true
    }
  ];

  return (
    <section id="journey" className="py-12 border-t border-[#30363d]">
      <div className="space-y-8">
        
        <div className="flex items-center w-full text-center border-b border-[#30363d]/40 pb-5">
          <button
            onClick={() => setActiveTab('work')}
            className={`w-1/2 flex items-center justify-center gap-2 sm:gap-3 py-2 transition-all duration-150 cursor-pointer text-sm sm:text-lg md:text-xl font-extrabold tracking-tight ${
              activeTab === 'work' 
                ? 'text-white' 
                : 'text-[#8b949e] hover:text-[#c9d1d9]'
            }`}
          >
            <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[#58a6ff]" />
            <span>Experiência Profissional</span>
          </button>
          
          <span className="text-[#30363d] select-none px-2 text-sm sm:text-lg md:text-xl font-light">|</span>
          
          <button
            onClick={() => setActiveTab('education')}
            className={`w-1/2 flex items-center justify-center gap-2 sm:gap-3 py-2 transition-all duration-150 cursor-pointer text-sm sm:text-lg md:text-xl font-extrabold tracking-tight ${
              activeTab === 'education' 
                ? 'text-white' 
                : 'text-[#8b949e] hover:text-[#c9d1d9]'
            }`}
          >
            <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[#58a6ff]" />
            <span>Formação & Certificados</span>
          </button>
        </div>

        {activeTab === 'work' ? (
          <div className="space-y-3.5">
            {jobs.map((job) => (
              <div 
                key={job.id}
                className="p-4 bg-[#161b22] hover:bg-[#1c2128]/50 border border-[#30363d] hover:border-[#8b949e]/30 rounded-xl transition-all duration-150 flex flex-col sm:flex-row sm:items-start justify-between gap-3 group"
              >
                <div className="space-y-3.5 flex-1">
                  <div className="flex items-center gap-3">
                    {job.website ? (
                      <a 
                        href={job.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-[#0d1117] border border-[#30363d] hover:border-[#58a6ff]/50 flex items-center justify-center text-[#58a6ff] shrink-0 transition-all cursor-pointer hover:bg-[#161b22]"
                        title={`Visitar site de ${job.company}`}
                      >
                        <Briefcase className="w-4 h-4 text-[#58a6ff]" />
                      </a>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#0d1117] border border-[#30363d] flex items-center justify-center text-[#58a6ff] shrink-0">
                        <Briefcase className="w-4 h-4 text-[#58a6ff]" />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-1.5">
                        {job.website ? (
                          <a 
                            href={job.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-white hover:text-[#58a6ff] hover:underline transition-colors cursor-pointer"
                          >
                            {job.company}
                          </a>
                        ) : (
                          <span className="text-sm font-bold text-white">{job.company}</span>
                        )}
                      </div>
                      <p className="text-[11px] font-mono font-semibold text-[#8b949e] mt-0.5">
                        {job.role}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-[11px] sm:text-xs text-[#c9d1d9] leading-relaxed font-sans max-w-3xl">
                    {job.highlight}
                  </p>
 
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {job.skills.map(skill => (
                      <span 
                        key={skill}
                        className="text-[10px] font-mono font-medium text-[#8b949e] bg-[#21262d] px-2 py-0.5 rounded border border-[#30363d]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
 
                <div className="flex sm:flex-col items-start sm:items-end gap-3 sm:gap-1 text-[10px] font-mono text-[#8b949e] shrink-0 pt-0.5 sm:text-right border-t sm:border-t-0 border-[#30363d]/50 pt-2 sm:pt-0">
                  <span className="flex items-center gap-1 bg-[#21262d] sm:bg-transparent px-2 py-1 sm:p-0 rounded sm:rounded-none border sm:border-0 border-[#30363d]">
                    <Calendar className="w-3.5 h-3.5 sm:w-3 sm:h-3 text-[#8b949e]" />
                    <span>{job.duration}</span>
                  </span>
                </div>
 
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3.5">
            {educationItems.map((edu) => (
              <div 
                key={edu.id}
                className="p-4 bg-[#161b22] hover:bg-[#1c2128]/50 border border-[#30363d] hover:border-[#8b949e]/30 rounded-xl transition-all duration-150 flex flex-col sm:flex-row sm:items-start justify-between gap-3 group"
              >
                <div className="space-y-2 flex-1">
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-[#58a6ff] transition-colors leading-tight flex items-center gap-1.5">
                      {edu.isCert ? (
                        <Award className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <GraduationCap className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      )}
                      <span>{edu.course}</span>
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                      <p className="text-[11px] font-mono font-semibold text-[#8b949e]">
                        {edu.institution}
                      </p>
                      {edu.website && (
                        <>
                          <span className="text-[#30363d] select-none text-[10px]">•</span>
                          <a 
                            href={edu.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#58a6ff] hover:text-[#388bfd] hover:underline transition-colors cursor-pointer"
                          >
                            <Globe className="w-3 h-3 text-[#58a6ff]" />
                            <span>Website</span>
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-[11px] sm:text-xs text-[#c9d1d9] leading-relaxed font-sans max-w-3xl">
                    {edu.highlight}
                  </p>
 
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {edu.skills.map(tag => (
                      <span 
                        key={tag}
                        className="text-[10px] font-mono font-medium text-[#8b949e] bg-[#21262d] px-2 py-0.5 rounded border border-[#30363d]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
 
                <div className="flex sm:flex-col items-start sm:items-end gap-3 sm:gap-1 text-[10px] font-mono text-[#8b949e] shrink-0 pt-0.5 sm:text-right border-t sm:border-t-0 border-[#30363d]/50 pt-2 sm:pt-0">
                  <span className="flex items-center gap-1 bg-[#21262d] sm:bg-transparent px-2 py-1 sm:p-0 rounded sm:rounded-none border sm:border-0 border-[#30363d]">
                    <Calendar className="w-3.5 h-3.5 sm:w-3 sm:h-3 text-[#8b949e]" />
                    <span>{edu.duration}</span>
                  </span>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
