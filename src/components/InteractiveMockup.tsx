import React, { ReactNode } from 'react';

interface InteractiveMockupProps {
  screenBg: string;
  children: ReactNode;
  ariaLabel?: string;
}

export const InteractiveMockup: React.FC<InteractiveMockupProps> = ({
  screenBg,
  children,
  ariaLabel = "Simulação de tela da aplicação"
}) => {
  return (
    <div 
      className="w-full flex items-center justify-center py-6 bg-[#0d1117] rounded-xl border border-[#30363d]/50 relative overflow-hidden h-48 select-none"
      aria-label={ariaLabel}
      role="img"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#30363d_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />

      <div className="relative w-48 sm:w-56 h-32 flex flex-col items-center justify-center transition-transform duration-500 group-hover:scale-105" style={{ perspective: '800px' }}>
        <div 
          className={`relative w-40 sm:w-48 h-24 rounded-lg border-[3.5px] border-[#2d333b] shadow-2xl overflow-hidden ${screenBg}`}
          style={{
            transform: 'rotateX(-12deg) rotateY(-18deg) rotateZ(3deg)',
            transformStyle: 'preserve-3d',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none z-20" />
          {children}
        </div>

        <div 
          className="absolute -bottom-1 w-44 sm:w-52 h-2 rounded-b-md bg-gradient-to-b from-[#30363d] to-[#1c2128] border-t border-gray-700"
          style={{
            transform: 'rotateX(70deg) rotateY(-18deg) rotateZ(3deg) translateY(24px) translateZ(5px)',
            boxShadow: '0 20px 30px rgba(0, 0, 0, 0.9)'
          }}
        >
          <div className="absolute left-1/2 -translate-x-1/2 top-[1px] w-10 h-1 bg-[#161b22]/80 rounded-t-sm" />
        </div>
      </div>
    </div>
  );
};
