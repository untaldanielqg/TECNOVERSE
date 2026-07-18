import React, { useState, useEffect } from 'react';
import { WizardData } from '../../types';
import { Palette, Image, Sparkles } from 'lucide-react';

interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  error?: string;
}

const Step6Colors: React.FC<Props> = ({ data, update, onNext, onPrev, error }) => {
  // Determine initial color count based on existing data or default to 3
  const [colorCount, setColorCount] = useState<3 | 5>(
    (data.colors.palette?.length === 5) ? 5 : 3
  );

  // Initialize palette if they don't exist when 'have' is selected
  useEffect(() => {
    if (data.colors.type === 'have' && (!data.colors.palette || data.colors.palette.length === 0)) {
      update({ colors: { ...data.colors, palette: Array(colorCount).fill('') } });
    }
  }, [data.colors.type]);

  const handleColorCountChange = (count: 3 | 5) => {
    setColorCount(count);
    const currentColors = data.colors.palette || [];
    let newColors = [...currentColors];

    // Ensure we don't carry over undefineds if initializing
    if (newColors.length === 0) newColors = Array(Math.max(currentColors.length, 3)).fill('');

    if (count > newColors.length) {
      newColors = [...newColors, ...Array(count - newColors.length).fill('')];
    } else {
      newColors = newColors.slice(0, count);
    }
    update({ colors: { ...data.colors, palette: newColors } });
  };

  const handleColorChange = (index: number, value: string) => {
    // Safety check for array existence
    const currentPalette = data.colors.palette || Array(colorCount).fill('');
    // Ensure it has enough length just in case
    const newColors = [...currentPalette];
    while (newColors.length <= index) newColors.push('');

    newColors[index] = value;
    update({ colors: { ...data.colors, palette: newColors } });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center">
        <h2 className="text-2xl md:text-3xl font-black text-white">
          Estética y Colores
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 animate-in fade-in duration-500">
        {/* Option 1: Ya tengo colores */}
        <button
          onClick={() => update({ colors: { ...data.colors, type: 'have' } })}
          className={`group p-6 rounded-2xl border-2 text-left transition-all flex gap-4 items-center ${data.colors.type === 'have' ? 'border-tecno-purple bg-tecno-purple/5' : 'border-white/5 hover:bg-[#1D1B2E] hover:border-tecno-purple'
            }`}
        >
          <div className="mb-1 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <Palette
              className={`w-8 h-8 transition-colors duration-300 ${data.colors.type === 'have' ? 'text-tecno-purple' : 'text-[#6B7280] group-hover:text-tecno-purple'}`}
              strokeWidth={1.5}
            />
          </div>
          <span className="font-bold">Ya tengo colores definidos</span>
        </button>

        {data.colors.type === 'have' && (
          <div className="animate-in fade-in slide-in-from-top-2 p-5 bg-[#1D1B2E] rounded-xl border border-white/5 ml-2">

            <div className="flex flex-wrap gap-3 mb-4">
              <button
                onClick={() => handleColorCountChange(3)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${colorCount === 3 ? 'bg-black text-white shadow-lg' : 'bg-[#13121F] text-[#8A8F9C] border border-white/10 hover:border-white/20'}`}
              >
                3 Colores (Regla 60-30-10)
              </button>
              <button
                onClick={() => handleColorCountChange(5)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${colorCount === 5 ? 'bg-black text-white shadow-lg' : 'bg-[#13121F] text-[#8A8F9C] border border-white/10 hover:border-white/20'}`}
              >
                5 Colores (Paleta Completa)
              </button>
            </div>

            <div className="space-y-3">
              {/* Ensure we map over a valid array of the correct length */}
              {Array.from({ length: colorCount }).map((_, i) => (
                <div key={i} className="flex items-center gap-2 animate-in fade-in">
                  <span className="text-xs text-[#6B7280] font-bold w-4 flex items-center">
                    {i + 1}.<span className="text-tecno-purple ml-0.5">*</span>
                  </span>
                  <input
                    type="text"
                    value={data.colors.palette?.[i] || ''}
                    onChange={(e) => handleColorChange(i, e.target.value)}
                    placeholder={`Color ${i + 1} (Ej: Azul Marino o #000080)`}
                    className={`flex-grow p-3 rounded-xl border-2 bg-[#13121F] outline-none transition-all text-sm focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${error && !data.colors.palette?.[i] ? 'border-red-300 ring-4 ring-red-50' : 'border-white/10'}`}
                  />
                </div>
              ))}
            </div>
            {error && (
              <p className="mt-3 text-red-500 text-xs font-bold animate-in fade-in slide-in-from-top-1 ml-1 text-center">
                ⚠️ {error}
              </p>
            )}
          </div>
        )}

        {/* Option 2: Usar colores del logo */}
        <button
          onClick={() => update({ colors: { ...data.colors, type: 'from_logo' } })}
          className={`group p-6 rounded-2xl border-2 text-left transition-all flex gap-4 items-center ${data.colors.type === 'from_logo' ? 'border-tecno-purple bg-tecno-purple/5' : 'border-white/5 hover:bg-[#1D1B2E] hover:border-tecno-purple'
            }`}
        >
          <div className="mb-1 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <Image
              className={`w-8 h-8 transition-colors duration-300 ${data.colors.type === 'from_logo' ? 'text-tecno-purple' : 'text-[#6B7280] group-hover:text-tecno-purple'}`}
              strokeWidth={1.5}
            />
          </div>
          <span className="font-bold">Usar colores del logo</span>
        </button>

        {/* Option 3: Propuesta TecnoVerse */}
        <button
          onClick={() => update({ colors: { ...data.colors, type: 'designer_proposal' } })}
          className={`group p-6 rounded-2xl border-2 text-left transition-all flex gap-4 items-center ${data.colors.type === 'designer_proposal' ? 'border-tecno-purple bg-tecno-purple/5' : 'border-white/5 hover:bg-[#1D1B2E] hover:border-tecno-purple'
            }`}
        >
          <div className="mb-1 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <Sparkles
              className={`w-8 h-8 transition-colors duration-300 ${data.colors.type === 'designer_proposal' ? 'text-tecno-purple' : 'text-[#6B7280] group-hover:text-tecno-purple'}`}
              strokeWidth={1.5}
            />
          </div>
          <span className="font-bold">Propuesta de TecnoVerse</span>
        </button>
      </div>
    </div >
  );
};

export default Step6Colors;
