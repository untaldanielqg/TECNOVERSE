import React from 'react';
import { WizardData } from '../../types';
import { Trophy, CheckCircle2, ChevronRight, Receipt } from 'lucide-react';
import { BASE_PRICE, LOGO_CUSTOM_PRICE, SOCIAL_CREATION_PRICE, GOOGLE_MAPS_PRICE, DOMAIN_PRICES } from '../../constants';
import BotonEnviarProyecto from '../UI/BotonEnviarProyecto';

interface Props {
  data: WizardData;
  totalPrice: number;
}

const FinalSummary: React.FC<Props> = ({ data, totalPrice }) => {

  const getDomainPrice = (ext: string) => {
    return DOMAIN_PRICES[ext] || 0;
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">

      {/* Header Compacto */}
      <div className="text-center relative">
        <div className="w-16 h-16 bg-gradient-to-br from-[#FFD700] to-[#E6C200] rounded-full flex items-center justify-center text-white mx-auto mb-3 shadow-lg shadow-tecno-purple/30">
          <Trophy size={28} strokeWidth={2} className="drop-shadow-sm" />
        </div>
        <h2 className="text-2xl font-black text-white mb-1 tracking-tight">¡Proyecto Definido!</h2>
        <p className="text-[#8A8F9C] text-sm">Visualiza el resumen final de tu inversión e idea.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Main Details Card */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#13121F] border text-left border-white/10 rounded-2xl overflow-hidden shadow-sm flex flex-col h-full">
            <div className="bg-zinc-950 p-6 text-white flex justify-between items-center relative overflow-hidden shrinkage-0">

              {/* Gradient Decor */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-tecno-purple/10 rounded-full blur-2xl"></div>

              <div className="relative z-10 w-full">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-tecno-purple mb-1 block">Tu Proyecto</span>
                <h3 className="text-2xl font-black tracking-tight leading-none break-words">{data.businessName || 'Sin Nombre'}</h3>
                {data.slogan && <p className="text-[#6B7280] text-xs mt-1 italic line-clamp-1">"{data.slogan}"</p>}
              </div>

            </div>

            <div className="p-6 flex-grow">
              <h4 className="font-bold text-xs uppercase tracking-widest text-[#6B7280] mb-4 border-b border-white/5 pb-2">Resumen del Proyecto</h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

                {/* Column 1: Core Identity */}
                <div className="space-y-4">

                  {/* Dominio */}
                  <div className="flex items-start gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <span className="text-xs font-bold">www</span>
                    </div>
                    <div>
                      <span className="text-xs text-[#8A8F9C] block">Dominio</span>
                      <p className="font-bold text-[#F3F4F6] text-sm">{data.domain.extension}</p>
                    </div>
                  </div>

                  {/* Logo */}
                  <div className="flex items-start gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-pink-50 text-pink-600 flex items-center justify-center shrink-0">
                      <span className="text-lg">🎨</span>
                    </div>
                    <div>
                      <span className="text-xs text-[#8A8F9C] block">Logo</span>
                      <p className="font-bold text-[#F3F4F6] text-sm">{data.logo.type === 'custom_paid' ? 'Diseño Premium' : 'Estándar'}</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                      <span className="text-lg">📍</span>
                    </div>
                    <div>
                      <span className="text-xs text-[#8A8F9C] block">Cobertura</span>
                      <p className="font-bold text-[#F3F4F6] text-sm capitalize">{data.location.coverage}</p>
                    </div>
                  </div>

                </div>

                {/* Column 2: Tech & Extras */}
                <div className="space-y-4">

                  {/* Email */}
                  <div className="flex items-start gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                      <span className="text-lg">✉️</span>
                    </div>
                    <div>
                      <span className="text-xs text-[#8A8F9C] block">Correo Corporativo</span>
                      <p className="font-bold text-[#F3F4F6] text-sm truncate max-w-[150px]">
                        {data.email.wantEmail ? `${data.email.provider === 'zoho' ? 'Zoho' : 'Gmail'}` : 'No incluido'}
                      </p>
                    </div>
                  </div>

                  {/* Redes */}
                  <div className="flex items-start gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                      <span className="text-lg">📱</span>
                    </div>
                    <div>
                      <span className="text-xs text-[#8A8F9C] block">Redes Sociales</span>
                      <p className="font-bold text-[#F3F4F6] text-sm">
                        {data.social.toCreate.length > 0 ? `${data.social.toCreate.length} Nuevas` : 'Sin creación'}
                      </p>
                    </div>
                  </div>

                  {/* Hosting */}
                  <div className="flex items-start gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-black text-tecno-purple flex items-center justify-center shrink-0 shadow-sm">
                      <CheckCircle2 size={16} />
                    </div>
                    <div>
                      <span className="text-xs text-[#8A8F9C] block">Hosting Cloud</span>
                      <p className="font-bold text-[#F3F4F6] text-sm">Incluido Gratis</p>
                    </div>
                  </div>

                </div>

              </div>

              {/* Badges Row for small extras */}
              <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/5">
                {data.social.googleMaps && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-green-50 border border-green-100 text-green-700 text-[10px] font-bold uppercase tracking-wide">
                    <CheckCircle2 size={12} /> Google Maps
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1D1B2E] border border-white/5 text-[#9CA3AF] text-[10px] font-bold uppercase tracking-wide">
                  Certificado SSL
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1D1B2E] border border-white/5 text-[#9CA3AF] text-[10px] font-bold uppercase tracking-wide">
                  Formulario Contacto
                </span>
              </div>
            </div>

            {/* Next Steps Inline */}
            <div className="bg-tecno-purple/5 p-4 border-t border-tecno-purple/10 flex gap-3 items-center">
              <div className="bg-[#13121F] p-1.5 rounded-full shadow-sm text-tecno-purple shrink-0">
                <ChevronRight size={14} />
              </div>
              <p className="text-[11px] md:text-xs text-[#9CA3AF] leading-snug">
                <span className="font-bold text-tecno-purple-dark uppercase tracking-wide mr-1">Próximos pasos:</span>
                Validaremos detalles y nos comunicaremos vía WhatsApp para comenzar el desarrollo de su primer prototipo y revisarlo en conjunto.
              </p>
            </div>
          </div>
        </div>

        {/* Receipt / Cost Breakdown Card */}
        <div className="lg:col-span-1">
          <div className="bg-[#1D1B2E] border border-white/10 rounded-2xl p-5 h-full flex flex-col shadow-sm">
            <h4 className="font-black text-xs uppercase tracking-widest text-[#6B7280] mb-5 flex items-center gap-2 pb-3 border-b border-white/10 border-dashed">
              <Receipt size={14} /> Detalle de Inversión
            </h4>

            <div className="space-y-3 text-sm flex-grow">
              {/* Base */}
              <div className="flex justify-between items-start">
                <span className="text-[#D1D5DB] font-bold max-w-[60%] leading-tight">
                  {data.projectType === 'landing' ? 'Landing Page' :
                    data.projectType === 'one_page' ? 'One Page' :
                    data.projectType === 'full_web' ? 'Web Completa' :
                    data.projectType === 'full_web_catalog_fixed' ? 'Web + Catálogo Fijo' :
                    data.projectType === 'landing_admin' ? 'Landing Administrable' :
                    data.projectType === 'one_page_admin' ? 'One Page Administrable' :
                    data.projectType === 'full_web_blog_admin' ? 'Web + Blog Administrable' :
                    data.projectType === 'full_web_catalog_admin' ? 'Web + Catálogo Administrable' :
                    data.projectType === 'full_web_catalog_blog_admin' ? 'Web Full Administrable' :
                    data.projectType === 'ecommerce_full_auto' ? 'E-commerce Full Automático' : '-'}
                </span>
                <span className="font-bold text-white">${(data.projectValue || 0).toLocaleString('es-CL')}</span>
              </div>

              {/* Extras Detail */}
              {data.domain.type === 'suggested' && data.domain.extension !== '.site' && (
                <div className="flex justify-between items-center text-xs animate-in fade-in">
                  <span className="text-[#8A8F9C] pl-2 border-l-2 border-white/10">Extra Dominio {data.domain.extension}</span>
                  <span className="font-semibold text-tecno-purple whitespace-nowrap">+ ${getDomainPrice(data.domain.extension).toLocaleString('es-CL')}</span>
                </div>
              )}

              {data.email.wantEmail && data.email.provider && (
                <div className="flex justify-between items-center text-xs animate-in fade-in">
                  <span className="text-[#8A8F9C] pl-2 border-l-2 border-white/10">
                    Correo ({data.email.provider === 'zoho' ? 'Zoho' : 'Gmail'})
                  </span>
                  <div className="text-right">
                    <span className="font-semibold text-tecno-purple whitespace-nowrap block">+ ${data.email.setupPrice.toLocaleString('es-CL')}</span>
                    {data.email.monthlyPrice > 0 && (
                      <span className="text-[9px] text-[#6B7280] font-bold uppercase leading-none">+ ${data.email.monthlyPrice.toLocaleString('es-CL')} / mes</span>
                    )}
                  </div>
                </div>
              )}

              {data.logo.type === 'custom_paid' && (
                <div className="flex justify-between items-center text-xs animate-in fade-in">
                  <span className="text-[#8A8F9C] pl-2 border-l-2 border-white/10">Logo Premium</span>
                  <span className="font-semibold text-tecno-purple whitespace-nowrap">+ ${LOGO_CUSTOM_PRICE.toLocaleString('es-CL')}</span>
                </div>
              )}

              {data.social.toCreate.length > 0 && (
                <div className="flex justify-between items-center text-xs animate-in fade-in">
                  <span className="text-[#8A8F9C] pl-2 border-l-2 border-white/10">Pack RRSS ({data.social.toCreate.length})</span>
                  <span className="font-semibold text-tecno-purple whitespace-nowrap">+ ${(data.social.toCreate.length * SOCIAL_CREATION_PRICE).toLocaleString('es-CL')}</span>
                </div>
              )}

              {data.social.googleMaps && (
                <div className="flex justify-between items-center text-xs animate-in fade-in">
                  <span className="text-[#8A8F9C] pl-2 border-l-2 border-white/10">Google Maps</span>
                  <span className="font-semibold text-tecno-purple whitespace-nowrap">+ ${GOOGLE_MAPS_PRICE.toLocaleString('es-CL')}</span>
                </div>
              )}
            </div>

            <div className="pt-4 mt-6 border-t font-mono border-white/10">
              <div className="flex justify-between items-end mb-1">
                <span className="text-[10px] uppercase font-bold text-[#6B7280] tracking-wider">Total a Pagar</span>
                <span className="text-3xl font-black text-white leading-none tracking-tight">${totalPrice.toLocaleString('es-CL')}</span>
              </div>
              <p className="text-[9px] text-[#6B7280] text-right">Pago único garantizado.</p>
            </div>
          </div>
        </div>

      </div>

      <div className="flex flex-col md:flex-row gap-3 pt-4">
        <BotonEnviarProyecto datosWizard={data} totalPrice={totalPrice} />

      </div>

    </div>
  );
};

export default FinalSummary;
