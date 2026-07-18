import React from 'react';
import { WizardData, Colleague } from '../../types';
import { Users, UserPlus, Trash2, User, Briefcase, GraduationCap } from 'lucide-react';


interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  errors?: { [key: string]: string };
}

const Step17Team: React.FC<Props> = ({ data, update, onNext, onPrev, errors }) => {
  const addMember = () => {
    const newMember: Colleague = {
      id: Date.now().toString(),
      name: '',
      role: '',
    };
    update({ team: [...data.team, newMember] });
  };

  const removeMember = (id: string) => {
    update({ team: data.team.filter(m => m.id !== id) });
  };

  const updateMember = (id: string, updates: Partial<Colleague>) => {
    const newList = data.team.map(m => m.id === id ? { ...m, ...updates } : m);
    update({ team: newList });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl md:text-3xl font-black text-white">
            ¿Quiénes están detrás?
          </h2>
        </div>
        <p className="text-[#8A8F9C] text-sm">
          Genera confianza mostrando quiénes están detrás del proyecto. Si aún no tienes equipo, puedes dejarlo vacío.
        </p>
      </div>


      <div className="space-y-6 min-h-[300px] animate-in fade-in duration-500">
        {data.team.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-white/5 rounded-3xl bg-[#1D1B2E]/50 group hover:border-tecno-purple/30 transition-colors">
            <div className="w-16 h-16 bg-[#13121F] rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform duration-300">
              <Users size={32} className="text-gray-300 group-hover:text-tecno-purple transition-colors" />
            </div>
            <h3 className="text-lg font-bold text-[#F3F4F6] mb-1">Aún no hay colaboradores</h3>
            <p className="text-sm text-[#6B7280] max-w-xs mx-auto mb-6">
              Esta sección es opcional. Puedes continuar sin agregar a nadie y tu sitio se construirá sin la sección "Nosotros".
            </p>
            <button
              onClick={addMember}
              className="bg-black text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg hover:bg-tecno-purple hover:text-white hover:scale-105 transition-all flex items-center gap-2"
            >
              <UserPlus size={16} />
              Agregar primer colaborador
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {data.team.map((member) => {
              const nameError = errors?.[`team_${member.id}_name`];
              const roleError = errors?.[`team_${member.id}_role`];

              return (
                <div key={member.id} className="bg-[#13121F] p-6 rounded-2xl border border-white/5 shadow-sm hover:shadow-md transition-all group relative animate-in slide-in-from-bottom-2 duration-300">
                  <button
                    onClick={() => removeMember(member.id)}
                    className="absolute -top-3 -right-3 w-8 h-8 bg-[#13121F] border border-white/5 rounded-full text-gray-300 hover:text-red-500 hover:border-red-100 hover:shadow-md transition-all flex items-center justify-center z-10 opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={14} />
                  </button>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#27253D] flex items-center justify-center shrink-0">
                      <User size={20} className="text-[#6B7280]" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
                      <div className="md:col-span-2">
                        <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5 block">
                          Nombre <span className="text-tecno-purple">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Nombre completo"
                          value={member.name}
                          onChange={(e) => updateMember(member.id, { name: e.target.value })}
                          className={`w-full text-lg font-bold text-white placeholder-gray-300 border-2 rounded-xl p-3 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 transition-all outline-none ${nameError ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                        />
                        {nameError && (
                          <p className="text-red-500 text-xs mt-2 font-bold ml-1">⚠️ {nameError}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                          <Briefcase size={10} /> Cargo / Rol <span className="text-tecno-purple">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Ej: CEO, Diseñador..."
                          value={member.role}
                          onChange={(e) => updateMember(member.id, { role: e.target.value })}
                          className={`w-full text-sm text-[#D1D5DB] placeholder-gray-300 border-2 rounded-xl p-3 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 transition-all outline-none ${roleError ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                        />
                        {roleError && (
                          <p className="text-red-500 text-xs mt-2 font-bold ml-1">⚠️ {roleError}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                          <GraduationCap size={10} /> Profesión (Opcional)
                        </label>
                        <input
                          type="text"
                          placeholder="Ej: Ingeniero, Publicista..."
                          value={member.profession || ''}
                          onChange={(e) => updateMember(member.id, { profession: e.target.value })}
                          className="w-full text-sm text-[#D1D5DB] placeholder-gray-300 border-2 rounded-xl p-3 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 transition-all outline-none border-white/5"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <button
              onClick={addMember}
              className="w-full py-4 rounded-2xl border-2 border-dashed border-white/10 text-[#6B7280] hover:text-tecno-purple hover:border-tecno-purple hover:bg-tecno-purple/5 transition-all font-bold flex items-center justify-center gap-2 group"
            >
              <div className="bg-[#27253D] text-[#6B7280] rounded-full p-1 group-hover:bg-tecno-purple group-hover:text-white transition-colors">
                <UserPlus size={16} />
              </div>
              <span>Agregar otro colaborador</span>
            </button>
          </div>
        )}
      </div>




    </div>
  );
};

export default Step17Team;
