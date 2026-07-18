import React from 'react';
import { WizardData } from '../../types';

interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  errors?: { [key: string]: string }; // Changed from error?: string
}

const Step4Domain: React.FC<Props> = ({ data, update, errors }) => {
  const suggestedSlug = data.businessName.toLowerCase().replace(/[^a-z0-9]/g, '');

  const extensions = [
    { ext: '.site', cost: 0, label: '1 año gratis', description: 'Ideal para sitios web generales, portafolios o proyectos personales. Versátil y moderno.' },
    { ext: '.store', cost: 0, label: '1 año gratis', description: 'Perfecto para tiendas en línea y comercio electrónico. Indica claramente que vendes algo.' },
    { ext: '.shop', cost: 0, label: '1 año gratis', description: 'Alternativa directa para e-commerce, muy intuitiva para compradores.' },
    { ext: '.cl', cost: 15000, label: '+ $15.000', description: 'Ideal para posicionamiento orgánico en Google. El dominio .cl genera mayor confianza y relevancia para búsquedas en Chile.', recommended: true },
    { ext: '.com', cost: 15000, label: '+ $15.000', description: 'Ideal para posicionamiento orgánico en Google y presencia global.' },
    { ext: '.pro', cost: 15000, label: '+ $15.000', description: 'Ideal para posicionamiento orgánico en Google y autoridad profesional.' },
  ];

  const currentExtension = extensions.find(e => e.ext === data.domain.extension);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center">
        <h2 className="text-2xl md:text-3xl font-black text-white">
          Tu Dominio Web
        </h2>
      </div>

      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col gap-4">
          {errors?.domainType && (
            <p className="text-red-500 text-xs font-bold ml-1 animate-in fade-in slide-in-from-top-1 text-center">
              ⚠️ {errors.domainType}
            </p>
          )}

          {/* Option 1: Suggested Domain */}
          <button
            onClick={() => update({ domain: { ...data.domain, type: 'suggested' } })}
            className={`p-6 rounded-2xl border-2 text-left transition-all ${data.domain.type === 'suggested' ? 'border-tecno-purple bg-tecno-purple/5 shadow-md' : 'border-white/5 hover:border-white/10 hover:bg-[#1D1B2E]'
              }`}
          >
            <div className="flex justify-between items-center mb-4">
              <span className="font-black text-lg">Dominio sugerido</span>
              <div className="w-6 h-6 rounded-full border-2 border-tecno-purple flex items-center justify-center">
                {data.domain.type === 'suggested' && <div className="w-3 h-3 bg-tecno-purple rounded-full"></div>}
              </div>
            </div>

            <div className={`text-xl font-mono mb-6 bg-[#13121F] p-4 rounded-xl border transition-all ${data.domain.type === 'suggested' ? (errors?.extension ? 'border-red-400 bg-red-50/30' : 'border-tecno-purple/30') : 'border-white/5'}`}>
              <span className="text-[#6B7280]">www.</span>
              <span className="text-white font-bold">{suggestedSlug || 'nombre'}</span>
              <span className={data.domain.extension ? 'text-tecno-purple font-black' : 'text-red-400 text-sm italic font-black animate-pulse ml-1'}>
                {data.domain.extension || '.extensión'}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {extensions.map((e) => {
                const isSelected = data.domain.extension === e.ext;
                const isRecommended = e.recommended;

                return (
                  <button
                    key={e.ext}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      update({ domain: { ...data.domain, type: 'suggested', extension: e.ext } });
                    }}
                    className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all relative ${isSelected
                      ? 'bg-black text-white border-black scale-105 shadow-sm'
                      : isRecommended
                        ? 'bg-[#13121F] border-white/10 text-[#E5E7EB] shadow-sm hover:border-white/20'
                        : 'bg-[#13121F] border-white/5 text-[#6B7280] hover:border-white/10 text-center'
                      }`}
                  >
                    {isRecommended && (
                      <div className="absolute -top-2 -right-1 bg-tecno-purple text-[7px] text-white px-1.5 py-0.5 rounded shadow-sm font-black tracking-tighter animate-pulse z-20 border border-white">
                        RECOMENDADA
                      </div>
                    )}
                    <span className={`block text-sm mb-0.5 ${isRecommended && !isSelected ? 'text-white' : ''}`}>{e.ext}</span>
                    <span className={`block text-[10px] ${isSelected ? 'opacity-80' : isRecommended ? 'text-tecno-purple font-black' : 'opacity-60 font-medium'}`}>{e.label}</span>
                  </button>
                );
              })}
            </div>

            {errors?.extension && data.domain.type === 'suggested' && (
              <div className="bg-red-50 text-red-500 p-3 rounded-xl flex items-center gap-2 mb-2 animate-in slide-in-from-top-2">
                <p className="text-[10px] font-black uppercase tracking-widest">
                  ⚠️ Debes seleccionar una extensión para continuar
                </p>
              </div>
            )}

            <div className="mt-4 bg-[#13121F]/50 p-4 rounded-xl border border-white/10/50 animate-in fade-in transition-all duration-300">
              <h4 className="text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-1">Recomendación TecnoVerse</h4>
              <p className="text-sm text-[#9CA3AF] leading-relaxed font-medium min-h-[4rem] flex items-center">
                {currentExtension?.description || "Elige la extensión que mejor se adapte a tu negocio para ver los beneficios."}
              </p>
            </div>
          </button>

          {/* Option 2: Already Have Domain */}
          <button
            onClick={() => update({ domain: { ...data.domain, type: 'already_have' } })}
            className={`p-6 rounded-2xl border-2 text-left transition-all ${data.domain.type === 'already_have' ? 'border-tecno-purple bg-tecno-purple/5 shadow-md' : 'border-white/5 hover:border-white/10 hover:bg-[#1D1B2E]'
              }`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-black text-lg">Ya tengo dominio</span>
              <div className="w-6 h-6 rounded-full border-2 border-tecno-purple flex items-center justify-center">
                {data.domain.type === 'already_have' && <div className="w-3 h-3 bg-tecno-purple rounded-full"></div>}
              </div>
            </div>
            <p className="text-xs text-[#8A8F9C] mb-4">Ingresa los datos para que podamos configurar tu web.</p>

            {data.domain.type === 'already_have' && (
              <div className="space-y-3 animate-in fade-in zoom-in-95 duration-200">
                <label className="block text-xs font-bold text-[#D1D5DB] mb-1 ml-1">
                  Dominio <span className="text-tecno-purple">*</span>
                </label>
                <input
                  type="text"
                  value={data.domain.customDomain || ''}
                  placeholder="www.midominio.com"
                  className={`w-full p-3 rounded-lg border-2 text-sm outline-none transition-all focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.customDomain ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                  onChange={(e) => update({ domain: { ...data.domain, customDomain: e.target.value } })}
                  onClick={(e) => e.stopPropagation()}
                />
                {errors?.customDomain && <p className="text-red-500 text-xs mt-2 font-bold ml-1 text-center">⚠️ {errors.customDomain}</p>}

                <input
                  type="text"
                  placeholder="Página de compra (ej: NIC.cl, GoDaddy)"
                  className="w-full p-3 rounded-lg border-2 border-white/5 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 text-sm outline-none transition-all"
                  value={data.domain.provider || ''}
                  onChange={(e) => update({ domain: { ...data.domain, provider: e.target.value } })}
                  onClick={(e) => e.stopPropagation()}
                />
                <input
                  type="password"
                  placeholder="Clave / Contraseña (Opcional)"
                  className="w-full p-3 rounded-lg border-2 border-white/5 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 text-sm outline-none transition-all"
                  value={data.domain.password || ''}
                  onChange={(e) => update({ domain: { ...data.domain, password: e.target.value } })}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step4Domain;
