import React from 'react';
import { WizardData } from '../../types';

interface Props {
    data: WizardData;
    update: (updates: Partial<WizardData>) => void;
    onNext: () => void;
    onPrev: () => void;
    errors?: { [key: string]: string };
}

const Step15bCompanyDetails: React.FC<Props> = ({ data, update, onNext, onPrev, errors }) => {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <h2 className="text-2xl md:text-3xl font-black text-white">
                        Detalles de la Empresa
                    </h2>
                </div>
                <p className="text-[#8A8F9C]">
                    Cuéntanos más sobre la identidad profunda de tu organización.
                </p>
            </div>

            <div className="space-y-6 animate-in fade-in duration-500">

                {/* Año de Creación */}
                <div className="bg-[#1D1B2E] rounded-2xl p-6 border border-white/5">
                    <label className="block text-sm font-bold text-[#D1D5DB] mb-2">
                        Año de Creación <span className="text-tecno-purple">*</span>
                    </label>
                    <select
                        value={data.creationYear || ''}
                        onChange={(e) => update({ creationYear: e.target.value })}
                        className={`w-full p-4 rounded-xl border-2 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 bg-[#13121F] outline-none transition-all appearance-none cursor-pointer ${errors?.creationYear ? 'border-red-300 ring-4 ring-red-50' : 'border-white/10'}`}
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                            backgroundPosition: "right 1rem center",
                            backgroundRepeat: "no-repeat",
                            backgroundSize: "1.5em 1.5em",
                            paddingRight: "2.5rem"
                        }}
                    >
                        <option value="">Selecciona el año</option>
                        {Array.from({ length: 2026 - 1900 + 1 }, (_, i) => 2026 - i).map(year => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))}
                    </select>
                    {errors?.creationYear && (
                        <p className="text-red-500 text-sm font-bold mt-2 ml-1">
                            ⚠️ {errors.creationYear}
                        </p>
                    )}
                </div>

                {/* Misión */}
                <div className="bg-[#1D1B2E] rounded-2xl p-6 border border-white/5">
                    <label className="block text-sm font-bold text-[#D1D5DB] mb-2">
                        Misión <span className="text-tecno-purple">*</span>
                    </label>
                    <p className="text-xs text-[#8A8F9C] mb-3">
                        ¿Cuál es el propósito fundamental de tu empresa hoy?
                    </p>
                    <textarea
                        value={data.mission || ''}
                        onChange={(e) => update({ mission: e.target.value })}
                        placeholder="Ej: Ofrecer soluciones tecnológicas innovadoras que mejoren la calidad de vida de las personas..."
                        className={`w-full p-4 rounded-xl border-2 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 bg-[#13121F] min-h-[120px] outline-none transition-all ${errors?.mission ? 'border-red-300 ring-4 ring-red-50' : 'border-white/10'}`}
                    />
                    {errors?.mission && (
                        <p className="text-red-500 text-sm font-bold mt-2 ml-1">
                            ⚠️ {errors.mission}
                        </p>
                    )}
                </div>

                {/* Visión */}
                <div className="bg-[#1D1B2E] rounded-2xl p-6 border border-white/5">
                    <label className="block text-sm font-bold text-[#D1D5DB] mb-2">
                        Visión <span className="text-tecno-purple">*</span>
                    </label>
                    <p className="text-xs text-[#8A8F9C] mb-3">
                        ¿Hacia dónde quieres llegar en el futuro?
                    </p>
                    <textarea
                        value={data.vision || ''}
                        onChange={(e) => update({ vision: e.target.value })}
                        placeholder="Ej: Ser la empresa líder en innovación tecnológica en Latinoamérica para el 2030..."
                        className={`w-full p-4 rounded-xl border-2 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 bg-[#13121F] min-h-[120px] outline-none transition-all ${errors?.vision ? 'border-red-300 ring-4 ring-red-50' : 'border-white/10'}`}
                    />
                    {errors?.vision && (
                        <p className="text-red-500 text-sm font-bold mt-2 ml-1">
                            ⚠️ {errors.vision}
                        </p>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Step15bCompanyDetails;
