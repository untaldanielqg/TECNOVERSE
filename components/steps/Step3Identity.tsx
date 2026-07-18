import React from 'react';
import { WizardData } from '../../types';
import { Store, Sparkles, Building2, CheckCircle2, Clock, XCircle } from 'lucide-react';

interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  errors?: { [key: string]: string }; // Changed from error?: string
}

const Step3Identity: React.FC<Props> = ({ data, update, errors }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 pb-2">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl md:text-3xl font-heading font-black text-white tracking-tight">
          ¿Cómo se llama tu proyecto?
        </h2>
        <p className="font-sans text-[#8A8F9C] text-sm">
          Este será el nombre principal que usaremos en tu sitio web.
        </p>
      </div>

      <div className="space-y-5 animate-in fade-in duration-500">
        {/* Name Input */}
        <div className="group">
          <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-1.5 group-focus-within:text-tecno-purple transition-colors">
            Nombre del Negocio <span className="text-tecno-purple ml-1">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-tecno-purple transition-colors">
              <Store size={18} />
            </span>
            <input
              type="text"
              value={data.businessName}
              onChange={(e) => update({ businessName: e.target.value })}
              placeholder="Ej: TecnoVerse Digital"
              className={`w-full pl-11 pr-4 py-3.5 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none text-lg font-bold focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.businessName ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'
                }`}
              autoFocus
            />
          </div>
          {errors?.businessName && (
            <p className="text-red-500 text-xs mt-2 font-bold ml-1 animate-in fade-in slide-in-from-top-1 text-center">
              ⚠️ {errors.businessName}
            </p>
          )}
        </div>

        {/* Slogan Input */}
        <div className="group">
          <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-1.5 group-focus-within:text-tecno-purple transition-colors">
            Slogan (Opcional)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-tecno-purple transition-colors">
              <Sparkles size={18} />
            </span>
            <input
              type="text"
              value={data.slogan}
              onChange={(e) => update({ slogan: e.target.value })}
              placeholder="Ej: Elevamos tu presencia digital"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none border-white/5 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 text-lg font-medium text-[#E5E7EB]"
            />
          </div>
        </div>

        {/* Legal Information Section */}
        <div className="pt-4 border-t border-white/5 space-y-5">
          {/* Legal Name Input */}
          <div className="group">
            <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-1.5 group-focus-within:text-tecno-purple transition-colors">
              Razón Social (Opcional)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-tecno-purple transition-colors">
                <Building2 size={18} />
              </span>
              <input
                type="text"
                value={data.legalName}
                onChange={(e) => update({ legalName: e.target.value })}
                placeholder="Ej: Comercial TecnoVerse SpA"
                className={`w-full pl-11 pr-4 py-3.5 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none text-lg font-medium text-[#E5E7EB] focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.legalName ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
              />
            </div>
          </div>

          {/* Registration Status */}
          <div className="group">
            <label className="block text-[10px] font-black text-[#6B7280] uppercase tracking-widest mb-3 flex items-center gap-1.5">
              ¿Ya se encuentra registrada como empresa o aún no? <span className="text-tecno-purple ml-1">*</span>
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { id: 'yes', label: 'Sí, registrada', icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' },
                { id: 'in_process', label: 'En trámite', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
                { id: 'no', label: 'Aún no', icon: XCircle, color: 'text-[#6B7280]', bg: 'bg-[#1D1B2E]' }
              ].map((status) => {
                const isSelected = data.isRegistered === status.id;
                const Icon = status.icon;

                return (
                  <button
                    key={status.id}
                    onClick={() => update({ isRegistered: status.id as any })}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 text-left ${isSelected
                      ? 'border-tecno-purple bg-[#13121F] shadow-lg scale-[1.02]'
                      : 'border-white/5 hover:border-white/10 hover:bg-[#1D1B2E]'
                      } ${errors?.isRegistered && !isSelected ? 'border-red-100' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isSelected ? 'bg-tecno-purple text-white' : `${status.bg} ${status.color}`}`}>
                      <Icon size={18} />
                    </div>
                    <span className={`font-bold text-sm ${isSelected ? 'text-white' : 'text-[#8A8F9C]'}`}>
                      {status.label}
                    </span>
                  </button>
                );
              })}
            </div>
            {errors?.isRegistered && (
              <p className="text-red-500 text-xs mt-2 font-bold ml-1 animate-in fade-in slide-in-from-top-1 text-center">
                ⚠️ {errors.isRegistered}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3Identity;
