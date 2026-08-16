import React from 'react';
import { Cpu, Sparkles } from 'lucide-react';

interface SkillItem {
  name: string;
  logoUrl?: string;
  icon?: React.ReactNode;
  glowColor: string;
  brandColor: string;
  link: string;
  invertOnDark?: boolean;
}

export default function Skills() {
  const coreTechnologies: SkillItem[] = [
    {
      name: "React",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      glowColor: "rgba(97, 218, 251, 0.25)",
      brandColor: "#61dafb",
      link: "https://react.dev/"
    },
    {
      name: "TypeScript",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      glowColor: "rgba(49, 120, 198, 0.25)",
      brandColor: "#3178c6",
      link: "https://www.typescriptlang.org/"
    },
    {
      name: "React Native",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      glowColor: "rgba(97, 218, 251, 0.25)",
      brandColor: "#61dafb",
      link: "https://reactnative.dev/"
    },
    {
      name: "Tailwind CSS",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      glowColor: "rgba(56, 189, 248, 0.25)",
      brandColor: "#38bdf8",
      link: "https://tailwindcss.com/"
    },
    {
      name: "Material UI",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/materialui/materialui-original.svg",
      glowColor: "rgba(0, 127, 255, 0.25)",
      brandColor: "#007fff",
      link: "https://mui.com/"
    },
    {
      name: "Axios & APIs",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/axios/axios-plain.svg",
      glowColor: "rgba(90, 41, 228, 0.25)",
      brandColor: "#5a29e4",
      link: "https://axios-http.com/"
    },
    {
      name: "Git & GitHub",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      glowColor: "rgba(240, 80, 50, 0.25)",
      brandColor: "#f05032",
      link: "https://github.com/"
    },
    {
      name: "SonarCloud",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sonarqube/sonarqube-original.svg",
      glowColor: "rgba(243, 112, 42, 0.25)",
      brandColor: "#f3702a",
      link: "https://www.sonarsource.com/products/sonarcloud/"
    }
  ];

  const radarTechnologies: SkillItem[] = [
    {
      name: "Node.js",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
      glowColor: "rgba(51, 153, 51, 0.25)",
      brandColor: "#339933",
      link: "https://nodejs.org/"
    },
    {
      name: "Express",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
      glowColor: "rgba(240, 240, 240, 0.15)",
      brandColor: "#e2e8f0",
      link: "https://expressjs.com/",
      invertOnDark: true
    },
    {
      name: "PostgreSQL",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      glowColor: "rgba(51, 103, 145, 0.25)",
      brandColor: "#336791",
      link: "https://www.postgresql.org/"
    },
    {
      name: "Python",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      glowColor: "rgba(55, 118, 171, 0.25)",
      brandColor: "#3776ab",
      link: "https://www.python.org/"
    },
    {
      name: "FastAPI",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
      glowColor: "rgba(0, 150, 136, 0.25)",
      brandColor: "#009688",
      link: "https://fastapi.tiangolo.com/"
    },
    {
      name: "Docker",
      logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      glowColor: "rgba(36, 150, 237, 0.25)",
      brandColor: "#2496ed",
      link: "https://www.docker.com/"
    },
    {
      name: "IA & Automações",
      icon: <Sparkles className="w-7 h-7 text-[#a855f7] transition-transform duration-300 group-hover:scale-110" />,
      glowColor: "rgba(168, 85, 247, 0.25)",
      brandColor: "#a855f7",
      link: "https://ollama.com/"
    }
  ];

  return (
    <section id="skills" className="py-12 border-t border-[#30363d]">
      <div className="space-y-10">
        
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#58a6ff] shrink-0" />
            <span>Competências Técnicas</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#8b949e]">
            Minhas principais stacks profissionais e ferramentas que utilizo no meu dia a dia.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-mono font-bold text-[#8b949e] uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#58a6ff]"></span>
            <span>Competências Principais (Core)</span>
          </h3>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {coreTechnologies.map((tech) => (
              <a
                key={tech.name}
                href={tech.link}
                target="_blank"
                rel="noreferrer"
                className="h-[120px] sm:h-[130px] p-2 bg-[#161b22] border border-[#30363d] rounded-xl flex flex-col items-center justify-center gap-2.5 group transition-all duration-300 hover:-translate-y-1 hover:scale-103 cursor-pointer relative overflow-hidden"
                style={{
                  ['--glow-color' as any]: tech.glowColor,
                }}
              >
                <div className="w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {tech.icon ? (
                    tech.icon
                  ) : (
                    <img 
                      src={tech.logoUrl} 
                      alt={`${tech.name} logo`} 
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 object-contain" 
                    />
                  )}
                </div>
                
                <span className="text-[10px] sm:text-[11px] font-bold text-[#8b949e] group-hover:text-white transition-colors text-center leading-snug tracking-wide max-w-full px-1.5 break-words">
                  {tech.name}
                </span>

                <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-transparent shadow-[0_0_15px_var(--glow-color)]" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#30363d]/40">
          <h3 className="text-xs font-mono font-bold text-[#8b949e] uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            <span>Estudos & No Radar</span>
          </h3>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {radarTechnologies.map((tech) => (
              <a
                key={tech.name}
                href={tech.link}
                target="_blank"
                rel="noreferrer"
                className="h-[120px] sm:h-[130px] p-2 bg-[#161b22] border border-[#30363d] rounded-xl flex flex-col items-center justify-center gap-2.5 group transition-all duration-300 hover:-translate-y-1 hover:scale-103 cursor-pointer relative overflow-hidden"
                style={{
                  ['--glow-color' as any]: tech.glowColor,
                }}
              >
                <div className="w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {tech.icon ? (
                    tech.icon
                  ) : (
                    <img 
                      src={tech.logoUrl} 
                      alt={`${tech.name} logo`} 
                      referrerPolicy="no-referrer"
                      className={`w-8 h-8 object-contain ${tech.invertOnDark ? 'brightness-0 invert' : ''}`} 
                    />
                  )}
                </div>
                
                <span className="text-[10px] sm:text-[11px] font-bold text-[#8b949e] group-hover:text-white transition-colors text-center leading-snug tracking-wide max-w-full px-1.5 break-words">
                  {tech.name}
                </span>

                <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-transparent shadow-[0_0_15px_var(--glow-color)]" />
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
