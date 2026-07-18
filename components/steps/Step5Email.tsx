import React from 'react';
import { WizardData } from '../../types';
import { Mail, CheckCircle2, XCircle, Info, Sparkles, Building2, Globe } from 'lucide-react';
import { EMAIL_PRICES } from '../../constants';

interface Props {
    data: WizardData;
    update: (updates: Partial<WizardData>) => void;
    onNext: () => void;
    onPrev: () => void;
    errors?: { [key: string]: string };
}

const Step5Email: React.FC<Props> = ({ data, update, errors }) => {
    const domainName = data.domain.type === 'suggested'
        ? data.businessName.toLowerCase().replace(/[^a-z0-9]/g, '') + (data.domain.extension || '.site')
        : data.domain.customDomain || 'tuempresa.com';

    const handleProviderSelect = (provider: 'zoho' | 'gmail') => {
        update({
            email: {
                ...data.email,
                provider,
                setupPrice: EMAIL_PRICES[provider].setup,
                monthlyPrice: EMAIL_PRICES[provider].monthly
            }
        });
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 pb-2">
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl md:text-3xl font-heading font-black text-white tracking-tight">
                    Correo Corporativo
                </h2>
                <p className="font-sans text-[#8A8F9C] text-sm">
                    Eleva el profesionalismo de tu marca con una dirección de correo propia.
                </p>
            </div>

            {/* Corporate Email Explanation */}
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-3 text-blue-800 text-sm">
                <Info className="shrink-0 mt-1" size={18} />
                <div className="space-y-2">
                    <p className="font-bold">¿Qué es un correo corporativo?</p>
                    <p className="leading-relaxed">
                        A diferencia de un correo gratuito (gmail.com), un correo corporativo usa tu propio dominio (ej: <strong>contacto@{domainName}</strong>).
                        Esto transmite confianza, seriedad y refuerza la identidad de tu negocio.
                    </p>
                </div>
            </div>

            <div className="space-y-6 animate-in fade-in duration-500">
                {/* Selection: Want Email or Not */}
                <div className="group">
                    <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-3">
                        ¿Deseas incluir un correo corporativo? <span className="text-tecno-purple ml-1">*</span>
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <button
                            onClick={() => update({ email: { ...data.email, wantEmail: true, provider: null, setupPrice: 0, monthlyPrice: 0 } })}
                            className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 text-left ${data.email.wantEmail === true
                                ? 'border-tecno-purple bg-[#13121F] shadow-lg scale-[1.02]'
                                : 'border-white/5 hover:border-white/10 hover:bg-[#1D1B2E]'
                                }`}
                        >
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${data.email.wantEmail === true ? 'bg-tecno-purple text-white' : 'bg-green-50 text-green-500'}`}>
                                <CheckCircle2 size={18} />
                            </div>
                            <div>
                                <span className={`font-bold block text-sm ${data.email.wantEmail === true ? 'text-white' : 'text-[#8A8F9C]'}`}>
                                    Sí, quiero uno profesional
                                </span>
                            </div>
                        </button>

                        <button
                            onClick={() => update({ email: { ...data.email, wantEmail: false, provider: null, setupPrice: 0, monthlyPrice: 0 } })}
                            className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 text-left ${data.email.wantEmail === false
                                ? 'border-tecno-purple bg-[#13121F] shadow-lg scale-[1.02]'
                                : 'border-white/5 hover:border-white/10 hover:bg-[#1D1B2E]'
                                }`}
                        >
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${data.email.wantEmail === false ? 'bg-black text-white' : 'bg-[#1D1B2E] text-[#6B7280]'}`}>
                                <XCircle size={18} />
                            </div>
                            <div>
                                <span className={`font-bold block text-sm ${data.email.wantEmail === false ? 'text-white' : 'text-[#8A8F9C]'}`}>
                                    No, ya tengo o no me interesa
                                </span>
                            </div>
                        </button>
                    </div>
                    {errors?.wantEmail && (
                        <p className="text-red-500 text-xs mt-2 font-bold ml-1 animate-in fade-in slide-in-from-top-1 text-center">
                            ⚠️ {errors.wantEmail}
                        </p>
                    )}
                </div>

                {/* Email Provider Selection (Conditional) */}
                {data.email.wantEmail === true && (
                    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                        <div className="group">
                            <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-3">
                                Selecciona el proveedor <span className="text-tecno-purple ml-1">*</span>
                            </label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <button
                                    onClick={() => handleProviderSelect('zoho')}
                                    className={`relative p-5 rounded-2xl border-2 transition-all text-left group/card h-full flex flex-col ${data.email.provider === 'zoho'
                                        ? 'border-tecno-purple bg-tecno-purple/5 shadow-md scale-[1.02]'
                                        : 'border-white/5 hover:border-white/10 hover:bg-[#1D1B2E]'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div className={`p-2 rounded-xl border-2 transition-colors ${data.email.provider === 'zoho' ? 'border-tecno-purple/30 bg-[#13121F]' : 'border-gray-50 bg-[#13121F]'}`}>
                                            <Building2 size={24} className={data.email.provider === 'zoho' ? 'text-tecno-purple' : 'text-[#6B7280]'} />
                                        </div>
                                        {data.email.provider === 'zoho' && <CheckCircle2 size={18} className="text-tecno-purple animate-in zoom-in" />}
                                    </div>
                                    <h4 className="font-black text-lg text-white leading-tight">Zoho Mail</h4>
                                    <p className="text-xs text-white/70 font-bold mt-1 mb-3">Ideal si buscas un correo profesional confiable y sin pagos mensuales.</p>

                                    <div className="space-y-2 mb-6">
                                        {[
                                            'Correo corporativo con tu dominio',
                                            'Plataforma segura y estable',
                                            'Sin costo mensual',
                                            'Perfecto para emprendimientos y pymes'
                                        ].map((bullet, i) => (
                                            <div key={i} className="flex items-start gap-2 text-[10px] text-[#8A8F9C] font-medium">
                                                <span className="text-tecno-purple mt-0.5">✔</span>
                                                <span className="leading-tight">{bullet}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-3 border-t border-white/5 mt-auto">
                                        <span className="text-white font-black text-lg block">${EMAIL_PRICES.zoho.setup.toLocaleString('es-CL')}</span>
                                        <span className="text-[10px] text-[#6B7280] font-bold uppercase tracking-widest">Pago Único</span>
                                    </div>
                                </button>

                                <button
                                    onClick={() => handleProviderSelect('gmail')}
                                    className={`relative p-5 rounded-2xl border-2 transition-all text-left group/card h-full flex flex-col ${data.email.provider === 'gmail'
                                        ? 'border-tecno-purple bg-tecno-purple/5 shadow-md scale-[1.02]'
                                        : 'border-white/5 hover:border-white/10 hover:bg-[#1D1B2E]'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div className={`p-2 rounded-xl border-2 transition-colors ${data.email.provider === 'gmail' ? 'border-tecno-purple/30 bg-[#13121F]' : 'border-gray-50 bg-[#13121F]'}`}>
                                            <Globe size={24} className={data.email.provider === 'gmail' ? 'text-tecno-purple' : 'text-[#6B7280]'} />
                                        </div>
                                        {data.email.provider === 'gmail' && <CheckCircle2 size={18} className="text-tecno-purple animate-in zoom-in" />}
                                    </div>
                                    <h4 className="font-black text-lg text-white leading-tight">Google Workspace</h4>
                                    <p className="text-xs text-white/70 font-bold mt-1 mb-3">Ideal si ya usas Gmail o necesitas herramientas avanzadas.</p>

                                    <div className="space-y-2 mb-6">
                                        {[
                                            'Correo Gmail profesional con tu dominio',
                                            'Google Drive, Calendar, Meet y más',
                                            'Integración total con herramientas Google',
                                            'Ideal para equipos o uso intensivo'
                                        ].map((bullet, i) => (
                                            <div key={i} className="flex items-start gap-2 text-[10px] text-[#8A8F9C] font-medium">
                                                <span className="text-tecno-purple mt-0.5">✔</span>
                                                <span className="leading-tight">{bullet}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-3 border-t border-white/5 mt-auto">
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <span className="text-white font-black text-lg block">${EMAIL_PRICES.gmail.setup.toLocaleString('es-CL')}</span>
                                                <span className="text-[10px] text-[#6B7280] font-bold uppercase tracking-widest leading-none">Primer Pago</span>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-tecno-purple font-black text-sm block">+${EMAIL_PRICES.gmail.monthly.toLocaleString('es-CL')}</span>
                                                <span className="text-[10px] text-[#6B7280] font-bold uppercase tracking-widest leading-none">Mensual</span>
                                            </div>
                                        </div>
                                    </div>
                                </button>
                            </div>
                            {errors?.provider && (
                                <p className="text-red-500 text-xs mt-3 font-bold animate-in fade-in slide-in-from-top-1 text-center">
                                    ⚠️ {errors.provider}
                                </p>
                            )}
                        </div>

                        {/* Email Name Input */}
                        <div className="group">
                            <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-1.5 group-focus-within:text-tecno-purple transition-colors">
                                Nombre de tu correo <span className="text-tecno-purple ml-1">*</span>
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-tecno-purple transition-colors">
                                    <Mail size={18} />
                                </span>
                                <input
                                    type="text"
                                    value={data.email.name}
                                    onChange={(e) => update({ email: { ...data.email, name: e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, '') } })}
                                    placeholder="Ej: contacto, info, ventas"
                                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none text-lg font-bold focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.emailName ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                                />
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] font-medium">
                                    @{domainName}
                                </div>
                            </div>
                            <p className="text-[10px] text-[#6B7280] mt-2 ml-1">
                                Tu dirección será: <span className="font-bold text-white">{data.email.name || 'nombre'}@{domainName}</span>
                            </p>
                            {errors?.emailName && (
                                <p className="text-red-500 text-xs mt-2 font-bold ml-1 animate-in fade-in slide-in-from-top-1 text-center">
                                    ⚠️ {errors.emailName}
                                </p>
                            )}
                        </div>

                        {/* Suggestions */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-[#6B7280] uppercase tracking-widest flex items-center gap-1.5">
                                <Sparkles size={10} /> Sugerencias comunes
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {(() => {
                                    const first = (data.clientFirstName || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '');
                                    const last = (data.clientLastName || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '');
                                    const initial = first.charAt(0);

                                    const emailSuggestions = ['contacto', 'info', 'ventas'];
                                    if (first) emailSuggestions.push(first);
                                    if (initial && last) emailSuggestions.push(`${initial}.${last}`);
                                    if (first && last) emailSuggestions.push(`${first}.${last}`);
                                    emailSuggestions.push('gerencia');

                                    return emailSuggestions.map((sug) => (
                                        <button
                                            key={sug}
                                            onClick={() => update({ email: { ...data.email, name: sug } })}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${data.email.name === sug
                                                ? 'bg-black text-white border-black'
                                                : 'bg-[#13121F] border-white/5 text-[#8A8F9C] hover:border-white/10 hover:bg-[#1D1B2E]'
                                                }`}
                                        >
                                            {sug}@
                                        </button>
                                    ));
                                })()}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Step5Email;
