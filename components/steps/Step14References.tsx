import React from 'react';
import { WizardData } from '../../types';



interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  error?: string;
}

const Step14References: React.FC<Props> = ({ data, update, onNext, onPrev, error }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl md:text-3xl font-black text-white">
            Referencias e Inspiración
          </h2>
        </div>
      </div>

      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="p-6 bg-[#1D1B2E] rounded-2xl border border-white/5">
          <label className="flex items-center gap-4 cursor-pointer">
            <input
              type="checkbox"
              className="w-6 h-6 accent-tecno-purple"
              checked={data.freedomToDesigner}
              onChange={(e) => update({ freedomToDesigner: e.target.checked })}
            />
            <div>
              <span className="font-bold text-lg block">Libertad total al diseñador</span>
              <p className="text-xs text-[#8A8F9C] leading-tight">Confío en el criterio profesional de TecnoVerse para sorprenderme.</p>
            </div>
          </label>
        </div>

        {!data.freedomToDesigner && (
          <div className="animate-in fade-in slide-in-from-top-2">
            <p className="text-sm text-[#8A8F9C] mb-4">
              Compártenos enlaces de sitios web de tu competencia o referentes que te gusten para entender qué buscas superar.
            </p>
            <label className="block text-sm font-bold text-[#D1D5DB] mb-2">
              Links de competencia o referencias visuales <span className="text-tecno-purple">*</span>
            </label>
            <textarea
              value={data.references}
              onChange={(e) => update({ references: e.target.value })}
              placeholder="Ej: competencia1.cl, referente-internacional.com... (Cuéntanos qué te gusta de cada uno)"
              className={`w-full p-4 rounded-xl border-2 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 bg-[#1D1B2E]/50 min-h-[150px] outline-none transition-all ${error ? 'border-red-300 ring-4 ring-red-50' : 'border-white/10'}`}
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

export default Step14References;
