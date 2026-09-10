import React, { useState } from 'react';
import { JOBS_DATA, EDUCATION_DATA } from '../data/portfolioData';
import { TimelineCard } from '../components/TimelineCard';

export default function Journey() {
  const [activeTab, setActiveTab] = useState<'work' | 'education'>('work');

  const isWork = activeTab === 'work';
  const currentData = isWork ? JOBS_DATA : EDUCATION_DATA;

  return (
    <section id="journey" className="py-12 border-t border-[#30363d] scroll-mt-24" aria-label="Jornada Profissional e Acadêmica">
      <div className="space-y-8">
        
        <div 
          role="tablist" 
          aria-label="Navegação da Jornada" 
          className="flex items-center w-full text-center border-b border-[#30363d]/40 pb-5"
        >
          <button
            role="tab"
            id="tab-work"
            aria-selected={isWork}
            aria-controls="tabpanel-work"
            onClick={() => setActiveTab('work')}
            className={`w-1/2 flex items-center justify-center gap-2 py-2 transition-all duration-150 cursor-pointer text-sm sm:text-base md:text-lg font-bold tracking-tight ${
              isWork 
                ? 'text-white border-b-2 border-[#58a6ff]' 
                : 'text-[#8b949e] hover:text-[#c9d1d9]'
            }`}
          >
            <span>Experiência Profissional</span>
          </button>
          
          <button
            role="tab"
            id="tab-education"
            aria-selected={!isWork}
            aria-controls="tabpanel-education"
            onClick={() => setActiveTab('education')}
            className={`w-1/2 flex items-center justify-center gap-2 py-2 transition-all duration-150 cursor-pointer text-sm sm:text-base md:text-lg font-bold tracking-tight ${
              !isWork 
                ? 'text-white border-b-2 border-[#58a6ff]' 
                : 'text-[#8b949e] hover:text-[#c9d1d9]'
            }`}
          >
            <span>Formação & Certificados</span>
          </button>
        </div>

        <div 
          id={`tabpanel-${activeTab}`} 
          role="tabpanel" 
          aria-labelledby={`tab-${activeTab}`} 
          className="space-y-3.5"
        >
          {currentData.map((item) => (
            <TimelineCard key={item.id} type={isWork ? 'job' : 'education'} item={item} />
          ))}
        </div>

      </div>
    </section>
  );
}
