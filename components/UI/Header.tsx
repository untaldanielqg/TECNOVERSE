
import React, { useState, useRef, useEffect } from 'react';
import { X, ChevronDown, Home, Trash2 } from 'lucide-react';
import { WizardData } from '../../types';
import { DOMAIN_PRICES, EMAIL_PRICES, LOGO_CUSTOM_PRICE, SOCIAL_CREATION_PRICE, GOOGLE_MAPS_PRICE } from '../../constants';

interface HeaderProps {
  currentStep: number;
  totalSteps: number;
  formData: WizardData;
  totalPrice: number;
  onGoHome: () => void;
  onReset: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentStep, totalSteps, formData, totalPrice, onGoHome, onReset }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSocialDetails, setShowSocialDetails] = useState(false);
  const cartRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const progress = ((currentStep + 1) / totalSteps) * 100;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        isCartOpen &&
        cartRef.current &&
        !cartRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsCartOpen(false);
      }

      if (
        isMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCartOpen, isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 flex flex-col transition-all duration-300 shadow-xl">

      {/* Upper Section: Darker (Black) */}
      <div className="bg-black/95 backdrop-blur-xl border-b border-white/5 px-4 py-4 relative z-20">
        <div className="container mx-auto flex flex-col gap-4 relative">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button onClick={onGoHome} className="flex items-center gap-2 hover:opacity-80 transition-all shrink-0">
              <img src="/tecnoverse-logo-nav.png" alt="TecnoVerse" className="h-5 md:h-10 w-auto object-contain" />
            </button>

            <div className="flex items-center gap-1.5 md:gap-6">
              {/* MENU DROPDOWN */}
              <div className="relative">
                <button
                  ref={menuButtonRef}
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className={`flex items-center gap-1.5 md:gap-2 text-xs md:text-sm font-bold px-2.5 py-1.5 md:px-4 md:py-2.5 rounded-full transition-all duration-200 border-2 active:scale-95 ${isMenuOpen
                    ? 'bg-[#13121F] text-white border-white'
                    : 'text-[#6B7280] hover:text-white border-white/10 hover:border-white/30 hover:bg-[#13121F]/5'
                    }`}
                >
                  Menú <ChevronDown size={14} className={`transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`} strokeWidth={3} />
                </button>

                {isMenuOpen && (
                  <div ref={menuRef} className="absolute left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-0 top-full mt-3 w-48 md:w-64 bg-zinc-900 rounded-2xl shadow-2xl border border-white/10 py-2 z-50 animate-in fade-in zoom-in-95 overflow-hidden ring-1 ring-white/5">
                    <button
                      onClick={() => { onGoHome(); setIsMenuOpen(false); }}
                      className="w-full text-left px-4 py-3 md:px-5 md:py-4 hover:bg-[#13121F]/5 text-gray-300 hover:text-white flex items-center gap-3 border-b border-white/5 transition-all group active:bg-[#13121F]/10"
                    >
                      <Home size={18} className="text-[#8A8F9C] group-hover:text-tecno-purple transition-colors" />
                      <span className="font-bold text-sm">Volver al Inicio</span>
                    </button>
                    <button
                      onClick={() => { onReset(); setIsMenuOpen(false); }}
                      className="w-full text-left px-4 py-3 md:px-5 md:py-4 hover:bg-red-500/10 text-gray-300 hover:text-red-400 flex items-center gap-3 transition-all group active:bg-red-500/20"
                    >
                      <Trash2 size={18} className="text-[#8A8F9C] group-hover:text-red-500 transition-colors" />
                      <span className="font-bold text-sm">Comenzar de cero</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Vertical Divider */}
              <div className="h-8 w-px bg-[#13121F]/10 hidden md:block"></div>

              {/* Investment Summary */}
              <div className="relative">
                <button
                  ref={buttonRef}
                  onClick={() => setIsCartOpen(!isCartOpen)}
                  className={`flex items-center gap-1.5 md:gap-3 px-2.5 py-1 md:py-2.5 rounded-full border-2 transition-all duration-300 group active:scale-95 ${isCartOpen
                    ? 'bg-[#13121F] border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                    : 'bg-transparent border-white/10 hover:border-white/30 hover:bg-[#13121F]/5'
                    }`}
                >
                  <div className="flex flex-col items-end leading-none gap-0.5">
                    <span className={`text-[9px] font-black uppercase tracking-[0.1em] transition-colors ${isCartOpen ? 'text-[#6B7280]' : 'text-[#8A8F9C] group-hover:text-tecno-purple'
                      }`}>
                      Tu Inversión
                    </span>
                    <span className={`text-sm md:text-base font-heading font-black transition-colors tracking-tight ${isCartOpen ? 'text-white' : 'text-white'
                      }`}>
                      ${totalPrice.toLocaleString('es-CL')}
                    </span>
                  </div>
                  <ChevronDown size={14} className={`transition-all duration-300 ${isCartOpen ? 'rotate-180 text-white' : 'text-[#8A8F9C] group-hover:text-white'
                    }`} strokeWidth={3} />
                </button>
              </div>
            </div>
          </div>

          {/* Cart Dropdown */}
          {isCartOpen && (
            <div ref={cartRef} className="absolute right-0 top-full mt-4 w-80 md:w-96 bg-[#13121F] rounded-3xl shadow-2xl border border-white/10 p-6 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 ring-4 ring-black/5">
              <div className="flex justify-between items-center mb-5 pb-4 border-b border-white/5">
                <h3 className="font-heading font-bold text-xl text-white flex items-center gap-3">
                  <span className="w-1.5 h-6 bg-tecno-purple rounded-full"></span>
                  Resumen Detallado
                </h3>
                <button onClick={() => setIsCartOpen(false)} className="text-[#6B7280] hover:text-white transition-colors bg-[#1D1B2E] hover:bg-[#27253D] p-2 rounded-full">
                  <X size={20} strokeWidth={2.5} />
                </button>
              </div>

              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                <div className="flex justify-between items-center text-sm p-3 bg-[#1D1B2E] rounded-xl border border-white/5">
                  <span className="text-[#9CA3AF] font-bold">
                    {formData.projectType === 'landing' ? 'Plan Landing Page' :
                      formData.projectType === 'one_page' ? 'Plan One Page' :
                      formData.projectType === 'full_web' ? 'Plan Web Completa' :
                      formData.projectType === 'full_web_catalog_fixed' ? 'Web + Catálogo Fijo' :
                      formData.projectType === 'landing_admin' ? 'Landing Administrable' :
                      formData.projectType === 'one_page_admin' ? 'One Page Administrable' :
                      formData.projectType === 'full_web_blog_admin' ? 'Web + Blog Administrable' :
                      formData.projectType === 'full_web_catalog_admin' ? 'Web + Catálogo Admin' :
                      formData.projectType === 'full_web_catalog_blog_admin' ? 'Web Full Administrable' :
                      formData.projectType === 'ecommerce_full_auto' ? 'E-commerce Full Auto' : 'Selecciona un plan'}
                  </span>
                  <span className="font-black text-white text-base">${(formData.projectValue || 0).toLocaleString('es-CL')}</span>
                </div>

                {formData.domain.type === 'suggested' && formData.domain.extension && DOMAIN_PRICES[formData.domain.extension] > 0 && (
                  <div className="flex justify-between text-sm px-2">
                    <span className="text-[#8A8F9C] font-medium">Extra: Dominio {formData.domain.extension}</span>
                    <span className="font-bold text-tecno-purple">+ ${DOMAIN_PRICES[formData.domain.extension].toLocaleString('es-CL')}</span>
                  </div>
                )}

                {formData.email.wantEmail && formData.email.provider && (
                  <div className="flex justify-between text-sm px-2">
                    <span className="text-[#8A8F9C] font-medium">Extra: Correo ({formData.email.provider === 'zoho' ? 'Zoho' : 'Gmail'})</span>
                    <span className="font-bold text-tecno-purple">+ ${(EMAIL_PRICES[formData.email.provider]?.setup || 0).toLocaleString('es-CL')}</span>
                  </div>
                )}

                {formData.logo.type === 'custom_paid' && (
                  <div className="flex justify-between text-sm px-2">
                    <span className="text-[#8A8F9C] font-medium">Extra: Logo Personalizado</span>
                    <span className="font-bold text-tecno-purple">+ ${LOGO_CUSTOM_PRICE.toLocaleString('es-CL')}</span>
                  </div>
                )}

                {formData.social.toCreate.length > 0 && (
                  <div className="flex flex-col gap-1 px-2 transition-all">
                    <div
                      className="flex justify-between text-sm cursor-pointer group select-none"
                      onClick={() => setShowSocialDetails(!showSocialDetails)}
                    >
                      <div className="flex items-center gap-1 text-[#8A8F9C] font-medium group-hover:text-white transition-colors">
                        <span>Creación RRSS ({formData.social.toCreate.length})</span>
                        <ChevronDown size={14} className={`transition-transform duration-300 ${showSocialDetails ? 'rotate-180' : ''}`} />
                      </div>
                      <span className="font-bold text-tecno-purple">+ ${(formData.social.toCreate.length * SOCIAL_CREATION_PRICE).toLocaleString('es-CL')}</span>
                    </div>

                    {showSocialDetails && (
                      <p className="text-[10px] text-[#6B7280] pl-2 leading-tight animate-in slide-in-from-top-1 fade-in duration-200">
                        {formData.social.toCreate.join(', ')}
                      </p>
                    )}
                  </div>
                )}

                {formData.social.googleMaps && (
                  <div className="flex justify-between text-sm px-2">
                    <span className="text-[#8A8F9C] font-medium">Google Maps / Business</span>
                    <span className="font-bold text-tecno-purple">+ ${GOOGLE_MAPS_PRICE.toLocaleString('es-CL')}</span>
                  </div>
                )}
              </div>

              <div className="pt-5 mt-5 border-t-2 border-dashed border-white/5">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-lg text-[#6B7280]">Total a invertir</span>
                  <span className="text-3xl font-heading font-black text-white tracking-tight">${totalPrice.toLocaleString('es-CL')}</span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-full mt-5 bg-black text-white rounded-xl py-3.5 text-sm font-bold hover:bg-gray-900 transition-colors shadow-lg shadow-black/20"
                >
                  Continuar Diseño
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lower Section: Progress Bar */}
      <div className="bg-zinc-900/95 backdrop-blur-xl border-b border-white/5 py-1 px-4 relative z-10">
        <div className="container mx-auto">
          {/* Desktop Progress */}
          <div className="hidden md:flex justify-between items-center w-full py-1 max-w-4xl mx-auto gap-4">

            <div className="flex flex-col items-end min-w-[100px]">
              <span className="text-[10px] font-black text-tecno-purple uppercase tracking-[0.15em] whitespace-nowrap">
                {progress < 25 ? '¡Comenzando!' :
                  progress < 50 ? '¡Buen Avance!' :
                    progress < 75 ? '¡Falta Poco!' :
                      progress < 90 ? '¡Casi Listo!' :
                        '¡Finalizando!'}
              </span>
            </div>

            <div className="flex-grow flex flex-col gap-1 w-full">
              <div className="w-full h-2.5 bg-[#13121F]/10 rounded-full overflow-hidden relative">
                {/* Background shine effect */}
                <div className="absolute inset-0 bg-[#13121F]/5 w-full h-full"></div>
                <div
                  className="h-full bg-gradient-to-r from-yellow-600 via-tecno-purple to-yellow-200 transition-all duration-700 ease-out shadow-[0_0_15px_rgba(255,215,0,0.6)] relative"
                  style={{ width: `${progress}%` }}
                >
                  {/* Shimmer effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full -skew-x-12 animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
                </div>
              </div>
              <div className="flex justify-between w-full px-1">
                <span className="text-[9px] font-bold text-[#8A8F9C] uppercase tracking-widest">
                  Tiempo Restante: ~{Math.max(1, Math.ceil((totalSteps - currentStep) * 0.8))} min
                </span>
                <span className="text-[9px] font-bold text-[#6B7280] uppercase tracking-[0.15em]">
                  {currentStep + 1} / {totalSteps}
                </span>
              </div>
            </div>

          </div>

          {/* Mobile Progress Bar */}
          <div className="md:hidden w-full mt-1">
            <div className="flex justify-between items-end mb-1 px-1">
              <span className="text-[9px] font-black text-tecno-purple uppercase tracking-[0.2em] font-heading">
                {progress < 25 ? '¡COMENZANDO!' : progress < 90 ? '¡BUEN AVANCE!' : '¡FINALIZANDO!'}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-bold text-[#8A8F9C] uppercase tracking-widest whitespace-nowrap">
                  ~{Math.max(1, Math.ceil((totalSteps - currentStep) * 0.8))} min
                </span>
                <span className="text-[9px] font-black text-[#6B7280] border-l border-white/10 pl-2">
                  {currentStep + 1}/{totalSteps}
                </span>
              </div>
            </div>
            <div className="w-full h-2.5 bg-[#13121F]/10 rounded-full overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-yellow-600 via-tecno-purple to-yellow-200 transition-all duration-700 ease-out shadow-[0_0_15px_rgba(255,215,0,0.5)] relative"
                style={{ width: `${progress}%` }}
              >
                {/* Shimmer effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full -skew-x-12 animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
