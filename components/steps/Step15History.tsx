import React from 'react';
import { WizardData } from '../../types';
import { Sparkles, Feather, History, Quote, Check } from 'lucide-react';


interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  error?: string;
}

const Step15History: React.FC<Props> = ({ data, update, onNext, onPrev, error }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="bg-black p-2 rounded-xl text-tecno-purple">
            <History size={24} strokeWidth={2} />
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Tu Reseña Histórica
          </h2>
          {/* Mandatory now */}
        </div>
      </div>

      <div className="animate-in fade-in duration-500 space-y-8">
        <div className="bg-[#13121F] rounded-3xl p-6 shadow-xl shadow-gray-200/50 border border-white/5 flex flex-col gap-6 relative overflow-hidden">
          {/* Instructions Header */}
          <div className="flex gap-4 items-start relative z-10">
            <div className="shrink-0 bg-tecno-purple/10 p-3 rounded-2xl text-tecno-purple hidden md:block">
              <Sparkles size={24} />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-[#F3F4F6] text-lg">Tu Rostro Humano</h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-2xl">
                Ya definimos tu empresa, ahora queremos conocer a la persona detrás. Las personas conectan con historias humanas. ¿Quién eres tú y qué te trajo hasta aquí?
              </p>
            </div>
          </div>

          {/* Compact Mind Map Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
            {/* Item 1: El Protagonista */}
            <div className="bg-[#1D1B2E] rounded-2xl p-4 flex flex-col items-center text-center gap-2 hover:bg-tecno-purple/5 transition-colors group cursor-default">
              <div className="text-blue-500 bg-[#13121F] p-2 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                <History size={18} />
              </div>
              <div>
                <h4 className="font-bold text-[#F3F4F6] text-xs uppercase tracking-wider">Tú</h4>
                <p className="text-[10px] sm:text-xs text-[#8A8F9C] leading-snug mt-1">¿Quién eres? (Profesión, pasión)</p>
              </div>
            </div>

            {/* Item 2: El Detonante */}
            <div className="bg-[#1D1B2E] rounded-2xl p-4 flex flex-col items-center text-center gap-2 hover:bg-tecno-purple/5 transition-colors group cursor-default">
              <div className="text-red-500 bg-[#13121F] p-2 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                <Feather size={18} />
              </div>
              <div>
                <h4 className="font-bold text-[#F3F4F6] text-xs uppercase tracking-wider">El Motivo</h4>
                <p className="text-[10px] sm:text-xs text-[#8A8F9C] leading-snug mt-1">¿Qué te impulsó a empezar?</p>
              </div>
            </div>

            {/* Item 3: El Camino */}
            <div className="bg-[#1D1B2E] rounded-2xl p-4 flex flex-col items-center text-center gap-2 hover:bg-tecno-purple/5 transition-colors group cursor-default">
              <div className="text-purple-500 bg-[#13121F] p-2 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                <Quote size={18} />
              </div>
              <div>
                <h4 className="font-bold text-[#F3F4F6] text-xs uppercase tracking-wider">Tu Camino</h4>
                <p className="text-[10px] sm:text-xs text-[#8A8F9C] leading-snug mt-1">Experiencia previa relevante</p>
              </div>
            </div>

            {/* Item 4: El Toque */}
            <div className="bg-[#1D1B2E] rounded-2xl p-4 flex flex-col items-center text-center gap-2 hover:bg-tecno-purple/5 transition-colors group cursor-default">
              <div className="text-green-600 bg-[#13121F] p-2 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                <Sparkles size={18} />
              </div>
              <div>
                <h4 className="font-bold text-[#F3F4F6] text-xs uppercase tracking-wider">Tu Sello</h4>
                <p className="text-[10px] sm:text-xs text-[#8A8F9C] leading-snug mt-1">¿Qué aportas personalmente?</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute top-6 left-6 text-gray-300 pointer-events-none">
            <Quote size={24} className="opacity-50" />
          </div>
          <textarea
            value={data.history}
            onChange={(e) => update({ history: e.target.value })}
            placeholder={`Cuéntanos sobre ti:
   • Hola, soy [Tu Nombre]...
   • Antes de este proyecto, yo...
   • Decidí emprender porque...
   • Lo que más disfruto es...`}
            className={`w-full pl-16 pr-6 py-6 rounded-3xl border-2 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 bg-[#13121F] shadow-sm hover:shadow-md transition-all duration-300 min-h-[350px] text-lg leading-relaxed placeholder:text-gray-300 resize-none outline-none text-slate-700 ${error ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
          />

          <div className={`absolute bottom-6 right-6 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-colors ${data.history.length > 50 ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-[#27253D] text-[#6B7280]'
            }`}>
            {data.history.length} <span className="opacity-50 ml-1">Caracteres</span>
          </div>
        </div>

        <div className="space-y-4">
          {/* Authorization Checkbox */}
          <div
            onClick={() => update({ historyAuthorization: !data.historyAuthorization })}
            className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${data.historyAuthorization
              ? 'border-tecno-purple bg-tecno-purple/5'
              : 'border-white/5 bg-[#13121F] hover:border-white/10'}`}
          >
            <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${data.historyAuthorization
              ? 'bg-tecno-purple border-tecno-purple text-white'
              : 'border-white/20 bg-[#13121F]'}`}>
              {data.historyAuthorization && <Check size={16} strokeWidth={3} />}
            </div>
            <p className="text-sm font-bold text-[#D1D5DB] select-none">
              “Autorizo a TecnoVerse a usar mi historia para conectar con mi audiencia.”
            </p>
          </div>

          <p className="flex items-center justify-center gap-2 text-xs text-[#6B7280] font-medium text-center max-w-lg mx-auto leading-relaxed">
            Sé auténtico. No buscamos un CV, buscamos tu esencia. Escribe como si le contaras a un amigo por qué haces lo que haces.
          </p>
        </div>

        {error && (
          <p className="text-red-500 text-sm font-bold mt-4 animate-in fade-in slide-in-from-top-1 ml-1 text-center">
            ⚠️ {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default Step15History;
