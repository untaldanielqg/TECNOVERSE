import React, { useState } from 'react';
import { Rocket, Zap, ShieldCheck, Lock, MessageSquare, PhoneCall, Headset, FolderCheck, ChevronDown } from 'lucide-react';

interface Props {
  onNext: () => void;
  onPrev: () => void;
}

const Step2Process: React.FC<Props> = ({ onNext, onPrev }) => {
  const [openStep, setOpenStep] = useState<number | null>(null);

  const toggleStep = (step: number) => {
    setOpenStep(openStep === step ? null : step);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">

      {/* "My Work Method" Section */}
      <div className="bg-[#13121F] rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-white/5 relative overflow-hidden">
        <h3 className="text-center text-xl font-black uppercase tracking-[0.2em] mb-8">Mi Método de Trabajo</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Step 1: Contacto Inicial */}
          <div
            onClick={() => toggleStep(1)}
            className={`bg-[#1D1B2E] rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-all duration-300 ${openStep === 1 ? 'ring-2 ring-tecno-purple bg-[#13121F] shadow-md' : 'hover:bg-[#27253D]'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`shrink-0 border text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-colors ${openStep === 1 ? 'bg-tecno-purple text-white border-tecno-purple' : 'bg-[#13121F] border-white/10'}`}>
                  <MessageSquare size={18} strokeWidth={2} />
                </div>
                <h4 className="text-sm font-black uppercase tracking-wide">1. Contacto Inicial</h4>
              </div>
              <ChevronDown size={20} className={`text-[#6B7280] transition-transform duration-300 ${openStep === 1 ? 'rotate-180 text-tecno-purple' : ''}`} />
            </div>
            {openStep === 1 && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <p className="text-[#9CA3AF] text-xs leading-relaxed ml-1 pt-2 border-t border-white/5 mt-2">
                  Nos contactas y realizamos una primera conversación para conocer tu negocio, entender tus objetivos y resolver cualquier duda antes de comenzar.
                </p>
              </div>
            )}
          </div>

          {/* Step 2: Taller de Estrategia */}
          <div
            onClick={() => toggleStep(2)}
            className={`bg-[#1D1B2E] rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-all duration-300 ${openStep === 2 ? 'ring-2 ring-tecno-purple bg-[#13121F] shadow-md' : 'hover:bg-[#27253D]'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`shrink-0 border text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-colors ${openStep === 2 ? 'bg-tecno-purple text-white border-tecno-purple' : 'bg-[#13121F] border-white/10'}`}>
                  <Rocket size={18} strokeWidth={2} />
                </div>
                <h4 className="text-sm font-black uppercase tracking-wide">2. Taller de Estrategia</h4>
              </div>
              <ChevronDown size={20} className={`text-[#6B7280] transition-transform duration-300 ${openStep === 2 ? 'rotate-180 text-tecno-purple' : ''}`} />
            </div>
            {openStep === 2 && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300 space-y-3">
                <p className="text-[#9CA3AF] text-xs leading-relaxed ml-1 pt-2 border-t border-white/5 mt-2">
                  Completas un taller guiado para recopilar los datos técnicos y estratégicos necesarios para el desarrollo de tu proyecto web.
                </p>
                <p className="text-xs text-[#8A8F9C] italic bg-[#1D1B2E] p-2 rounded-lg border border-white/5">
                  **Si eliges extras** como Logo o Redes Sociales, estos se gestionan desde aquí.
                </p>
              </div>
            )}
          </div>

          {/* Step 3: Llamada de Enfoque */}
          <div
            onClick={() => toggleStep(3)}
            className={`bg-[#1D1B2E] rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-all duration-300 ${openStep === 3 ? 'ring-2 ring-tecno-purple bg-[#13121F] shadow-md' : 'hover:bg-[#27253D]'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`shrink-0 border text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-colors ${openStep === 3 ? 'bg-tecno-purple text-white border-tecno-purple' : 'bg-[#13121F] border-white/10'}`}>
                  <PhoneCall size={18} strokeWidth={2} />
                </div>
                <h4 className="text-sm font-black uppercase tracking-wide">3. Llamada de Enfoque</h4>
              </div>
              <ChevronDown size={20} className={`text-[#6B7280] transition-transform duration-300 ${openStep === 3 ? 'rotate-180 text-tecno-purple' : ''}`} />
            </div>
            {openStep === 3 && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <p className="text-[#9CA3AF] text-xs leading-relaxed ml-1 pt-2 border-t border-white/5 mt-2">
                  Te contactamos para profundizar en tu empresa, definir el enfoque del sitio y alinear expectativas antes del desarrollo.
                </p>
              </div>
            )}
          </div>

          {/* Step 4: Desarrollo Relámpago */}
          <div
            onClick={() => toggleStep(4)}
            className={`bg-[#1D1B2E] rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-all duration-300 ${openStep === 4 ? 'ring-2 ring-tecno-purple bg-[#13121F] shadow-md' : 'hover:bg-[#27253D]'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`shrink-0 border text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-colors ${openStep === 4 ? 'bg-tecno-purple text-white border-tecno-purple' : 'bg-[#13121F] border-white/10'}`}>
                  <Zap size={18} strokeWidth={2} />
                </div>
                <h4 className="text-sm font-black uppercase tracking-wide">4. Desarrollo Relámpago</h4>
              </div>
              <ChevronDown size={20} className={`text-[#6B7280] transition-transform duration-300 ${openStep === 4 ? 'rotate-180 text-tecno-purple' : ''}`} />
            </div>
            {openStep === 4 && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <p className="text-[#9CA3AF] text-xs leading-relaxed ml-1 pt-2 border-t border-white/5 mt-2">
                  Construyo tu landing page en un plazo máximo de 72 horas, utilizando tecnología cloud de alto rendimiento y buenas prácticas.
                </p>
              </div>
            )}
          </div>

          {/* Step 5: Revisión y Pago Final */}
          <div
            onClick={() => toggleStep(5)}
            className={`bg-[#1D1B2E] rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-all duration-300 md:col-span-2 ${openStep === 5 ? 'ring-2 ring-green-500 bg-[#13121F] shadow-md' : 'hover:bg-green-50'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`shrink-0 border w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-colors ${openStep === 5 ? 'bg-green-500 text-white border-green-500' : 'bg-[#13121F] border-green-100 text-green-600'}`}>
                  <ShieldCheck size={18} strokeWidth={2} />
                </div>
                <h4 className="text-sm font-black uppercase tracking-wide text-green-700">5. Revisión y Pago Final</h4>
              </div>
              <ChevronDown size={20} className={`text-green-300 transition-transform duration-300 ${openStep === 5 ? 'rotate-180 text-green-600' : ''}`} />
            </div>
            {openStep === 5 && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <p className="text-[#9CA3AF] text-xs leading-relaxed ml-1 pt-2 border-t border-green-100 mt-2">
                  Revisas tu sitio web ya publicado. Una vez aprobado por ti, realizas el pago del <span className="font-bold">Plan Web ($50.000)</span>.
                </p>
              </div>
            )}
          </div>

          {/* Step 6: Entrega */}
          <div
            onClick={() => toggleStep(6)}
            className={`bg-[#1D1B2E] rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-all duration-300 ${openStep === 6 ? 'ring-2 ring-tecno-purple bg-[#13121F] shadow-md' : 'hover:bg-[#27253D]'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`shrink-0 border text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-colors ${openStep === 6 ? 'bg-tecno-purple text-white border-tecno-purple' : 'bg-[#13121F] border-white/10'}`}>
                  <FolderCheck size={18} strokeWidth={2} />
                </div>
                <h4 className="text-sm font-black uppercase tracking-wide">6. Entrega de Información</h4>
              </div>
              <ChevronDown size={20} className={`text-[#6B7280] transition-transform duration-300 ${openStep === 6 ? 'rotate-180 text-tecno-purple' : ''}`} />
            </div>
            {openStep === 6 && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300 space-y-3">
                <p className="text-[#9CA3AF] text-xs leading-relaxed ml-1 pt-2 border-t border-white/5 mt-2">
                  Te entregamos toda la documentación: sitio web, accesos, correos, dominio, archivos gráficos (logo) y material creado.
                </p>
                <p className="text-xs text-[#8A8F9C] italic bg-[#1D1B2E] p-2 rounded-lg border border-white/5">
                  Todo queda en tu poder, ordenado y documentado.
                </p>
              </div>
            )}
          </div>

          {/* Step 7: Soporte Post-Venta */}
          <div
            onClick={() => toggleStep(7)}
            className={`bg-[#1D1B2E] rounded-2xl p-5 flex flex-col gap-3 cursor-pointer transition-all duration-300 ${openStep === 7 ? 'ring-2 ring-tecno-purple bg-[#13121F] shadow-md' : 'hover:bg-[#27253D]'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`shrink-0 border text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-sm transition-colors ${openStep === 7 ? 'bg-tecno-purple text-white border-tecno-purple' : 'bg-[#13121F] border-white/10'}`}>
                  <Headset size={18} strokeWidth={2} />
                </div>
                <h4 className="text-sm font-black uppercase tracking-wide">7. Soporte Post-Venta</h4>
              </div>
              <ChevronDown size={20} className={`text-[#6B7280] transition-transform duration-300 ${openStep === 7 ? 'rotate-180 text-tecno-purple' : ''}`} />
            </div>
            {openStep === 7 && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <p className="text-[#9CA3AF] text-xs leading-relaxed ml-1 pt-2 border-t border-white/5 mt-2">
                  Tras la entrega, cuentas con soporte técnico para consultas, ajustes básicos y acompañamiento posterior.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col items-center">
          <p className="text-xs text-[#6B7280] text-center max-w-lg mb-2">
            Haz clic en cada paso para ver el detalle.
          </p>
          <p className="text-xs text-green-600 font-bold flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full">
            <Lock size={12} /> Cero riesgo para ti
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}


    </div>
  );
};

export default Step2Process;
