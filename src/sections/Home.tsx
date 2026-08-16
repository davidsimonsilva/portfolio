import React from 'react';
import { Mail, ArrowRight, MessageCircle, Linkedin, Github } from 'lucide-react';

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const coreStacks = [
    "React", "TypeScript", "React Native", "APIs RESTful", "Azure DevOps", "SonarCloud", "Metodologias Ágeis"
  ];

  return (
    <section id="home" className="py-12 sm:py-16 flex flex-col justify-center relative">
      <div className="space-y-6 max-w-3xl">

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-none">
            David Simon
          </h1>
          <p className="text-lg sm:text-xl font-bold text-[#58a6ff] tracking-tight">
            Desenvolvedor Front-end & Analista de Sistemas
          </p>
        </div>

        <p className="text-xs sm:text-sm text-[#8b949e] leading-relaxed max-w-2xl font-normal">
          Atuo no desenvolvimento de aplicações corporativas com <strong className="text-white font-semibold">React e TypeScript</strong>, participando da construção de interfaces, integração com APIs e evolução contínua de produtos digitais. Minha experiência passa por sistemas utilizados por diferentes perfis de usuários, onde qualidade, manutenção e entendimento do negócio são tão importantes quanto o código. Atualmente contribuo para o planejamento de uma plataforma voltada à digitalização de operações rurais.
        </p>

        <div className="space-y-3.5 pt-1 w-full flex flex-col items-start">
          <div className="flex flex-wrap gap-1.5 items-center">
            <span className="text-[10px] uppercase font-mono text-[#8b949e] tracking-wider flex items-center mr-1">Core:</span>
            {coreStacks.map(stack => (
              <span 
                key={stack}
                className="text-[10px] font-mono font-medium text-[#c9d1d9] bg-[#161b22] px-2.5 py-1 rounded-md border border-[#30363d]"
              >
                {stack}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full">
            <span className="text-[10px] uppercase font-mono text-[#8b949e] tracking-wider flex items-center mr-1">Contato:</span>
            
            <a 
              href="https://wa.me/5534998200981"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono font-medium text-[#c9d1d9] bg-[#161b22] px-2.5 py-1 rounded-md border border-[#30363d] flex items-center gap-1.5 hover:border-[#3fb950]/50 hover:text-white transition-all cursor-pointer"
            >
              <MessageCircle className="w-3 h-3 text-[#3fb950]" />
              <span>WhatsApp</span>
            </a>

            <a 
              href="mailto:dsimongomes@gmail.com"
              className="text-[10px] font-mono font-medium text-[#c9d1d9] bg-[#161b22] px-2.5 py-1 rounded-md border border-[#30363d] flex items-center gap-1.5 hover:border-[#58a6ff]/50 hover:text-white transition-all cursor-pointer"
            >
              <Mail className="w-3 h-3 text-[#58a6ff]" />
              <span>E-mail</span>
            </a>

            <a 
              href="https://www.linkedin.com/in/david-simon-gomes"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono font-medium text-[#c9d1d9] bg-[#161b22] px-2.5 py-1 rounded-md border border-[#30363d] flex items-center gap-1.5 hover:border-[#0077b5]/50 hover:text-white transition-all cursor-pointer"
            >
              <Linkedin className="w-3 h-3 text-[#0077b5]" />
              <span>LinkedIn</span>
            </a>

            <a 
              href="https://github.com/davidgomes-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono font-medium text-[#c9d1d9] bg-[#161b22] px-2.5 py-1 rounded-md border border-[#30363d] flex items-center gap-1.5 hover:border-white/30 hover:text-white transition-all cursor-pointer"
            >
              <Github className="w-3 h-3 text-[#8b949e]" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
