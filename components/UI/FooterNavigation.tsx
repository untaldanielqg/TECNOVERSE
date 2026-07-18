import React from 'react';

interface FooterNavigationProps {
    currentStep: number;
    onNext: () => void;
    onPrev: () => void;
}

const FooterNavigation: React.FC<FooterNavigationProps> = ({ currentStep, onNext, onPrev }) => {
    // Hide footer only on Final Summary (Step 22)
    if (currentStep >= 22) return null;

    const getButtonText = () => {
        switch (currentStep) {
            case 0: return 'Comenzar';
            default: return 'Continuar';
        }
    };

    return (
        <footer className="fixed bottom-0 left-0 w-full bg-[#13121F]/80 backdrop-blur-xl border-t border-white/5 shadow-[0_-4px_30px_rgba(0,0,0,0.05)] px-4 py-4 z-50 transition-all duration-300">
            <div className="container mx-auto flex items-center justify-between md:justify-center gap-4 max-w-3xl">
                {currentStep > 0 && (
                    <button
                        onClick={onPrev}
                        className="px-6 py-3.5 rounded-xl border-2 border-white/5 text-[#8A8F9C] font-bold text-sm hover:border-white/20 hover:text-white hover:bg-[#13121F] transition-all active:scale-95"
                    >
                        Atrás
                    </button>
                )}
                <button
                    onClick={onNext}
                    className={`px-8 py-3.5 rounded-xl bg-black text-white font-bold text-sm md:text-base hover:bg-zinc-800 shadow-lg shadow-black/20 active:scale-95 transition-all flex items-center justify-center gap-2 ${currentStep === 0 ? 'w-full md:w-auto' : 'flex-1 md:flex-none'}`}
                >
                    {getButtonText()}
                    <svg className="w-4 h-4 text-tecno-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>
        </footer>
    );
};

export default FooterNavigation;
