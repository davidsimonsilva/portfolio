import React from 'react';

interface TechBadgeProps {
  label: string;
  variant?: 'mono' | 'core';
  className?: string;
}

export const TechBadge: React.FC<TechBadgeProps> = ({ label, variant = 'mono', className = '' }) => {
  if (variant === 'core') {
    return (
      <span 
        className={`text-[10px] font-mono font-medium text-[#c9d1d9] bg-[#161b22] px-2.5 py-1 rounded-md border border-[#30363d] ${className}`}
      >
        {label}
      </span>
    );
  }

  return (
    <span 
      className={`text-[10px] font-mono font-medium text-[#8b949e] bg-[#21262d] px-2 py-0.5 rounded border border-[#30363d] ${className}`}
    >
      {label}
    </span>
  );
};
