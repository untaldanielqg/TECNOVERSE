import React from 'react';
import { WizardData } from '../../types';



interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  error?: string;
}

const Step13Style: React.FC<Props> = ({ data, update, onNext, onPrev, error }) => {
  const styles = [
    {
      id: 'minimalista',
      label: 'Minimalista',
      desc: 'Limpio, simple, "menos es más".',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h8m-8 6h16" />
        </svg>
      )
    },
    {
      id: 'corporativo',
      label: 'Corporativo',
      desc: 'Serio, profesional, confiable.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      id: 'moderno',
      label: 'Moderno',
      desc: 'Vanguardista, audaz, actual.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: 'tecnologico',
      label: 'Tecnológico',
      desc: 'Innovador, digital, futurista.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: 'creativo',
      label: 'Creativo',
      desc: 'Artístico, único, expresivo.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      )
    },
    {
      id: 'elegante',
      label: 'Elegante',
      desc: 'Sofisticado, premium, de lujo.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    },
    {
      id: 'amigable',
      label: 'Amigable',
      desc: 'Cercano, cálido, acogedor.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      id: 'industrial',
      label: 'Industrial',
      desc: 'Robusto, técnico, estructurado.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
  ];

  const toggleStyle = (id: string) => {
    if (data.visualStyles.includes(id)) {
      update({ visualStyles: data.visualStyles.filter(s => s !== id) });
    } else if (data.visualStyles.length < 3) {
      update({ visualStyles: [...data.visualStyles, id] });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <h2 className="text-2xl md:text-3xl font-black text-white">
          Estilo Visual
        </h2>
        <div className="self-start md:self-auto bg-[#27253D] px-3 py-1.5 rounded-full text-xs font-bold text-[#9CA3AF] border border-white/10">
          {data.visualStyles.length} / 3 Seleccionados
        </div>
      </div>


      <div className="animate-in fade-in duration-500">
        <p className="text-[#8A8F9C] text-sm">
          Define la personalidad de tu marca. Selecciona hasta 3 adjetivos que mejor describan lo que buscas proyectar.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mt-6">
          {styles.map((s) => {
            const isSelected = data.visualStyles.includes(s.id);
            const isDisabled = !isSelected && data.visualStyles.length >= 3;

            return (
              <button
                key={s.id}
                onClick={() => toggleStyle(s.id)}
                disabled={isDisabled}
                className={`
                    group relative p-4 lg:p-6 rounded-2xl border-2 text-left transition-all h-full
                    flex flex-col gap-3 lg:gap-4
                    ${isSelected
                    ? 'border-tecno-purple bg-tecno-purple/5 shadow-md scale-[1.02]'
                    : isDisabled
                      ? 'border-white/5 bg-[#1D1B2E] opacity-50 cursor-not-allowed'
                      : 'border-white/5 hover:border-white/10 hover:bg-[#13121F] hover:shadow-lg'
                  }
                  `}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 lg:top-4 lg:right-4 text-tecno-purple animate-in zoom-in">
                    <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}

                <div className={`transition-colors ${isSelected ? 'text-tecno-purple' : 'text-[#6B7280] group-hover:text-[#9CA3AF]'}`}>
                  {s.icon}
                </div>

                <div className="w-full">
                  <span className={`font-bold text-base lg:text-lg block mb-1 leading-tight ${isSelected ? 'text-white' : 'text-[#9CA3AF]'}`}>
                    {s.label}
                  </span>
                  <span className="text-xs text-[#8A8F9C] leading-tight block">{s.desc}</span>
                </div>
              </button>
            );
          })}
        </div>
        {error && (
          <p className="text-red-500 text-sm font-bold mt-4 animate-in fade-in slide-in-from-top-1 ml-1">
            ⚠️ {error}
          </p>
        )}
      </div>

    </div>
  );
};

export default Step13Style;
