
import React from 'react';
import { WizardData, ProjectIntention } from '../../types';


interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
}

const Step0Intention: React.FC<Props> = ({ data, update, onNext }) => {
  const options: { id: ProjectIntention; label: string; icon: string }[] = [
    { id: 'start_business', label: 'Empezar un negocio', icon: '🚀' },
    { id: 'improve_presence', label: 'Mejorar presencia actual', icon: '✨' },
    { id: 'sell_more', label: 'Vender más', icon: '💰' },
    { id: 'professionalize', label: 'Profesionalizar mi marca', icon: '🏆' },
  ];

  const handleSelect = (id: ProjectIntention) => {
    update({ intention: id });
    // Auto-advance for this simple choice
    setTimeout(onNext, 300);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center">
        <h2 className="text-2xl md:text-3xl font-black text-white">
          ¿Para qué necesitas tu página web?
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => handleSelect(opt.id)}
            className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left ${data.intention === opt.id
              ? 'border-tecno-purple bg-tecno-purple/5 shadow-md shadow-tecno-purple/10'
              : 'border-white/5 hover:border-white/20 hover:bg-[#1D1B2E]'
              }`}
          >
            <span className="text-3xl">{opt.icon}</span>
            <span className={`font-bold text-lg ${data.intention === opt.id ? 'text-white' : 'text-[#9CA3AF]'}`}>
              {opt.label}
            </span>
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-[#6B7280] font-medium">
        Selecciona la opción que mejor describa tu momento actual.
      </p>
    </div>
  );
};

export default Step0Intention;
