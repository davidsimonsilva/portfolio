import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { SkillItem } from '../types/portfolio';

interface SkillCardProps {
  skill: SkillItem;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={skill.link}
      target="_blank"
      rel="noreferrer"
      aria-label={`Saber mais sobre ${skill.name}`}
      className="h-[120px] sm:h-[130px] p-2 bg-[#161b22] border border-[#30363d] rounded-xl flex flex-col items-center justify-center gap-2.5 group transition-all duration-300 hover:-translate-y-1 hover:scale-103 cursor-pointer relative overflow-hidden"
      style={{
        ['--glow-color' as string]: skill.glowColor,
      } as React.CSSProperties}
    >
      <div className="w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
        {!skill.logoUrl || imgError ? (
          <Sparkles className="w-7 h-7 text-[#a855f7] transition-transform duration-300 group-hover:scale-110" />
        ) : (
          <img 
            src={skill.logoUrl} 
            alt={`Logo da tecnologia ${skill.name}`} 
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            width="32"
            height="32"
            onError={() => setImgError(true)}
            className={`w-8 h-8 object-contain ${skill.invertOnDark ? 'brightness-0 invert' : ''}`} 
          />
        )}
      </div>
      
      <span className="text-[10px] sm:text-[11px] font-bold text-[#8b949e] group-hover:text-white transition-colors text-center leading-snug tracking-wide max-w-full px-1.5 break-words">
        {skill.name}
      </span>

      <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-transparent shadow-[0_0_15px_var(--glow-color)]" />
    </a>
  );
};
