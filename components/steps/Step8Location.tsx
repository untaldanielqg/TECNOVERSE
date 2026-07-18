import React, { useEffect } from 'react';
import { WizardData } from '../../types';
import { Building2, Cloud, Car, Check } from 'lucide-react';


interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  errors?: { [key: string]: string };
}

const Step8Location: React.FC<Props> = ({ data, update, onNext, onPrev, errors }) => {
  const options = [
    { id: 'remoto', label: '100% Remoto / Online', icon: Cloud },
    { id: 'presencial', label: 'Local / Oficina física', icon: Building2 },
    { id: 'domicilio', label: 'Atención a domicilio', icon: Car },
  ];

  // Initialize showAddress if undefined
  useEffect(() => {
    // If presencial is selected and showAddress is undefined, default it to true
    if (data.location.showAddress === undefined) {
      update({ location: { ...data.location, showAddress: data.location.type.includes('presencial') } });
    }
  }, [data.location.type]);

  const toggleSelection = (id: string) => {
    const currentTypes = data.location.type;
    const isSelected = currentTypes.includes(id as any);

    let newTypes;
    if (isSelected) {
      newTypes = currentTypes.filter(t => t !== id);
    } else {
      newTypes = [...currentTypes, id as any];
    }

    // Ensure at least one type is selected? Or allow none?
    // Let's allow empty and maybe validate later or just allow empty. 
    // Plan didn't specify, but usually at least one is good. 
    // For now, allow empty array as valid state, but user might want one. 
    // If user deselects all, "coverage" is still mandatory so ok.

    update({ location: { ...data.location, type: newTypes } });
  };

  const toggleShowAddress = () => {
    update({ location: { ...data.location, showAddress: !data.location.showAddress } });
  };

  const isPresencial = data.location.type.includes('presencial');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl md:text-3xl font-black text-white">
          Dirección y Atención
        </h2>
        <p className="text-[#8A8F9C] text-sm font-medium">Puedes seleccionar una o más opciones según corresponda.</p>
      </div>

      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="grid grid-cols-1 gap-3">
          {options.map((opt) => {
            const isSelected = data.location.type.includes(opt.id as any);
            return (
              <button
                key={opt.id}
                onClick={() => toggleSelection(opt.id)}
                className={`group p-5 rounded-2xl border-2 text-left transition-all flex gap-4 items-center ${isSelected
                  ? 'border-tecno-purple bg-tecno-purple/5'
                  : 'border-white/5 hover:bg-[#1D1B2E] hover:border-tecno-purple'
                  }`}
              >
                <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <opt.icon
                    className={`w-8 h-8 transition-colors duration-300 ${isSelected ? 'text-tecno-purple' : 'text-[#6B7280] group-hover:text-tecno-purple'
                      }`}
                    strokeWidth={1.5}
                  />
                </div>
                <span className="font-bold">{opt.label}</span>

                {isSelected && (
                  <div className="ml-auto text-tecno-purple animate-in zoom-in spin-in-90 duration-300">
                    <Check size={20} strokeWidth={3} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {errors?.locationType && (
          <p className="text-red-500 text-sm font-bold mt-2 animate-in fade-in slide-in-from-top-1 ml-1 text-center">
            ⚠️ {errors.locationType}
          </p>
        )}

        <div className="space-y-5 mt-8 animate-in fade-in slide-in-from-top-2">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-bold text-[#D1D5DB]">
                Dirección
                {isPresencial && <span className="text-tecno-purple ml-1">*</span>}
              </label>

              {!isPresencial && (
                <button
                  onClick={toggleShowAddress}
                  className="flex items-center gap-2 text-xs font-bold text-[#8A8F9C] hover:text-white transition-colors"
                >
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${data.location.showAddress ? 'bg-tecno-purple border-tecno-purple text-white' : 'border-white/20 bg-[#13121F]'}`}>
                    {data.location.showAddress && <Check size={10} strokeWidth={4} />}
                  </div>
                  Mostrar en el sitio web
                </button>
              )}
            </div>

            <input
              type="text"
              value={data.location.address || ''}
              onChange={(e) => update({ location: { ...data.location, address: e.target.value } })}
              placeholder="Ej: Av. Providencia 1234, Local 5"
              className={`w-full p-4 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.address ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'
                }`}
            />
            {errors?.address && (
              <p className="text-red-500 text-xs mt-2 font-bold ml-1 text-center">⚠️ {errors.address}</p>
            )}
          </div>

          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
              <div>
                <label className="block text-sm font-bold text-[#D1D5DB] mb-2">
                  Comuna {isPresencial && <span className="text-tecno-purple ml-1">*</span>}
                </label>
                <input
                  type="text"
                  value={data.location.commune || ''}
                  onChange={(e) => update({ location: { ...data.location, commune: e.target.value } })}
                  placeholder="Ej: Providencia"
                  className={`w-full p-4 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.commune ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                />
                {errors?.commune && <p className="text-red-500 text-xs mt-1 font-bold ml-1">⚠️ {errors.commune}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold text-[#D1D5DB] mb-2">
                  Ciudad {isPresencial && <span className="text-tecno-purple ml-1">*</span>}
                </label>
                <input
                  type="text"
                  value={data.location.city || ''}
                  onChange={(e) => update({ location: { ...data.location, city: e.target.value } })}
                  placeholder="Ej: Santiago"
                  className={`w-full p-4 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.city ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                />
                {errors?.city && <p className="text-red-500 text-xs mt-1 font-bold ml-1">⚠️ {errors.city}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold text-[#D1D5DB] mb-2">
                  Región {isPresencial && <span className="text-tecno-purple ml-1">*</span>}
                </label>
                <input
                  type="text"
                  value={data.location.region || ''}
                  onChange={(e) => update({ location: { ...data.location, region: e.target.value } })}
                  placeholder="Ej: Metropolitana"
                  className={`w-full p-4 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.region ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                />
                {errors?.region && <p className="text-red-500 text-xs mt-1 font-bold ml-1">⚠️ {errors.region}</p>}
              </div>
            </div>

            <label className="block text-sm font-bold text-[#D1D5DB] mb-2">
              Cobertura geográfica <span className="text-tecno-purple ml-1">*</span>
            </label>
            <input
              type="text"
              value={data.location.coverage}
              onChange={(e) => update({ location: { ...data.location, coverage: e.target.value } })}
              placeholder="Ej: Todo Chile, Santiago, solo Providencia..."
              className={`w-full p-4 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.coverage ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'
                }`}
            />
            {errors?.coverage && (
              <p className="text-red-500 text-xs mt-2 font-bold ml-1 text-center">⚠️ {errors.coverage}</p>
            )}
          </div>
        </div>
      </div>
    </div >
  );
};

export default Step8Location;
