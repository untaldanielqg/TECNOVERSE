
import React from 'react';

interface FooterPriceProps {
  totalPrice: number;
  currentStep: number;
  onNext: () => void;
  onPrev: () => void;
}

const FooterPrice: React.FC<FooterPriceProps> = ({ totalPrice, currentStep, onNext, onPrev }) => {
  if (currentStep === 18) return null; // Summary has its own buttons

  return (
    <footer className="fixed bottom-0 left-0 w-full bg-[#13121F] border-t border-white/5 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] px-4 py-4 z-40">
      <div className="container mx-auto flex items-center justify-between gap-4">
        
        <div className="flex flex-col">
          <span className="text-[10px] md:text-xs text-[#8A8F9C] uppercase font-bold tracking-wider">Inversión actual</span>
          <div className="flex items-baseline gap-1">
            <span className="text-lg md:text-2xl font-black text-white">
              ${totalPrice.toLocaleString('es-CL')}
            </span>
            <span className="text-[10px] md:text-xs text-[#6B7280] font-medium">CLP</span>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          {currentStep > 0 && (
            <button
              onClick={onPrev}
              className="px-4 py-2.5 md:px-6 md:py-3 rounded-xl border border-white/10 text-[#9CA3AF] font-semibold text-sm hover:bg-[#1D1B2E] transition-colors"
            >
              Atrás
            </button>
          )}
          <button
            onClick={onNext}
            className="px-6 py-2.5 md:px-10 md:py-3 rounded-xl bg-black text-white font-bold text-sm md:text-base hover:bg-gray-900 shadow-lg shadow-black/10 active:scale-95 transition-all flex items-center gap-2"
          >
            Continuar
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default FooterPrice;
