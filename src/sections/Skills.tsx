import React from 'react';
import { Cpu } from 'lucide-react';
import { CORE_SKILLS, RADAR_SKILLS } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { SkillCard } from '../components/SkillCard';

export default function Skills() {
  return (
    <section id="skills" className="py-12 border-t border-[#30363d] scroll-mt-24" aria-label="Competências Técnicas">
      <div className="space-y-10">
        
        <SectionHeading 
          icon={<Cpu className="w-5 h-5" />}
          title="Competências Técnicas"
          description="Minhas principais stacks profissionais e ferramentas que utilizo no meu dia a dia."
        />

        <div className="space-y-4">
          <h3 className="text-xs font-mono font-bold text-[#8b949e] uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#58a6ff]" aria-hidden="true"></span>
            <span>Competências Principais (Core)</span>
          </h3>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3" aria-label="Tecnologias Core">
            {CORE_SKILLS.map((tech) => (
              <SkillCard key={tech.name} skill={tech} />
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#30363d]/40">
          <h3 className="text-xs font-mono font-bold text-[#8b949e] uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" aria-hidden="true"></span>
            <span>Estudos & No Radar</span>
          </h3>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3" aria-label="Tecnologias em Estudo">
            {RADAR_SKILLS.map((tech) => (
              <SkillCard key={tech.name} skill={tech} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
