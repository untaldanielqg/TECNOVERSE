
import React, { useState, useEffect } from 'react';

interface TooltipProps {
  title: string;
  usage: string;
  advice: string;
}

const Tooltip: React.FC<TooltipProps> = ({ title, usage, advice }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <div
      className="relative inline-block align-middle ml-2"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        className={`w-6 h-6 flex items-center justify-center rounded-full bg-tecno-purple/20 text-white hover:bg-tecno-purple/30 transition-colors cursor-help ${isOpen ? 'relative z-[91]' : ''}`}
        aria-label="Más información"
      >
        <span className="font-bold text-xs">?</span>
      </button>

      {isOpen && (
        <>
          {/* Backdrop - MouseEnter here closes it (user moved off content) */}
          <div
            className="fixed inset-0 bg-[#13121F]/10 backdrop-blur-sm z-[90]"
            onMouseEnter={() => setIsOpen(false)}
          />

          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] md:absolute md:top-full md:left-1/2 md:w-80 md:translate-y-0 bg-[#13121F] rounded-xl shadow-2xl p-4 border border-white/5 text-sm animate-in fade-in zoom-in duration-200 z-[100] group">
            {/* Invisible bridge for hover continuity */}
            <div className="absolute -top-4 left-0 w-full h-4 bg-transparent"></div>

            <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-white"></div>

            <div className="mb-3">
              <h4 className="font-bold text-white mb-1">¿Qué es esto?</h4>
              <p className="text-[#9CA3AF] leading-relaxed">{title}</p>
            </div>

            <div className="mb-3">
              <h4 className="font-bold text-white mb-1">¿Para qué sirve?</h4>
              <p className="text-[#9CA3AF] leading-relaxed">{usage}</p>
            </div>

            <div className="bg-tecno-purple/5 p-3 rounded-lg border border-tecno-purple/20">
              <h4 className="font-bold text-tecno-purple text-xs uppercase mb-1">Consejo TecnoVerse</h4>
              <p className="text-[#E5E7EB] text-xs italic leading-tight">"{advice}"</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Tooltip;
