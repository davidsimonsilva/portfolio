import React from 'react';
import { Folder } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="py-12 border-t border-[#30363d] scroll-mt-24" aria-label="Projetos em Destaque">
      <div className="space-y-8">
        
        <SectionHeading 
          icon={<Folder className="w-5 h-5" />}
          title="Projetos em Destaque"
          description="Demonstrações de sistemas complexos e arquiteturas front-end desenvolvidas com rigor técnico."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS_DATA.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}
