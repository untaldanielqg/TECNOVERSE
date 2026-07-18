
import React, { useState } from 'react';
import { WizardData } from '../../types';
import { ChevronDown } from 'lucide-react';
import { SOCIAL_CREATION_PRICE } from '../../constants';

interface SidebarProps {
  currentStep: number;
  totalPrice: number;
  formData: WizardData;
}

const Sidebar: React.FC<SidebarProps> = ({ currentStep, totalPrice, formData }) => {
  const [showSocialDetails, setShowSocialDetails] = useState(false);
  return (
    <aside className="sticky top-24 space-y-6">
      <div className="bg-[#13121F] rounded-2xl border border-white/5 p-6 shadow-sm">
        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-tecno-purple rounded-full"></span>
          Resumen de inversión
        </h3>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-[#8A8F9C]">
              {formData.projectType === 'landing' ? 'Landing Page' :
                formData.projectType === 'one_page' ? 'One Page' :
                formData.projectType === 'full_web' ? 'Web Completa' :
                formData.projectType === 'full_web_catalog_fixed' ? 'Web + Catálogo Fijo' :
                formData.projectType === 'landing_admin' ? 'Landing Administrable' :
                formData.projectType === 'one_page_admin' ? 'One Page Admin' :
                formData.projectType === 'full_web_blog_admin' ? 'Web + Blog Admin' :
                formData.projectType === 'full_web_catalog_admin' ? 'Web + Catálogo Admin' :
                formData.projectType === 'full_web_catalog_blog_admin' ? 'Web Full Admin' :
                formData.projectType === 'ecommerce_full_auto' ? 'E-commerce Auto' : 'Plan Base'}
            </span>
            <span className="font-semibold">${(formData.projectValue || 0).toLocaleString('es-CL')}</span>
          </div>

          {formData.domain.type === 'suggested' && formData.domain.extension !== '.site' && (
            <div className="flex justify-between text-sm">
              <span className="text-[#8A8F9C]">Extra: Dominio {formData.domain.extension}</span>
              <span className="font-semibold text-tecno-purple">+ ${(formData.domain.extension === '.cl' ? 13000 : formData.domain.extension === '.com' ? 12000 : 8000).toLocaleString('es-CL')}</span>
            </div>
          )}

          {formData.logo.type === 'custom_paid' && (
            <div className="flex justify-between text-sm">
              <span className="text-[#8A8F9C]">Extra: Logo Personalizado</span>
              <span className="font-semibold text-tecno-purple">+ $15.000</span>
            </div>
          )}

          {formData.social.toCreate.length > 0 && (
            <div className="flex flex-col gap-1 transition-all">
              <div
                className="flex justify-between text-sm cursor-pointer group"
                onClick={() => setShowSocialDetails(!showSocialDetails)}
              >
                <div className="flex items-center gap-1 text-[#8A8F9C] group-hover:text-white transition-colors">
                  <span>Creación RRSS ({formData.social.toCreate.length})</span>
                  <ChevronDown size={14} className={`transition-transform duration-300 ${showSocialDetails ? 'rotate-180' : ''}`} />
                </div>
                <span className="font-semibold text-tecno-purple">+ ${(formData.social.toCreate.length * SOCIAL_CREATION_PRICE).toLocaleString('es-CL')}</span>
              </div>

              {showSocialDetails && (
                <p className="text-[10px] text-[#6B7280] pl-2 leading-tight animate-in slide-in-from-top-1 fade-in duration-200">
                  {formData.social.toCreate.join(', ')}
                </p>
              )}
            </div>
          )}

          {formData.social.googleMaps && (
            <div className="flex justify-between text-sm">
              <span className="text-[#8A8F9C]">Google Maps / Business</span>
              <span className="font-semibold text-tecno-purple">+ $10.000</span>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-dashed border-white/10">
          <div className="flex justify-between items-baseline">
            <span className="font-bold text-lg">Total</span>
            <span className="text-2xl font-black text-white">${totalPrice.toLocaleString('es-CL')}</span>
          </div>
          <p className="text-[10px] text-[#6B7280] mt-2 italic">“El precio se construye según tus decisiones”</p>
        </div>
      </div>

      <div className="bg-black text-white rounded-2xl p-6 shadow-lg shadow-black/5">
        <h4 className="font-bold text-tecno-purple text-sm uppercase tracking-widest mb-3">¿Por qué TecnoVerse?</h4>
        <ul className="space-y-3">
          <li className="flex gap-2 text-xs">
            <svg className="w-4 h-4 text-tecno-purple shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
            <span>Entrega en tiempo record (72 hrs)</span>
          </li>
          <li className="flex gap-2 text-xs">
            <svg className="w-4 h-4 text-tecno-purple shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
            <span>Sin pagos mensuales abusivos</span>
          </li>
          <li className="flex gap-2 text-xs">
            <svg className="w-4 h-4 text-tecno-purple shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
            <span>Todo incluido desde el día 1</span>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
