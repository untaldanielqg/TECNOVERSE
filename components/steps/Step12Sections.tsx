import React from 'react';
import { WizardData } from '../../types';


interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  error?: string;
}

const Step12Sections: React.FC<Props> = ({ data, update, onNext, onPrev, error }) => {

  const SECTION_CATEGORIES = [
    {
      title: 'Secciones Base (incluidas por defecto)',
      description: 'Estas vienen activas y no se pueden desmarcar.',
      items: ['Inicio', 'Nosotros', 'Servicios / Productos', 'Contacto'],
      mandatory: true
    },
    {
      title: 'Secciones de Confianza',
      description: 'Generan credibilidad y seguridad.',
      items: ['Reseñas', 'Clientes', 'Proyectos'],
      mandatory: false
    },
    {
      title: 'Conversión y Ventas',
      description: 'Impulsan la acción del usuario.',
      items: ['Llamados a la Acción (CTA)'],
      mandatory: false
    },
    {
      title: 'Soporte e Información',
      description: 'Ayudan a tus clientes.',
      items: ['Centro de Ayuda / Soporte'],
      mandatory: false
    },
    {
      title: 'Crecimiento y Marca',
      description: 'Expande tu red.',
      items: ['Alianzas / Partners'],
      mandatory: false
    }
  ];

  // Helper to get mandatory items flattened
  const mandatoryItems = React.useMemo(() =>
    SECTION_CATEGORIES
      .filter(cat => cat.mandatory)
      .flatMap(cat => cat.items),
    []);

  // Count selected optional items
  const selectedOptionalCount = data.sections.filter(s => !mandatoryItems.includes(s)).length;
  const MAX_OPTIONAL = 4;

  const toggleSection = (section: string, isMandatory: boolean) => {
    if (isMandatory) return; // Prevent unchecking if mandatory

    if (data.sections.includes(section)) {
      update({ sections: data.sections.filter(s => s !== section) });
    } else {
      if (selectedOptionalCount >= MAX_OPTIONAL) {
        return;
      }
      update({ sections: [...data.sections, section] });
    }
  };

  const mandatoryCategory = SECTION_CATEGORIES.find(c => c.mandatory);
  const optionalCategories = SECTION_CATEGORIES.filter(c => !c.mandatory);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <h2 className="text-2xl md:text-3xl font-black text-white">
          Estructura del Sitio
        </h2>
      </div>


      <div className="animate-in fade-in duration-500">
        <p className="text-[#8A8F9C] text-sm mb-6">
          Tu sitio incluye una estructura base sólida. Puedes personalizarlo agregando entre 1 y {MAX_OPTIONAL} secciones opcionales según tus necesidades.
        </p>

        {/* Base Sections - Visually Distinct */}
        {mandatoryCategory && (
          <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-lg">
            <div className="flex flex-col md:flex-row items-start gap-4 mb-4">
              <div className="bg-[#13121F]/20 p-2 rounded-lg">
                <svg className="w-6 h-6 text-tecno-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-xl text-white">Base del Sitio (Incluido)</h3>
                <p className="text-gray-300 text-sm mt-1">{mandatoryCategory.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {mandatoryCategory.items.map((item) => (
                <div key={item} className="flex items-center gap-3 bg-[#13121F]/10 p-3 rounded-lg border border-white/10">
                  <div className="bg-tecno-purple/20 p-1.5 rounded-full text-tecno-purple">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-medium text-sm text-gray-100">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="border-t border-white/10 my-6"></div>

        {/* Mode Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <button
            onClick={() => update({ isManualSections: false, sections: mandatoryItems })}
            className={`p-6 rounded-xl border-2 text-left transition-all relative overflow-hidden group ${!data.isManualSections
              ? 'border-tecno-purple bg-[#13121F] shadow-lg ring-1 ring-tecno-purple'
              : 'border-white/10 hover:border-tecno-purple/50 hover:bg-[#1D1B2E]'
              }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className={`p-2 rounded-lg ${!data.isManualSections ? 'bg-tecno-purple text-white' : 'bg-[#27253D] text-[#8A8F9C] group-hover:bg-tecno-purple/20 group-hover:text-tecno-purple'}`}>
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              {!data.isManualSections && (
                <div className="w-6 h-6 rounded-full bg-tecno-purple flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </div>
            <h3 className={`font-bold text-lg mb-1 ${!data.isManualSections ? 'text-white' : 'text-[#D1D5DB]'}`}>
              Dejar en manos de TecnoVerse
            </h3>
            <p className="text-sm text-[#8A8F9C]">
              Nuestros expertos definirán la estructura ideal para tu negocio.
            </p>
          </button>

          <button
            onClick={() => update({ isManualSections: true })}
            className={`p-6 rounded-xl border-2 text-left transition-all relative overflow-hidden group ${data.isManualSections
              ? 'border-tecno-purple bg-[#13121F] shadow-lg ring-1 ring-tecno-purple'
              : 'border-white/10 hover:border-tecno-purple/50 hover:bg-[#1D1B2E]'
              }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className={`p-2 rounded-lg ${data.isManualSections ? 'bg-tecno-purple text-white' : 'bg-[#27253D] text-[#8A8F9C] group-hover:bg-tecno-purple/20 group-hover:text-tecno-purple'}`}>
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              {data.isManualSections && (
                <div className="w-6 h-6 rounded-full bg-tecno-purple flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </div>
            <h3 className={`font-bold text-lg mb-1 ${data.isManualSections ? 'text-white' : 'text-[#D1D5DB]'}`}>
              Quiero elegir mis secciones
            </h3>
            <p className="text-sm text-[#8A8F9C]">
              Personaliza tu sitio seleccionando entre 1 y {MAX_OPTIONAL} secciones adicionales.
            </p>
          </button>
        </div>

        {data.isManualSections && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-tecno-purple w-1.5 h-6 rounded-full"></span>
              <h3 className="text-xl font-bold text-white">Agrega Opcionales</h3>
              <span className="ml-auto text-sm font-bold text-tecno-purple bg-tecno-purple/10 px-3 py-1 rounded-full border border-tecno-purple/20">
                {selectedOptionalCount} / {MAX_OPTIONAL} Seleccionadas
              </span>
            </div>

            <div className="space-y-8">
              {optionalCategories.map((category, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-1">
                    <h3 className="font-bold text-lg text-[#E5E7EB]">{category.title}</h3>
                    {category.description && (
                      <p className="text-xs text-[#8A8F9C]">{category.description}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {category.items.map((item) => {
                      const isSelected = data.sections.includes(item);
                      const isDisabled = !isSelected && selectedOptionalCount >= MAX_OPTIONAL;

                      return (
                        <button
                          key={item}
                          onClick={() => toggleSection(item, false)}
                          disabled={isDisabled}
                          className={`
                          text-left p-4 rounded-xl border transition-all flex items-center justify-between group relative overflow-hidden
                          ${isSelected
                              ? 'border-tecno-purple bg-[#13121F] shadow-md ring-1 ring-tecno-purple'
                              : isDisabled
                                ? 'bg-[#1D1B2E] border-white/5 cursor-not-allowed opacity-50'
                                : 'border-white/10 hover:border-white/20 hover:bg-[#1D1B2E]'
                            }
                        `}
                        >
                          {isSelected && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-tecno-purple"></div>
                          )}

                          <span className={`font-medium text-sm ${isSelected ? 'text-white font-bold pl-2' : isDisabled ? 'text-[#6B7280]' : 'text-[#9CA3AF]'}`}>
                            {item}
                          </span>

                          <div className={`
                             w-5 h-5 rounded-full flex items-center justify-center border transition-all
                             ${isSelected ? 'bg-tecno-purple border-tecno-purple text-white scale-100' : 'border-white/20 bg-[#13121F] text-transparent scale-90'}
                          `}>
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            {error && (
              <p className="text-red-500 text-sm font-bold mt-4 animate-in fade-in slide-in-from-top-1 ml-1">
                ⚠️ {error}
              </p>
            )}
          </div>
        )}
      </div>

    </div>
  );
};

export default Step12Sections;
