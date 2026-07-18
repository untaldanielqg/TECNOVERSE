
import React, { useState } from 'react';
import { Check } from 'lucide-react';


interface Props {
  onNext: () => void;
  onPrev: () => void;
}

const Step1Offer: React.FC<Props> = ({ onNext, onPrev }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">

      {/* Header Section (Black Background) */}
      <div className="bg-black rounded-[2.5rem] text-white relative shadow-2xl isolate">

        {/* Abstract Background Decoration (Clipped) */}
        <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-tecno-purple/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        </div>

        <div className="relative z-10 p-6 md:p-12 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 md:gap-8">
          <div className="space-y-6 max-w-2xl z-10">
            <span className="inline-block px-3 py-1.5 md:px-4 rounded-full border border-tecno-purple text-tecno-purple text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] bg-tecno-purple/10">
              Planes Web Profesionales
            </span>
            <div>
              <h1 className="text-3xl md:text-5xl font-heading font-black leading-tight tracking-tight">
                <span className="block">Configura tu</span>
                <span className="text-tecno-purple block">Proyecto Web.</span>
                <span className="block text-2xl md:text-3xl text-gray-300 mt-2">Paso a paso.</span>
              </h1>
            </div>
            <div className="space-y-4 max-w-lg mt-4">
              <p className="text-[#6B7280] text-sm md:text-base leading-relaxed">
                Este wizard es una herramienta interactiva diseñada para recopilar toda la información necesaria sobre tu negocio.
                Nos permitirá entender tus objetivos, definir tu estilo y estructurar tu contenido para entregarte una web perfecta.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base font-sans font-bold">
                  <Check className="w-5 h-5 text-tecno-purple shrink-0 mt-0.5" />
                  <span>Definición de Identidad y Marca</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base font-sans font-bold">
                  <Check className="w-5 h-5 text-tecno-purple shrink-0 mt-0.5" />
                  <span>Estructura de Contenidos y Secciones</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300 text-sm md:text-base font-sans font-bold">
                  <Check className="w-5 h-5 text-tecno-purple shrink-0 mt-0.5" />
                  <span>Preferencias de Diseño y Estilo</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Investment Card */}
          <div className="shrink-0 bg-zinc-900 border-2 border-tecno-purple rounded-3xl p-6 md:p-8 w-full max-w-[280px] md:max-w-xs shadow-[0_0_40px_-10px_rgba(255,215,0,0.3)] relative z-20 hover:scale-105 transition-transform duration-300 flex flex-col items-center self-center lg:self-auto lg:-mr-16 lg:translate-x-1/4 mt-4 lg:mt-0">
            {/* Optional Glow Effect for extra highlight */}
            <div className="absolute inset-0 bg-tecno-purple/5 rounded-3xl blur-xl -z-10"></div>
            <div className="flex flex-col gap-1 items-center text-center">
              <span className="text-[#8A8F9C] text-[9px] md:text-[10px] uppercase tracking-widest font-bold">Inversión Desde</span>
              <span className="text-4xl md:text-5xl font-heading font-black text-tecno-purple tracking-tighter">$50.000</span>
              <p className="text-[#6B7280] text-[10px] leading-tight mt-2 max-w-[200px]">
                Elige entre uno de nuestros 7 planes profesionales y personalízalo con extras en tiempo real.
              </p>
            </div>
            <div className="mt-4 md:mt-5 inline-flex items-center gap-2 bg-tecno-purple text-white px-4 py-2 rounded-full shadow-lg shadow-tecno-purple/20">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-600 rounded-full animate-[pulse_0.8s_ease-in-out_infinite]"></span>
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.15em]">Cotizador Dinámico</span>
            </div>
          </div>
        </div>
      </div>



    </div>
  );
};



export default Step1Offer;
