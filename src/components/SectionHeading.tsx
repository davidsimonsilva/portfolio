import React, { ReactNode } from 'react';

interface SectionHeadingProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  description,
  className = ''
}) => {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="text-xs sm:text-sm text-[#8b949e] font-normal leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
