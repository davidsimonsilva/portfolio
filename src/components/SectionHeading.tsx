import React, { ReactNode } from 'react';

interface SectionHeadingProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  icon,
  title,
  description,
  className = ''
}) => {
  return (
    <div className={`space-y-1 ${className}`}>
      <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
        {icon && <span className="text-[#58a6ff] shrink-0">{icon}</span>}
        <span>{title}</span>
      </h2>
      {description && (
        <p className="text-xs sm:text-sm text-[#8b949e]">
          {description}
        </p>
      )}
    </div>
  );
};
