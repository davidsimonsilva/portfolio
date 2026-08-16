import React from 'react';
import { Folder, Globe, Github, ArrowUpRight } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  websiteUrl: string;
  sourceUrl: string;
  tags: string[];
  screenBg: string;
  screenContent: React.ReactNode;
}

export default function Projects() {
  const projects: Project[] = [
    {
      id: "store-lab",
      title: "Store Lab — Plataforma & Experimentos",
      description: "Laboratório de engenharia pessoal para testes de alta performance, consumo otimizado de APIs REST, componentização avançada em React e testes rigorosos de design responsivo.",
      websiteUrl: "https://store-lab-six.vercel.app/",
      sourceUrl: "https://github.com/davidsimonbr",
      tags: ["React", "TypeScript", "Tailwind CSS", "Vercel Deploy"],
      screenBg: "bg-[#0b0f19]",
      screenContent: (
        <div className="w-full h-full p-2.5 flex flex-col justify-between text-left select-none text-[8px] sm:text-[9px]">
          <div className="flex items-center justify-between border-b border-gray-800/40 pb-1">
            <span className="font-extrabold text-emerald-400 tracking-wider">STORE LAB</span>
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/50" />
              <span className="w-1.5 h-1.5 rounded-full bg-gray-700" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5 my-1">
            <div className="p-1.5 rounded-md bg-[#161b22] border border-[#30363d] space-y-1">
              <div className="h-1 w-full bg-emerald-500/20 rounded" />
              <div className="h-1 w-2/3 bg-gray-700 rounded" />
            </div>
            <div className="p-1.5 rounded-md bg-[#161b22] border border-[#30363d] space-y-1">
              <div className="h-1 w-full bg-blue-500/20 rounded" />
              <div className="h-1 w-2/3 bg-gray-700 rounded" />
            </div>
          </div>
          <div className="bg-emerald-500/5 border border-emerald-500/10 p-1 rounded flex justify-between items-center text-[7px] font-mono text-emerald-400">
            <span>Core Web Vitals</span>
            <span>99% Performance</span>
          </div>
        </div>
      )
    },
    {
      id: "llm-case",
      title: "LLM Case — Assistente Inteligente",
      description: "Interface reativa para processamento de prompts corporativos e integração prática com modelos de linguagem avançados (LLMs), com fluxos de mensagens em tempo real e IA de alto impacto.",
      websiteUrl: "https://linkedin.com/in/davidsimonbr",
      sourceUrl: "https://github.com/davidsimonbr",
      tags: ["React", "TypeScript", "Node.js", "AI Integration", "Tailwind CSS"],
      screenBg: "bg-[#0d1117]",
      screenContent: (
        <div className="w-full h-full p-2 flex flex-col justify-end gap-1.5 text-left select-none text-[7px] sm:text-[8px]">
          <div className="absolute top-2 left-2 right-2 flex items-center justify-between border-b border-gray-800/50 pb-1">
            <span className="font-mono font-bold text-purple-400">Gemini Assistant</span>
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
          </div>
          <div className="space-y-1">
            <div className="self-end ml-auto max-w-[70%] bg-purple-500/10 border border-purple-500/20 p-1 rounded text-right">
              <span className="text-[6px] text-[#8b949e]">Como otimizar a usabilidade?</span>
            </div>
            <div className="self-start max-w-[80%] bg-[#161b22] border border-[#30363d] p-1 rounded">
              <span className="text-[6px] text-white">Prefira espaçamentos lineares e alta legibilidade de fontes...</span>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="projects" className="py-12 border-t border-[#30363d]">
      <div className="space-y-8">
        
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Folder className="w-5 h-5 text-[#58a6ff] shrink-0" />
            <span>Projetos em Destaque</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#8b949e]">
            Demonstrações de sistemas complexos e arquiteturas front-end desenvolvidas com rigor técnico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="p-5 bg-[#161b22] border border-[#30363d] rounded-2xl flex flex-col justify-between gap-5 group hover:border-[#8b949e]/30 transition-all duration-300 shadow-lg"
            >
              
              <div className="w-full flex items-center justify-center py-6 bg-[#0d1117] rounded-xl border border-[#30363d]/50 relative overflow-hidden h-48 select-none">
                
                <div className="absolute inset-0 bg-[radial-gradient(#30363d_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />

                <div className="relative w-48 sm:w-56 h-32 flex flex-col items-center justify-center transition-transform duration-500 group-hover:scale-105" style={{ perspective: '800px' }}>
                  
                  <div 
                    className={`relative w-40 sm:w-48 h-24 rounded-lg border-[3.5px] border-[#2d333b] shadow-2xl overflow-hidden ${project.screenBg}`}
                    style={{
                      transform: 'rotateX(-12deg) rotateY(-18deg) rotateZ(3deg)',
                      transformStyle: 'preserve-3d',
                      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none z-20" />
                    {project.screenContent}
                  </div>

                  <div 
                    className="absolute -bottom-1 w-44 sm:w-52 h-2 rounded-b-md bg-gradient-to-b from-[#30363d] to-[#1c2128] border-t border-gray-700"
                    style={{
                      transform: 'rotateX(70deg) rotateY(-18deg) rotateZ(3deg) translateY(24px) translateZ(5px)',
                      boxShadow: '0 20px 30px rgba(0, 0, 0, 0.9)'
                    }}
                  >
                    <div className="absolute left-1/2 -translate-x-1/2 top-[1px] w-10 h-1 bg-[#161b22]/80 rounded-t-sm" />
                  </div>

                </div>
              </div>

              <div className="space-y-2 text-left">
                <h3 className="text-base font-extrabold text-white group-hover:text-[#58a6ff] transition-colors flex items-center justify-between">
                  <span>{project.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#8b949e] leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map(tag => (
                  <span 
                    key={tag}
                    className="text-[10px] font-mono font-medium text-[#c9d1d9] bg-[#21262d] px-2.5 py-0.5 rounded border border-[#30363d]/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-[#30363d]/60 flex items-center gap-2.5">
                
                <a 
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-[#1f6feb] hover:bg-[#388bfd] text-white font-extrabold rounded-lg text-xs transition-all shadow-md active:scale-95"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Website</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a 
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-[#21262d] hover:bg-[#30363d] text-[#c9d1d9] hover:text-white font-bold rounded-lg text-xs border border-[#30363d] transition-all active:scale-95"
                >
                  <Github className="w-3.5 h-3.5 text-[#8b949e]" />
                  <span>Código</span>
                </a>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
