import React from 'react';
import { Calendar, Briefcase, GraduationCap, Award } from 'lucide-react';
import { Job, EducationItem } from '../types/portfolio';
import { LogoAvatar } from './LogoAvatar';
import { TechBadge } from './TechBadge';

type TimelineCardProps = 
  | { type: 'job'; item: Job }
  | { type: 'education'; item: EducationItem };

export const TimelineCard: React.FC<TimelineCardProps> = (props) => {
  const isJob = props.type === 'job';
  
  const title = isJob ? props.item.company : props.item.institution;
  const subtitle = isJob ? props.item.role : props.item.course;
  const item = props.item;

  const fallbackIcon = isJob ? (
    <Briefcase className="w-4 h-4 text-[#58a6ff]" />
  ) : props.item.isCert ? (
    <Award className="w-4 h-4 text-emerald-400 shrink-0" />
  ) : (
    <GraduationCap className="w-4 h-4 text-sky-400 shrink-0" />
  );

  return (
    <article className="p-4 bg-[#161b22] hover:bg-[#1c2128]/50 border border-[#30363d] hover:border-[#8b949e]/30 rounded-xl transition-all duration-150 flex flex-col sm:flex-row sm:items-start justify-between gap-3 group">
      <div className="space-y-3.5 flex-1">
        <div className="flex items-center gap-3">
          {item.website ? (
            <a 
              href={item.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-[#0d1117] border border-[#30363d] hover:border-[#58a6ff]/50 flex items-center justify-center text-[#58a6ff] shrink-0 transition-all cursor-pointer hover:bg-[#161b22] p-2"
              title={`Visitar site de ${title}`}
              aria-label={`Visitar site de ${title}`}
            >
              <LogoAvatar 
                logoUrl={item.logoUrl} 
                alt={title} 
                fallback={fallbackIcon} 
              />
            </a>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-[#0d1117] border border-[#30363d] flex items-center justify-center text-[#58a6ff] shrink-0 p-2">
              <LogoAvatar 
                logoUrl={item.logoUrl} 
                alt={title} 
                fallback={fallbackIcon} 
              />
            </div>
          )}
          <div>
            <div className="flex items-center gap-1.5">
              {item.website ? (
                <a 
                  href={item.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-white hover:text-[#58a6ff] hover:underline transition-colors cursor-pointer"
                >
                  {title}
                </a>
              ) : (
                <span className="text-sm font-bold text-white">{title}</span>
              )}
            </div>
            <p className="text-[11px] font-mono font-semibold text-[#8b949e] mt-0.5">
              {subtitle}
            </p>
          </div>
        </div>
        
        <p className="text-[11px] sm:text-xs text-[#c9d1d9] leading-relaxed font-sans max-w-3xl">
          {item.highlight}
        </p>

        <div className="flex flex-wrap items-center gap-1.5 pt-1" aria-label="Competências">
          {item.skills.map(skill => (
            <TechBadge key={skill} label={skill} />
          ))}
        </div>
      </div>

      <div className="flex sm:flex-col items-start sm:items-end gap-3 sm:gap-1 text-[10px] font-mono text-[#8b949e] shrink-0 pt-0.5 sm:text-right border-t sm:border-t-0 border-[#30363d]/50 pt-2 sm:pt-0">
        <span className="flex items-center gap-1 bg-[#21262d] sm:bg-transparent px-2 py-1 sm:p-0 rounded sm:rounded-none border sm:border-0 border-[#30363d]">
          <Calendar className="w-3.5 h-3.5 sm:w-3 sm:h-3 text-[#8b949e]" />
          <span>{item.duration}</span>
        </span>
      </div>
    </article>
  );
};
