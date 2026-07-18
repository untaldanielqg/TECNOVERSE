import React from 'react';
import { WizardData } from '../../types';
import {
  BadgeDollarSign,
  Briefcase,
  Building2,
  CheckCircle2
} from 'lucide-react';



interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  error?: string;
}

const Step11Goals: React.FC<Props> = ({ data, update, onNext, onPrev, error }) => {
  const goals = [
    {
      id: 'ventas',
      label: 'Captar Ventas / Leads',
      icon: BadgeDollarSign,
      description: 'Convierte visitantes en clientes potenciales.'
    },
    {
      id: 'portafolio',
      label: 'Mostrar Portafolio / Trabajos',
      icon: Briefcase,
      description: 'Exhibe tus proyectos y calidad profesional.'
    },
    {
      id: 'informativo',
      label: 'Informativo / Institucional',
      icon: Building2,
      description: 'Comunica quiénes son y qué hacen.'
    },
  ];

  const toggleGoal = (id: string) => {
    if (data.goals.includes(id)) {
      update({ goals: data.goals.filter(g => g !== id) });
    } else if (data.goals.length < 2) {
      update({ goals: [...data.goals, id] });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex items-center">
        <h2 className="text-2xl md:text-3xl font-black text-white">
          Objetivos del Sitio
        </h2>
      </div>

      <div className="animate-in fade-in duration-500">
        <p className="text-[#8A8F9C] text-sm mb-4">Selecciona hasta 2 objetivos principales:</p>

        <div className="flex flex-col gap-4">
          {goals.map((g) => {
            const isSelected = data.goals.includes(g.id);
            return (
              <button
                key={g.id}
                onClick={() => toggleGoal(g.id)}
                className={`w-full relative p-4 md:p-6 rounded-2xl border-2 text-left transition-all flex items-center gap-3 md:gap-6 group ${isSelected
                  ? 'border-tecno-purple bg-tecno-purple/5 shadow-md shadow-tecno-purple/10'
                  : 'border-white/5 hover:border-white/10 hover:bg-[#1D1B2E]'
                  }`}
              >
                {isSelected && (
                  <div className="absolute top-4 md:top-1/2 md:-translate-y-1/2 right-4 md:right-6 text-tecno-purple animate-in zoom-in spin-in-90">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                )}

                <div className={`p-3 md:p-4 rounded-xl shrink-0 transition-colors ${isSelected ? 'bg-tecno-purple text-white' : 'bg-[#27253D] text-[#8A8F9C] group-hover:bg-gray-200'
                  }`}>
                  <g.icon className="w-6 h-6 md:w-8 md:h-8" strokeWidth={1.5} />
                </div>

                <div className="flex-1 pr-6 md:pr-12">
                  <span className={`font-black text-lg md:text-xl block mb-0.5 md:mb-1 leading-tight ${isSelected ? 'text-white' : 'text-[#D1D5DB]'}`}>
                    {g.label}
                  </span>
                  <span className="text-xs md:text-sm text-[#8A8F9C] font-medium leading-relaxed">
                    {g.description}
                  </span>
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

export default Step11Goals;
