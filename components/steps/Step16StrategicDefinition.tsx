import React from 'react';
import { WizardData } from '../../types';
import { Target, MessageSquare, LineChart, Users, Award, Check, ChevronRight, AlertTriangle } from 'lucide-react';


interface Props {
    data: WizardData;
    update: (updates: Partial<WizardData>) => void;
    onNext: () => void;
    onPrev: () => void;
    errors?: { [key: string]: string };
}

const Step16StrategicDefinition: React.FC<Props> = ({ data, update, onNext, onPrev, errors }) => {

    const updateNested = (parent: keyof WizardData, field: string, value: any) => {
        // @ts-ignore
        update({ [parent]: { ...data[parent], [field]: value } });
    };

    const toggleAdvantageOption = (option: string) => {
        const validOptions = ['Rapidez', 'Precio', 'Soporte', 'Diseño', 'Tecnología', 'Cercanía'];
        // Sanitize: ensure only valid options and no duplicates
        let current = (data.competitiveAdvantage?.options || [])
            .filter(o => validOptions.includes(o));
        current = [...new Set(current)];

        if (current.includes(option)) {
            updateNested('competitiveAdvantage', 'options', current.filter(o => o !== option));
        } else {
            if (current.length < 3) {
                updateNested('competitiveAdvantage', 'options', [...current, option]);
            }
        }
    };

    const SectionHeader = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
        <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 rounded-xl bg-black text-tecno-purple flex items-center justify-center shrink-0 shadow-sm">
                <Icon size={20} strokeWidth={2.5} />
            </div>
            <div>
                <h3 className="font-heading font-bold text-xl text-[#F3F4F6] leading-tight">{title}</h3>
                <p className="font-sans text-sm text-[#8A8F9C] mt-1">{desc}</p>
            </div>
        </div>
    );

    const ErrorMsg = ({ error }: { error?: string }) => {
        if (!error) return null;
        return (
            <div className="flex items-center gap-2 mt-2 text-red-500 text-xs font-bold animate-pulse">
                <AlertTriangle size={14} />
                {error}
            </div>
        );
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-4">

            <div className="flex flex-col gap-2 border-b border-white/5 pb-6">
                <h2 className="font-heading text-3xl md:text-4xl font-black text-white tracking-tight">
                    Estrategia del Sitio
                </h2>
                <p className="font-sans text-[#8A8F9C] text-base max-w-2xl">
                    Datos clave para diseñar una web que no solo sea bonita, sino que venda y comunique correctamente.
                </p>
            </div>

            <div className="flex flex-col gap-6 md:gap-8 font-sans max-w-4xl mx-auto animate-in fade-in duration-500">
                {/* 1. Cliente Ideal */}
                <div className="bg-[#13121F] p-6 md:p-8 rounded-3xl border border-white/5 shadow-[0_2px_20px_rgba(0,0,0,0.04)] relative overflow-hidden group hover:border-tecno-purple/30 hover:shadow-lg transition-all duration-300">
                    <SectionHeader
                        icon={Users}
                        title="1. Definición de Mercado"
                        desc="¿A quién le vamos a hablar principalmente?"
                    />

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 gap-6">
                            <div>
                                <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-2 ml-1">
                                    Cliente Ideal <span className="text-[10px] text-[#6B7280] capitalize font-medium">(¿A quién ofreces tus servicios?)</span>
                                </label>
                                <select
                                    value={data.idealClient?.type || ''}
                                    onChange={(e) => updateNested('idealClient', 'type', e.target.value)}
                                    className={`w-full p-4 rounded-xl border-2 font-bold text-[#F3F4F6] bg-[#1D1B2E] outline-none transition-all focus:bg-[#13121F] focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.idealClientType ? 'border-red-300 bg-red-50' : 'border-white/5'}`}
                                >
                                    <option value="" disabled>Selecciona tu público objetivo...</option>
                                    <option value="Emprendedores">Emprendedores</option>
                                    <option value="Pymes">Pequeñas y Medianas Empresas (Pymes)</option>
                                    <option value="Empresas">Grandes Empresas / Corporativos</option>
                                    <option value="Startups">Startups / Proyectos Digitales</option>
                                    <option value="Profesional independiente">Profesional Independiente (Freelancer)</option>
                                    <option value="Personas comunes">Consumidor Final (B2C)</option>
                                    <option value="Todo Público">Todo Público / General</option>
                                </select>
                                <ErrorMsg error={errors?.idealClientType} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-3 ml-1">Nivel Digital del Cliente</label>
                            <div className="flex bg-[#1D1B2E] p-1.5 rounded-xl border border-white/5">
                                {['Bajo', 'Medio', 'Alto'].map((level) => {
                                    const isSelected = data.idealClient?.knowledgeLevel?.startsWith(level);
                                    return (
                                        <button
                                            key={level}
                                            onClick={() => updateNested('idealClient', 'knowledgeLevel', level)}
                                            className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${isSelected
                                                ? 'bg-black text-white shadow-md'
                                                : 'text-[#8A8F9C] hover:bg-gray-200/50 hover:text-[#D1D5DB]'
                                                }`}
                                        >
                                            {level}
                                        </button>
                                    );
                                })}
                            </div>
                            <ErrorMsg error={errors?.idealClientKnowledge} />
                        </div>
                    </div>
                </div>

                {/* 2. Diferencial */}
                <div className="bg-[#13121F] p-6 md:p-8 rounded-3xl border border-white/5 shadow-[0_2px_20px_rgba(0,0,0,0.04)] relative overflow-hidden group hover:border-tecno-purple/30 hover:shadow-lg transition-all duration-300">
                    <SectionHeader
                        icon={Award}
                        title="2. Diferencial Competitivo"
                        desc="¿Por qué deberían elegirte a ti?"
                    />

                    <div className="space-y-6">
                        <div>
                            <textarea
                                value={data.competitiveAdvantage?.mainWrapper || ''}
                                onChange={(e) => updateNested('competitiveAdvantage', 'mainWrapper', e.target.value)}
                                placeholder="Escribe aquí tu principal ventaja (Ej: Atención 24/7, Garantía total...)"
                                className={`w-full p-4 rounded-xl border-2 font-medium text-[#F3F4F6] bg-[#1D1B2E] outline-none transition-all min-h-[100px] resize-none focus:bg-[#13121F] focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.advantageMain ? 'border-red-300 bg-red-50' : 'border-white/5'}`}
                            />
                            <ErrorMsg error={errors?.advantageMain} />
                        </div>

                        <div>
                            <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-3 ml-1">Conceptos Clave (Máx 3)</label>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                {['Rapidez', 'Precio', 'Soporte', 'Diseño', 'Tecnología', 'Cercanía'].map((opt) => {
                                    const isSelected = (data.competitiveAdvantage?.options || []).includes(opt);
                                    return (
                                        <button
                                            key={opt}
                                            onClick={() => toggleAdvantageOption(opt)}
                                            className={`px-3 md:px-4 py-3 rounded-xl border-2 text-sm font-bold text-left flex items-center justify-between transition-all ${isSelected
                                                ? 'border-tecno-purple bg-tecno-purple/10 text-white'
                                                : 'border-white/5 bg-[#13121F] text-[#8A8F9C] hover:border-white/10'
                                                }`}
                                        >
                                            {opt}
                                            {isSelected && <Check size={16} className="text-tecno-purple" strokeWidth={3} />}
                                        </button>
                                    );
                                })}
                            </div>
                            <ErrorMsg error={errors?.advantageOptions} />
                        </div>
                    </div>
                </div>

                {/* 3. Tono Comunicación */}
                <div className="bg-[#13121F] p-6 md:p-8 rounded-3xl border border-white/5 shadow-[0_2px_20px_rgba(0,0,0,0.04)] relative overflow-hidden group hover:border-tecno-purple/30 hover:shadow-lg transition-all duration-300">
                    <SectionHeader
                        icon={MessageSquare}
                        title="3. Identidad Verbal"
                        desc="¿Cómo le hablamos al usuario?"
                    />

                    <div className="space-y-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                            {['Profesional', 'Cercano', 'Técnico', 'Persuasivo'].map((style) => (
                                <button
                                    key={style}
                                    onClick={() => updateNested('communicationTone', 'style', style)}
                                    className={`p-4 rounded-xl border-2 text-sm font-bold transition-all text-center ${data.communicationTone?.style === style
                                        ? 'border-black bg-black text-white shadow-lg shadow-black/20'
                                        : 'border-white/5 bg-[#13121F] text-[#8A8F9C] hover:border-white/10 hover:bg-[#1D1B2E]'
                                        } ${errors?.toneStyle && !data.communicationTone?.style ? 'border-red-300 bg-red-50' : ''}`}
                                >
                                    {style}
                                </button>
                            ))}
                        </div>
                        <ErrorMsg error={errors?.toneStyle} />

                        <div className="pt-2 border-t border-white/5">
                            <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-3 ml-1">Trato al usuario</label>
                            <div className="flex gap-4">
                                {['Tú', 'Usted'].map((opt) => (
                                    <button
                                        key={opt}
                                        onClick={() => updateNested('communicationTone', 'informality', opt)}
                                        className={`flex-1 p-3 md:p-4 rounded-xl border-2 text-center font-bold transition-all ${data.communicationTone?.informality === opt
                                            ? 'border-tecno-purple bg-tecno-purple/10 text-white'
                                            : 'border-white/5 bg-[#13121F] text-[#6B7280] hover:bg-[#1D1B2E]'
                                            }`}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                            <ErrorMsg error={errors?.toneInformality} />
                        </div>
                    </div>
                </div>



            </div>

        </div>
    );
};

export default Step16StrategicDefinition;
