
import React from 'react';
import { WizardData } from '../../types';


interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const Step10SocialManagement: React.FC<Props> = ({ data, update, onNext, onPrev }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl md:text-3xl font-black text-white">
            Gestión de Contenido
          </h2>
          <span className="bg-[#27253D] text-[#8A8F9C] text-xs px-2 py-1 rounded-full font-bold uppercase tracking-wider">Opcional</span>
        </div>
      </div>

      <div className="bg-[#1D1B2E] rounded-3xl p-8 border border-white/5 animate-in fade-in duration-500">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-tecno-purple/20 rounded-2xl flex items-center justify-center text-3xl">🗓️</div>
          <div>
            <h3 className="text-xl font-bold">Plan Mensual TecnoVerse</h3>
            <p className="text-sm text-[#8A8F9C]">Nos encargamos de que tu marca nunca deje de brillar.</p>
          </div>
        </div>

        <ul className="space-y-4 mb-8">
          {[
            "Diseño de afiches digitales",
            "Edición de videos cortos (Reels/TikTok)",
            "Modelos promocionales o locución (voz en off)",
            "Programación de publicaciones",
            "Reporte de alcance mensual"
          ].map((item, idx) => (
            <li key={idx} className="flex gap-3 text-sm text-[#9CA3AF] items-start">
              <svg className="w-5 h-5 text-tecno-purple shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => update({ manageSocialMonthly: true })}
            className={`p-6 rounded-2xl border-2 text-left transition-all ${data.manageSocialMonthly === true ? 'border-tecno-purple bg-[#13121F] shadow-xl shadow-tecno-purple/10' : 'border-white/10'
              }`}
          >
            <span className="font-black block text-lg mb-1">Sí, me interesa recibir una propuesta</span>
            <span className="text-xs text-[#8A8F9C]">Evaluaremos tu rubro y te enviaremos planes personalizados.</span>
          </button>

          <button
            onClick={() => update({ manageSocialMonthly: false })}
            className={`p-6 rounded-2xl border-2 text-left transition-all ${data.manageSocialMonthly === false ? 'border-black bg-[#13121F]' : 'border-white/10'
              }`}
          >
            <span className="font-bold block">No por ahora, prefiero gestionarlo yo</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step10SocialManagement;
