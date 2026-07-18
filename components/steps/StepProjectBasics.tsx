import React from 'react';
import { WizardData } from '../../types';
import { Share2, Layout, CreditCard, Info, CheckCircle2, LayoutGrid, ShoppingBag, TrendingUp, ChevronLeft, ChevronRight, Zap, Gauge, Search } from 'lucide-react';

interface Props {
    data: WizardData;
    update: (updates: Partial<WizardData>) => void;
    onNext: () => void;
    onPrev: () => void;
    errors?: { [key: string]: string };
}

const StepProjectBasics: React.FC<Props> = ({ data, update, errors }) => {
    const referralSources = [
        'Facebook', 'Instagram', 'WhatsApp', 'TikTok',
        'Página Web', 'Google', 'Recomendación', 'Web de otro cliente'
    ];

    const PROJECTS: {
        id: WizardData['projectType'];
        name: string;
        price: number;
        description: string;
        features: string[];
        growth: string;
        results: string;
        speed: 'Rápida' | 'Media' | 'Sólida (Lenta)' | 'Muy Alto' | 'Máximo';
        strategy: 'Google Ads' | 'Meta Ads' | 'SEO Orgánico' | 'Mixto (Híbrido)' | 'Ambos (SEO + Ads)' | 'Ambos (SEO + Meta Ads)';
        badge?: string;
        color: string;
        icon: any;
    }[] = [
            {
                id: 'landing',
                name: 'Landing Page',
                price: 50000,
                description: 'Página enfocada en convertir visitas en clientes de forma rápida.',
                features: [
                    'Ideal para campañas específicas o servicios puntuales',
                    'Diseño optimizado para alta conversión',
                    'Carga rápida y enfoque 100% comercial',
                    'Integración con WhatsApp y formularios de contacto',
                    'Estructura estratégica con llamados a la acción (CTA)'
                ],
                growth: 'Enfoque total en publicidad pagada',
                results: 'Contactos y ventas inmediatas',
                speed: 'Rápida',
                strategy: 'Google Ads',
                badge: 'La más económica',
                color: 'tecno-purple',
                icon: Layout
            },
            {
                id: 'one_page',
                name: 'One Page',
                price: 70000,
                description: 'Sitio web de una sola página con estructura completa de negocio.',
                features: [
                    'Presentación profesional clara y ordenada',
                    'Secciones: servicios, empresa, contacto',
                    'Navegación fluida en formato scroll',
                    'Mejora la imagen y credibilidad'
                ],
                growth: 'Presencia básica con apoyo publicitario',
                results: 'Mayor confianza y consultas directas',
                speed: 'Media',
                strategy: 'Mixto (Híbrido)',
                color: 'tecno-lime',
                icon: Layout
            },
            {
                id: 'full_web_blog_admin',
                name: 'Web Completa + Blog Administrable',
                price: 150000,
                description: 'Sitio con sistema de contenido para posicionamiento.',
                features: [
                    'Publicación de artículos (SEO)',
                    'Generación de tráfico orgánico',
                    'Correo Corporativo incluido',
                    'Aumento de autoridad digital',
                    'Estrategia de contenido'
                ],
                growth: 'Crecimiento orgánico medio-alto y Meta Ads rápido',
                results: 'Dominio de nicho y captación inmediata de clientes',
                speed: 'Rápida',
                strategy: 'Ambos (SEO + Meta Ads)',
                badge: 'Recomendada',
                color: 'teal-600',
                icon: TrendingUp
            },
            {
                id: 'full_web_catalog_admin',
                name: 'Web Completa + Catálogo Administrable',
                price: 150000,
                description: 'Sitio con catálogo editable de productos o servicios.',
                features: [
                    'Gestión de productos independiente',
                    'Enfoque comercial',
                    'Correo Corporativo incluido',
                    'Escalable',
                    'Integración con contacto directo'
                ],
                growth: 'Ventas dinámicas con SEO y Ads',
                results: 'Flujo constante de interesados en productos',
                speed: 'Media',
                strategy: 'Mixto (Híbrido)',
                badge: 'Recomendada',
                color: 'pink-600',
                icon: ShoppingBag
            },
            {
                id: 'full_web_catalog_blog_admin',
                name: 'Web Completa + Catálogo + Blog Administrable',
                price: 260000,
                description: 'Solución integral para crecimiento profesional.',
                features: [
                    'SEO + ventas + contenido en un solo sistema',
                    'Estructura avanzada y estratégica',
                    'Correo Corporativo incluido',
                    'Alto nivel de escalabilidad',
                    'Preparada para crecimiento sostenido'
                ],
                growth: 'Estrategia 360: Contenido, SEO y Ads',
                results: 'Máximo alcance y autoridad en el mercado',
                speed: 'Muy Alto',
                strategy: 'Ambos (SEO + Ads)',
                badge: 'Solución Integral',
                color: 'rose-600',
                icon: LayoutGrid
            },
            {
                id: 'ecommerce_full_auto',
                name: 'E-commerce Full Automático',
                price: 320000,
                description: 'Tienda online con ventas automatizadas.',
                features: [
                    'Pagos integrados (Webpay, Flow, etc.)',
                    'Ventas 24/7 sin intervención',
                    'Correo Corporativo incluido',
                    'Gestión de pedidos automática',
                    'Sistema escalable'
                ],
                growth: 'Conversión directa y SEO de productos',
                results: 'Ventas en piloto automático y escalabilidad',
                speed: 'Máximo',
                strategy: 'Ambos (SEO + Ads)',
                badge: 'Máxima Potencia',
                color: 'emerald-600',
                icon: ShoppingBag
            }
        ];

    const handleProjectType = (type: WizardData['projectType']) => {
        if (!type) return;
        const project = PROJECTS.find(p => p.id === type);
        if (project) {
            update({ projectType: type, projectValue: project.price });
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-2">
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl md:text-3xl font-heading font-black text-white tracking-tight">
                    Conceptos Básicos del Proyecto
                </h2>
                <p className="font-sans text-[#8A8F9C] text-sm">
                    Ayúdanos a entender el origen y alcance de tu sitio web.
                </p>
            </div>

            <div className="space-y-6">
                {/* Referral Source */}
                <div className="group">
                    <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-3 group-focus-within:text-tecno-purple transition-colors">
                        <Share2 size={12} className="inline mr-1 mb-0.5" /> ¿Cómo llegaste a nosotros? <span className="text-tecno-purple ml-1">*</span>
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {referralSources.map((source) => (
                            <button
                                key={source}
                                onClick={() => update({ referralSource: source })}
                                className={`p-3 rounded-xl border-2 text-xs font-bold transition-all duration-200 ${data.referralSource === source
                                    ? 'border-tecno-purple bg-tecno-purple/5 text-white shadow-sm'
                                    : 'border-white/5 text-[#6B7280] hover:border-white/10 hover:bg-[#1D1B2E]'
                                    }`}
                            >
                                {source}
                            </button>
                        ))}
                    </div>
                    {errors?.referralSource && (
                        <p className="text-red-500 text-xs mt-2 font-bold ml-1">⚠️ {errors.referralSource}</p>
                    )}
                </div>

                {/* Project Type Slider */}
                <div className="space-y-4">
                {/* Project Type Grid (2 per line) */}
                <div className="space-y-4">
                    <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-1 group-focus-within:text-tecno-purple transition-colors">
                        <Layout size={12} className="inline mr-1 mb-0.5" /> Elige tu Plan <span className="text-tecno-purple ml-1">*</span>
                    </label>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {PROJECTS.map((project) => {
                            const isSelected = data.projectType === project.id;
                            const colorMap: Record<string, any> = {
                                'tecno-purple': { border: 'border-tecno-purple', bg: 'bg-tecno-purple', text: 'text-white', accent: 'text-tecno-purple' },
                                'tecno-lime': { border: 'border-tecno-lime', bg: 'bg-tecno-lime', text: 'text-black', accent: 'text-tecno-lime' },
                                'blue-500': { border: 'border-blue-500', bg: 'bg-blue-500', text: 'text-white', accent: 'text-blue-500' },
                                'black': { border: 'border-black', bg: 'bg-black', text: 'text-white', accent: 'text-white' },
                                'orange-500': { border: 'border-orange-500', bg: 'bg-orange-500', text: 'text-white', accent: 'text-orange-500' },
                                'purple-600': { border: 'border-purple-600', bg: 'bg-purple-600', text: 'text-white', accent: 'text-purple-600' },
                                'indigo-600': { border: 'border-indigo-600', bg: 'bg-indigo-600', text: 'text-white', accent: 'text-indigo-600' },
                                'teal-600': { border: 'border-teal-600', bg: 'bg-teal-600', text: 'text-white', accent: 'text-teal-600' },
                                'pink-600': { border: 'border-pink-600', bg: 'bg-pink-600', text: 'text-white', accent: 'text-pink-600' },
                                'rose-600': { border: 'border-rose-600', bg: 'bg-rose-600', text: 'text-white', accent: 'text-rose-600' },
                                'emerald-600': { border: 'border-emerald-600', bg: 'bg-emerald-600', text: 'text-white', accent: 'text-emerald-600' },
                            };
                            const colors = colorMap[project.color] || colorMap['tecno-purple'];

                            return (
                                <button
                                    key={project.id}
                                    onClick={() => handleProjectType(project.id)}
                                    className={`p-6 pt-10 rounded-2xl border-2 text-left transition-all duration-300 relative overflow-hidden flex flex-col min-h-[480px] ${isSelected
                                        ? `${colors.border} bg-[#13121F] shadow-2xl`
                                        : 'border-white/5 bg-[#1D1B2E]/50 hover:border-white/10 hover:bg-[#27253D]/50'
                                        }`}
                                >
                                    {project.badge && (
                                        <div className="absolute top-0 left-0">
                                            <div className={`${colors.bg} ${colors.text} text-[9px] font-black px-3 py-1 rounded-br-xl uppercase tracking-widest shadow-sm`}>
                                                {project.badge}
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`p-3 rounded-xl ${isSelected ? `${colors.bg} ${colors.text}` : 'bg-[#13121F] shadow-sm text-[#6B7280]'}`}>
                                            <project.icon size={28} />
                                        </div>
                                        <div className="text-right">
                                            <span className="block text-[9px] font-black text-[#6B7280] uppercase tracking-widest leading-none mb-1">Inversión única</span>
                                            <span className="text-2xl font-black text-white tracking-tighter">${project.price.toLocaleString('es-CL')}</span>
                                            <div className="flex items-center justify-end gap-1 mt-0.5">
                                                <div className={`w-1.5 h-1.5 rounded-full ${colors.bg}`}></div>
                                                <span className={`text-[9px] font-bold ${colors.accent} uppercase tracking-tighter`}>Todo incluido</span>
                                            </div>
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-black text-white mb-1.5 tracking-tight">{project.name}</h3>
                                    <p className="text-[11px] text-[#8A8F9C] leading-relaxed mb-6">
                                        {project.description}
                                    </p>

                                    <div className="space-y-6 flex-grow">
                                        <div className="space-y-2">
                                            <span className="text-[9px] font-black text-[#6B7280] uppercase tracking-widest block mb-1">Lo que incluye:</span>
                                            <ul className="space-y-1.5">
                                                {project.features.map((feat) => (
                                                    <li key={feat} className="flex items-start gap-2 text-[11px] font-bold text-[#D1D5DB]">
                                                        <CheckCircle2 size={14} className={colors.accent} />
                                                        <span className="leading-tight">{feat}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="p-4 bg-[#1D1B2E] rounded-2xl border border-white/5 space-y-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-[9px] font-black text-[#6B7280] uppercase tracking-widest block">Potencial:</span>
                                                <div className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-tighter ${
                                                    project.speed === 'Máximo' || project.speed === 'Muy Alto' ? 'bg-emerald-100 text-emerald-700' : 
                                                    project.speed === 'Rápida' ? 'bg-emerald-50 text-emerald-600' : 
                                                    project.speed === 'Media' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                                                    {project.speed}
                                                </div>
                                            </div>

                                            <div className="space-y-2.5">
                                                <div className="flex items-center gap-2.5">
                                                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${project.strategy.includes('Ads') ? 'bg-orange-100 text-orange-600' : project.strategy.includes('SEO') ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                                                        {project.strategy.includes('Ads') ? <Zap size={12} /> : project.strategy.includes('SEO') ? <Search size={12} /> : <TrendingUp size={12} />}
                                                    </div>
                                                    <div>
                                                        <span className="text-[8px] font-black text-[#6B7280] uppercase block leading-none">Estrategia</span>
                                                        <span className="text-[10px] font-bold text-[#D1D5DB]">{project.strategy}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-7 h-7 rounded-lg bg-[#13121F] shadow-sm border border-white/5 flex items-center justify-center text-[#9CA3AF]">
                                                        <Gauge size={12} />
                                                    </div>
                                                    <div>
                                                        <span className="text-[8px] font-black text-[#6B7280] uppercase block leading-none">Resultado</span>
                                                        <span className="text-[10px] font-bold text-[#D1D5DB] line-clamp-1">{project.results}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className={`mt-6 py-3 px-4 rounded-xl text-center font-black uppercase tracking-widest text-[10px] transition-all duration-300 ${isSelected
                                        ? `${colors.bg} ${colors.text} shadow-lg shadow-black/5`
                                        : 'bg-black text-white hover:bg-gray-800'
                                        }`}>
                                        {isSelected ? 'Plan Seleccionado' : 'Seleccionar Plan'}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                    {errors?.projectType && (
                        <p className="text-red-500 text-xs mt-2 font-bold ml-1 text-center">⚠️ {errors.projectType}</p>
                    )}
                </div>

                {/* Diferencias de Estructura box */}
                <div className="bg-[#13121F] border border-white/5 p-8 rounded-3xl shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-black rounded-lg">
                            <Info className="text-white" size={20} />
                        </div>
                        <h4 className="text-sm font-black text-white uppercase tracking-widest">Guía Rápida de Selección</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-3 p-4 rounded-2xl bg-[#1D1B2E] border border-white/5">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 bg-tecno-purple rounded-full shadow-sm shadow-tecno-purple/50"></span>
                                <p className="font-black text-white text-xs uppercase tracking-tight">Landing Page</p>
                            </div>
                            <p className="text-[11px] text-[#8A8F9C] leading-relaxed font-medium">
                                Una sola página enfocada 100% en ventas rápidas. Ideal para campañas de publicidad (Ads) y servicios específicos.
                            </p>
                        </div>

                        <div className="space-y-3 p-4 rounded-2xl bg-[#1D1B2E] border border-white/5">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 bg-tecno-lime rounded-full shadow-sm shadow-tecno-lime/50"></span>
                                <p className="font-black text-white text-xs uppercase tracking-tight">One Page</p>
                            </div>
                            <p className="text-[11px] text-[#8A8F9C] leading-relaxed font-medium">
                                Todo tu negocio en una sola sección continua. Ofrece una navegación fluida y profesional sin complicaciones.
                            </p>
                        </div>

                        <div className="space-y-3 p-4 rounded-2xl bg-[#1D1B2E] border border-white/5">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 bg-black rounded-full shadow-sm shadow-black/50"></span>
                                <p className="font-black text-white text-xs uppercase tracking-tight">Web Completa</p>
                            </div>
                            <p className="text-[11px] text-[#8A8F9C] leading-relaxed font-medium">
                                Múltiples páginas (Inicio, Nosotros, Servicios). Es la base para construir autoridad y aparecer en Google (SEO).
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StepProjectBasics;
