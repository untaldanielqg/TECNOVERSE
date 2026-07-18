import React from 'react';
import { ExternalLink, Layout, Smartphone, Users, ChevronRight, Globe, Box, Facebook, Zap, CheckCircle2 } from 'lucide-react';

interface Props {
    onNext: () => void;
    onPrev: () => void;
}

const StepPortfolio: React.FC<Props> = ({ onNext, onPrev }) => {

    const deliveredProjects = [
        {
            name: 'TZ Taller Automotriz',
            type: 'Mecánica Automotriz',
            image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800',
            logo: '/logo-taller-tz.png',
            url: 'https://www.tztallerautomotriz.site/',
            description: 'Sitio ultra rápido diseñado para convertir consultas en clientes. Optimizamos su presencia digital con una estructura enfocada en la confianza y velocidad de respuesta.',
            highlights: ['Creación de Logo', 'Creación de Facebook + Ads', 'Página Web Ultra Rápida'],
            achievements: [
                'Creamos su logo profesional',
                'Diseñamos una página web ultra rápida, enfocada en conversiones',
                'Creamos su página de Facebook',
                'Lanzamos campañas de Meta Ads para atraer clientes reales'
            ],
            socials: {
                facebook: 'https://www.facebook.com/tztallerautomotriz'
            }
        }
    ];

    const webPageDemos = [
        {
            name: 'JYG Construcción',
            category: 'Construcción Civil',
            image: 'https://images.unsplash.com/photo-1541888941255-081b746dfbac?auto=format&fit=crop&q=80&w=800',
            logo: '/logo-jyg-construccion.png',
            url: 'https://jygconstruccion.vercel.app/'
        },
        {
            name: 'Saunders',
            category: 'Construcción y Frío',
            image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800',
            logo: '/logo-saunders.png',
            url: 'https://saunders.vercel.app/'
        },
    ];

    const webApps = [
        {
            name: 'Neo Sushi',
            description: 'Sistema de pedidos inteligentes con gestión de cocina en tiempo real.',
            image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=600',
            badge: 'APP WEB PRO',
            url: 'https://www.neosushi.shop/'
        },
        {
            name: 'Barbería Pro',
            description: 'Plataforma de reservas online con control de agenda y pagos.',
            image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=600',
            badge: 'SISTEMA DE GESTIÓN',
            comingSoon: true
        }
    ];

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-500 pb-10">
            <div className="space-y-2">
                <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                    Mis Trabajos y <span className="text-tecno-purple">Casos de Éxito</span>
                </h2>
                <p className="text-[#8A8F9C] max-w-2xl text-sm md:text-base">
                    Explora los proyectos que hemos desarrollado y la calidad que entregamos a cada uno de nuestros clientes.
                </p>
            </div>


            {/* 2. Proyectos Entregados */}
            <section className="space-y-6">
                <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="text-tecno-purple" size={20} />
                    <h3 className="font-bold text-[#E5E7EB] uppercase tracking-widest text-xs">Proyectos Entregados</h3>
                </div>
                <div className="grid grid-cols-1 gap-10">
                    {deliveredProjects.map((project, i) => (
                        <a
                            key={i}
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative rounded-3xl overflow-hidden bg-[#13121F] border border-white/5 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 flex flex-col md:flex-row items-stretch md:items-center p-6 gap-6 w-full"
                        >
                            {/* Contextual Background Image (Subtle) */}
                            <div className="absolute inset-0 z-0">
                                <img
                                    src={project.image}
                                    alt=""
                                    className="w-full h-full object-cover opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/40" />
                            </div>

                            {/* Logo Column */}
                            <div className="w-full md:w-64 h-64 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center p-8 shrink-0 relative z-10 group-hover:bg-[#13121F] transition-colors">
                                <img
                                    src={project.logo}
                                    alt={project.name}
                                    className="w-full h-full object-contain transition-all duration-700 group-hover:scale-110 drop-shadow-sm"
                                />
                            </div>

                            {/* Info Column */}
                            <div className="flex-1 relative z-10 flex flex-col justify-center">
                                <div className="flex flex-wrap items-center gap-3 mb-4">
                                    <div className="inline-flex items-center justify-center px-4 py-1.5 bg-tecno-purple/10 rounded-full">
                                        <span className="text-[11px] text-tecno-purple font-black uppercase tracking-widest leading-none">{project.type}</span>
                                    </div>
                                    {project.highlights?.includes('Página Web Ultra Rápida') && (
                                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-full border border-green-100">
                                            <Zap size={12} className="fill-green-700" />
                                            <span className="text-[10px] font-bold uppercase tracking-wide">Ultra Rápido</span>
                                        </div>
                                    )}
                                </div>

                                <h4 className="text-zinc-900 font-black text-3xl md:text-5xl tracking-tight mb-4 leading-tight">{project.name}</h4>

                                {project.achievements ? (
                                    <ul className="space-y-1.5 mb-6">
                                        {project.achievements.map((item, idx) => (
                                            <li key={idx} className="text-[#9CA3AF] text-sm font-medium flex items-start gap-2">
                                                <span className="text-[10px] items-center justify-center flex w-5 h-5 rounded-full bg-tecno-purple/10 text-tecno-purple font-black shrink-0 mt-0.5">{idx + 1}</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <>
                                        {project.description && (
                                            <p className="text-[#9CA3AF] text-base md:text-lg mb-6 leading-relaxed max-w-2xl">
                                                {project.description}
                                            </p>
                                        )}

                                        {project.highlights && (
                                            <div className="flex flex-wrap gap-2 mb-8">
                                                {project.highlights.filter(h => !h.includes('Ultra Rápida')).map((tag, idx) => (
                                                    <span key={idx} className="inline-flex items-center px-3 py-1 bg-zinc-100 text-zinc-600 rounded-lg text-xs font-bold uppercase tracking-wider">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                )}

                                <div className="flex flex-wrap items-center gap-2 md:gap-4">
                                    <div className="flex items-center gap-2 md:gap-3 text-tecno-purple font-black text-xs md:text-lg group/btn bg-tecno-purple/5 px-4 py-2 md:px-6 md:py-3 rounded-full hover:bg-tecno-purple hover:text-white transition-all whitespace-nowrap">
                                        <span className="uppercase tracking-tight">Visitar Sitio Web</span>
                                        <ExternalLink size={16} className="md:w-5 md:h-5" />
                                    </div>

                                    {project.socials?.facebook && (
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                window.open(project.socials.facebook, '_blank');
                                            }}
                                            className="p-2 md:p-3 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all hover:scale-110"
                                            title="Ver en Facebook"
                                        >
                                            <Facebook size={16} className="md:w-6 md:h-6" />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Decorative background element */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-tecno-purple/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-tecno-purple/10 transition-colors z-0" />
                        </a>
                    ))}
                </div>
            </section>

            {/* 3. Demos de Páginas Web */}
            <section className="space-y-6">
                <div className="flex items-center gap-2 mb-4">
                    <Globe className="text-tecno-purple" size={20} />
                    <h3 className="font-bold text-[#E5E7EB] uppercase tracking-widest text-xs">Páginas en proceso de mejoras y construcción</h3>
                </div>
                <div className="grid grid-cols-1 gap-6">
                    {webPageDemos.map((demo, i) => (
                        <div key={i} className="group flex flex-row items-center gap-6 p-6 rounded-3xl bg-[#13121F] border border-white/5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            {/* Logo Column */}
                            <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center p-5 group-hover:bg-[#13121F] transition-colors relative shrink-0 overflow-hidden">
                                <div className="absolute inset-0 bg-tecno-purple/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <img src={demo.logo} alt={demo.name} className="w-full h-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-110" />
                            </div>

                            {/* Info Column */}
                            <div className="flex-1 flex flex-col justify-center">
                                <div className="mb-2">
                                    <span className="text-[9px] font-black text-tecno-purple bg-tecno-purple/10 px-2 py-0.5 rounded-full uppercase tracking-widest">{demo.category}</span>
                                </div>
                                <h4 className="font-black text-zinc-900 text-lg md:text-xl mb-3">{demo.name}</h4>
                                {demo.url ? (
                                    <a
                                        href={demo.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-tecno-purple text-xs font-black flex items-center gap-2 hover:translate-x-1 transition-transform group/link w-fit"
                                    >
                                        Ver Sitio <div className="p-1.5 rounded-full bg-tecno-purple/10 group-hover/link:bg-tecno-purple group-hover/link:text-white transition-colors"><ExternalLink size={12} className="group-hover/link:animate-bounce-x" /></div>
                                    </a>
                                ) : (
                                    <div className="text-zinc-400 text-xs font-bold flex items-center gap-2 italic">
                                        <div className="w-2 h-2 rounded-full bg-zinc-300 animate-pulse" />
                                        En construcción
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Aplicaciones Web: Neo Sushi y Barbería Pro */}
            <section className="space-y-6">
                <div className="flex items-center gap-2 mb-4">
                    <Box className="text-tecno-purple" size={20} />
                    <h3 className="font-bold text-[#E5E7EB] uppercase tracking-widest text-xs">Sistemas y Aplicaciones Web</h3>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {webApps.map((app, i) => (
                        <div key={i} className="relative rounded-3xl overflow-hidden bg-black text-white group aspect-[4/5] md:aspect-video isolate">
                            <img src={app.image} alt={app.name} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700 blur-[2px] group-hover:blur-0" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20 p-5 flex flex-col justify-end group-hover:from-black group-hover:via-black/70 group-hover:to-black/30 transition-all">
                                <div className="mb-2">
                                    <span className="bg-tecno-purple text-white text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                                        {app.badge}
                                    </span>
                                </div>
                                <h4 className="text-xl md:text-2xl font-black mb-1.5 leading-tight">{app.name}</h4>
                                <p className="text-gray-300 text-[11px] leading-relaxed mb-4 font-medium max-w-sm line-clamp-3">
                                    {app.description}
                                </p>
                                <div className="flex gap-4">
                                    {app.comingSoon ? (
                                        <button disabled className="bg-zinc-800 text-zinc-400 font-bold px-4 py-1.5 rounded-full text-[10px] cursor-not-allowed flex items-center gap-1.5 border border-zinc-700/50">
                                            Próximamente... <Smartphone size={12} className="opacity-50" />
                                        </button>
                                    ) : (
                                        <a
                                            href={app.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bg-[#13121F] text-white font-bold px-4 py-1.5 rounded-full text-[10px] hover:bg-tecno-purple transition-colors flex items-center gap-1.5"
                                        >
                                            Probar ahora <Smartphone size={12} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section >

        </div >
    );
};


export default StepPortfolio;
