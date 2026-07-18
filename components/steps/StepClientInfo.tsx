import React from 'react';
import { WizardData } from '../../types';
import { User, Calendar, Briefcase, Phone, Mail } from 'lucide-react';

interface Props {
    data: WizardData;
    update: (updates: Partial<WizardData>) => void;
    onNext: () => void;
    onPrev: () => void;
    errors?: { [key: string]: string };
}

const StepClientInfo: React.FC<Props> = ({ data, update, errors }) => {
    return (
        <div className="space-y-4 md:space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 pb-2">
            <div className="flex flex-col gap-0.5">
                <h2 className="text-xl md:text-3xl font-heading font-black text-white tracking-tight">
                    Información del Cliente
                </h2>
                <p className="font-sans text-[#8A8F9C] text-xs md:text-sm">
                    Por favor, completa tus datos para personalizar tu experiencia.
                </p>
            </div>

            <div className="space-y-3 md:space-y-4 animate-in fade-in duration-500">
                {/* Name Split */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* First Name */}
                    <div className="group">
                        <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-1.5 group-focus-within:text-tecno-purple transition-colors">
                            Primer Nombre <span className="text-tecno-purple ml-1">*</span>
                        </label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-tecno-purple transition-colors">
                                <User size={18} />
                            </span>
                            <input
                                type="text"
                                value={data.clientFirstName}
                                onChange={(e) => update({ clientFirstName: e.target.value })}
                                placeholder="Ej: Juan"
                                className={`w-full pl-11 pr-4 py-2.5 md:py-3.5 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none text-base md:text-lg font-bold focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.clientFirstName ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                                autoFocus
                            />
                        </div>
                        {errors?.clientFirstName && (
                            <p className="text-red-500 text-xs mt-2 font-bold ml-1">⚠️ {errors.clientFirstName}</p>
                        )}
                    </div>

                    {/* Last Name */}
                    <div className="group">
                        <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-1.5 group-focus-within:text-tecno-purple transition-colors">
                            Primer Apellido <span className="text-tecno-purple ml-1">*</span>
                        </label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-tecno-purple transition-colors">
                                <User size={18} />
                            </span>
                            <input
                                type="text"
                                value={data.clientLastName}
                                onChange={(e) => update({ clientLastName: e.target.value })}
                                placeholder="Ej: Pérez"
                                className={`w-full pl-11 pr-4 py-2.5 md:py-3.5 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none text-base md:text-lg font-bold focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.clientLastName ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                            />
                        </div>
                        {errors?.clientLastName && (
                            <p className="text-red-500 text-xs mt-2 font-bold ml-1">⚠️ {errors.clientLastName}</p>
                        )}
                    </div>
                </div>

                {/* Birth Date */}
                <div className="group">
                    <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-1.5 group-focus-within:text-tecno-purple transition-colors">
                        Fecha de Nacimiento <span className="text-tecno-purple ml-1">*</span>
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-tecno-purple transition-colors">
                            <Calendar size={18} />
                        </span>
                        <input
                            type="date"
                            value={data.clientBirthDate}
                            onChange={(e) => update({ clientBirthDate: e.target.value })}
                            className={`w-full pl-11 pr-4 py-2.5 md:py-3.5 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none text-base md:text-lg font-bold focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.clientBirthDate ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                        />
                    </div>
                    {errors?.clientBirthDate && (
                        <p className="text-red-500 text-xs mt-2 font-bold ml-1">⚠️ {errors.clientBirthDate}</p>
                    )}
                </div>


                {/* Phone */}
                <div className="group">
                    <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-1.5 group-focus-within:text-tecno-purple transition-colors">
                        Teléfono <span className="text-tecno-purple ml-1">*</span>
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-tecno-purple transition-colors">
                            <Phone size={18} />
                        </span>
                        <input
                            type="tel"
                            value={data.clientPhone}
                            onChange={(e) => update({ clientPhone: e.target.value })}
                            placeholder="Ej: +56 9 1234 5678"
                            className={`w-full pl-11 pr-4 py-2.5 md:py-3.5 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none text-base md:text-lg font-bold focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.clientPhone ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                        />
                    </div>
                    {errors?.clientPhone && (
                        <p className="text-red-500 text-xs mt-2 font-bold ml-1">⚠️ {errors.clientPhone}</p>
                    )}
                </div>

                {/* Email */}
                <div className="group">
                    <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-1.5 group-focus-within:text-tecno-purple transition-colors">
                        Email <span className="text-tecno-purple ml-1">*</span>
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-tecno-purple transition-colors">
                            <Mail size={18} />
                        </span>
                        <input
                            type="email"
                            value={data.clientEmail}
                            onChange={(e) => update({ clientEmail: e.target.value })}
                            placeholder="Ej: cliente@correo.com"
                            className={`w-full pl-11 pr-4 py-2.5 md:py-3.5 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none text-base md:text-lg font-bold focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.clientEmail ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                        />
                    </div>
                    {errors?.clientEmail && (
                        <p className="text-red-500 text-xs mt-2 font-bold ml-1">⚠️ {errors.clientEmail}</p>
                    )}
                </div>

                <div className="bg-[#1D1B2E]/50 p-4 rounded-xl border border-dashed border-white/10 mt-4">
                    <p className="text-xs text-[#8A8F9C] font-medium leading-relaxed italic text-center">
                        "Teléfono y email personal es donde TecnoVerse se comunicará contigo"
                    </p>
                </div>
            </div>
        </div>
    );
};

export default StepClientInfo;
