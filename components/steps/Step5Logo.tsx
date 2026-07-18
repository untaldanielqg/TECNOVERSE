
import React from 'react';
import { WizardData } from '../../types';
import { Folder, Palette, Sparkles } from 'lucide-react';
import { LOGO_CUSTOM_PRICE } from '../../constants';

interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  error?: string;
}

const Step5Logo: React.FC<Props> = ({ data, update, onNext, onPrev, error }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center">
        <h2 className="text-2xl md:text-3xl font-black text-white">
          Identidad visual y logotipo
        </h2>
      </div>

      <div className="space-y-8 animate-in fade-in duration-500">
        <p className="text-[#8A8F9C] leading-relaxed text-sm">
          Selecciona una opción para continuar.
        </p>

        <div className="grid grid-cols-1 gap-4">
          <button
            onClick={() => update({ logo: { ...data.logo, type: 'have' } })}
            className={`group p-6 rounded-2xl border-2 text-left transition-all flex gap-4 items-center ${data.logo.type === 'have' ? 'border-tecno-purple bg-tecno-purple/5' : 'border-white/5 hover:bg-[#1D1B2E] hover:border-tecno-purple'
              }`}
          >
            <div className="mb-1 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Folder
                className={`w-8 h-8 transition-colors duration-300 ${data.logo.type === 'have' ? 'text-tecno-purple' : 'text-[#6B7280] group-hover:text-tecno-purple'}`}
                strokeWidth={1.5}
              />
            </div>
            <div>
              <span className="font-bold block">Ya tengo mi logo</span>
              <span className="text-xs text-[#8A8F9C]">Usaremos tu archivo actual.</span>
            </div>
          </button>

          {data.logo.type === 'have' && (
            <div className="animate-in fade-in slide-in-from-top-2 p-5 bg-[#1D1B2E] rounded-xl border border-white/5">
              <h3 className="font-bold text-[#E5E7EB] text-sm mb-3">¿En qué formato lo tienes?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => update({ logo: { ...data.logo, quality: 'high' } })}
                  className={`p-4 rounded-xl border text-left text-sm transition-all ${data.logo.quality === 'high' ? 'bg-black text-white border-black ring-2 ring-black ring-offset-2' : 'bg-[#13121F] border-white/10 text-[#9CA3AF] hover:border-white/20'
                    }`}
                >
                  <span className="font-bold block mb-1">Alta Calidad / Vector</span>
                  <span className="text-xs opacity-80 leading-snug block">Archivos .AI, .EPS, .SVG o PNG de alta resolución.</span>
                </button>
                <button
                  onClick={() => update({ logo: { ...data.logo, quality: 'low' } })}
                  className={`p-4 rounded-xl border text-left text-sm transition-all ${data.logo.quality === 'low' ? 'bg-black text-white border-black ring-2 ring-black ring-offset-2' : 'bg-[#13121F] border-white/10 text-[#9CA3AF] hover:border-white/20'
                    }`}
                >
                  <span className="font-bold block mb-1">Baja Calidad / Imagen</span>
                  <span className="text-xs opacity-80 leading-snug block">JPG pequeño, captura de pantalla, foto o archivo de Word/PPT.</span>
                </button>
              </div>
              {data.logo.quality === 'low' && (
                <div className="mt-3 text-xs text-amber-600 bg-amber-50 p-3 rounded-lg border border-amber-100 flex items-start gap-2">
                  <span className="text-lg">⚠️</span>
                  <p>Es posible que debamos redibujar tu logo para que se vea bien en la web. Esto podría tener un costo adicional si es muy complejo.</p>
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => update({ logo: { ...data.logo, type: 'none_free' } })}
            className={`group p-6 rounded-2xl border-2 text-left transition-all flex gap-4 items-center ${data.logo.type === 'none_free' ? 'border-tecno-purple bg-tecno-purple/5' : 'border-white/5 hover:bg-[#1D1B2E] hover:border-tecno-purple'
              }`}
          >
            <div className="mb-1 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Palette
                className={`w-8 h-8 transition-colors duration-300 ${data.logo.type === 'none_free' ? 'text-tecno-purple' : 'text-[#6B7280] group-hover:text-tecno-purple'}`}
                strokeWidth={1.5}
              />
            </div>
            <div className="flex-grow">
              <div className="flex flex-col items-start w-full">
                <span className="text-xs bg-tecno-purple/20 text-tecno-purple-dark px-3 py-1 rounded-full font-bold mb-1 whitespace-nowrap self-start">Sin costo extra</span>
                <span className="font-bold block text-base">Quiero un logo básico</span>
              </div>
              <p className="text-[11px] text-[#8A8F9C] mt-1 font-medium">Una propuesta simple para empezar.</p>
            </div>
          </button>

          <button
            onClick={() => update({ logo: { ...data.logo, type: 'custom_paid' } })}
            className={`group p-6 rounded-2xl border-2 text-left transition-all flex gap-4 items-center ${data.logo.type === 'custom_paid' ? 'border-tecno-purple bg-tecno-purple/5' : 'border-white/5 hover:bg-[#1D1B2E] hover:border-tecno-purple'
              }`}
          >
            <div className="mb-1 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Sparkles
                className={`w-8 h-8 transition-colors duration-300 ${data.logo.type === 'custom_paid' ? 'text-tecno-purple' : 'text-[#6B7280] group-hover:text-tecno-purple'}`}
                strokeWidth={1.5}
              />
            </div>
            <div className="flex-grow">
              <div className="flex flex-col items-start w-full">
                <span className="text-sm bg-black text-white px-3 py-1 rounded-full font-bold mb-1 whitespace-nowrap self-start">+ ${LOGO_CUSTOM_PRICE.toLocaleString('es-CL')}</span>
                <span className="font-bold block text-base">Quiero un diseño</span>
              </div>
              <p className="text-[11px] text-[#8A8F9C] mt-1 font-medium">Diseño a medida y exclusivo sin competencia.</p>
            </div>
          </button>
        </div>

        {!data.logo.type && error && (
          <p className="text-red-500 text-sm font-bold mt-2 animate-in fade-in slide-in-from-top-1 ml-1 text-center">
            ⚠️ {error}
          </p>
        )}

        {data.logo.type === 'custom_paid' && (
          <div className="animate-in fade-in slide-in-from-top-2">
            <label className="block text-sm font-bold text-[#D1D5DB] mb-2">
              Cuéntanos sobre tu logo ideal <span className="text-tecno-purple ml-1">*</span>
            </label>
            <textarea
              value={data.logo.description || ''}
              onChange={(e) => update({ logo: { ...data.logo, description: e.target.value } })}
              placeholder="¿Qué colores te gustan? ¿Alguna idea o símbolo en particular?"
              className={`w-full p-4 rounded-xl border-2 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 bg-[#1D1B2E]/50 min-h-[100px] transition-colors outline-none ${error ? 'border-red-300 ring-4 ring-red-50' : 'border-white/10'
                }`}
            />
            {error && (
              <p className="text-red-500 text-sm font-bold mt-2 animate-in fade-in slide-in-from-top-1 ml-1 text-center">
                ⚠️ {error}
              </p>
            )}
          </div>
        )}
      </div>


    </div>
  );
};

export default Step5Logo;
