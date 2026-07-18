import React, { useState, useEffect } from 'react';
import {
    Layout,
    Cloud,
    Globe,
    Lock,
    Share2,
    MessageCircle,
    Smartphone,
    Search,
    LifeBuoy,
    ShieldCheck,
    CheckCircle,
    X,
    ChevronRight
} from 'lucide-react';
import Tooltip from '../UI/Tooltip';

interface Props {
    onNext: () => void;
    onPrev: () => void;
}

const StepBenefits: React.FC<Props> = ({ onNext, onPrev }) => {
    const [selectedBenefit, setSelectedBenefit] = useState<any>(null);

    const benefits = [
        {
            icon: <Layout size={24} />,
            title: "Landing Page Pro",
            details: "Las webs muy grandes suelen ser lentas, extensas y difíciles de recorrer.\nLas landing pages muy cortas venden rápido, pero muchas veces no generan suficiente confianza.\n\nLanding Page Pro combina lo mejor de ambas:\nuna estructura clara y breve, pero con el contenido justo para explicar, persuadir y vender.\n\nFunciona como tu vendedor digital 24/7, guiando al usuario paso a paso sin saturarlo de información.\nDiseño persuasivo, carga rápida y enfoque total en conversión.",
            color: "text-blue-500",
            bg: "bg-blue-50"
        },
        {
            icon: <Cloud size={24} />,
            title: "Hosting: Cloud",
            details: "El hosting tradicional puede volverse lento o caerse cuando hay muchas visitas, porque todo depende de un solo servidor.\n\nEl hosting cloud funciona distinto:\ntu sitio se aloja en una infraestructura en la nube, donde varios servidores trabajan juntos para entregar la web más rápido y sin interrupciones.\n\nResultado:\n\nCarga rápida en cualquier parte del mundo\n\nAlta estabilidad incluso con miles de visitas\n\nCaché avanzada y respaldos automáticos\n\nTodo sin pagos mensuales.\nIncluido gratis de por vida con tu proyecto.",
            color: "text-orange-500",
            bg: "bg-orange-50"
        },
        {
            icon: <Globe size={24} />,
            title: "Tu Dominio Propio",
            details: "Tu dominio es la base de tu presencia online: es lo que las personas escriben para encontrarte.\n\nTe regalamos la inscripción anual de dominios modernos como .site, .store o .shop, listos para usar y asociados a tu marca.\n\n¿Quieres un .CL o .COM?\nNo hay problema. Nosotros gestionamos la compra, configuración y conexión con tu web, sin cobros ocultos ni comisiones adicionales.",
            color: "text-purple-500",
            bg: "bg-purple-50"
        },
        {
            icon: <Lock size={24} />,
            title: "Certificado SSL",
            details: "El candado verde que aparece en tu web no es solo un símbolo: es seguridad real.\n\nEl certificado SSL cifra la información de tus clientes, protegiendo datos sensibles y evitando advertencias de “sitio no seguro”.\nGoogle prioriza los sitios con HTTPS, lo que mejora tu visibilidad y credibilidad online.\n\nTu sitio se ve profesional, seguro y confiable desde el primer segundo.",
            color: "text-green-500",
            bg: "bg-green-50"
        },
        {
            icon: <Share2 size={24} />,
            title: "Redes Integradas",
            details: "Tu web es la base de tu presencia digital, y tus redes sociales la amplifican.\n\nIntegramos accesos directos a Instagram, Facebook, LinkedIn y TikTok, permitiendo que cada visita a tu sitio se transforme en un nuevo seguidor o contacto.\n\nUna experiencia conectada, profesional y enfocada en crecimiento.",
            color: "text-pink-500",
            bg: "bg-pink-50"
        },
        {
            icon: <MessageCircle size={24} />,
            title: "WhatsApp Flotante",
            details: "La vía más rápida de contacto y ventas.\n\nUn botón de WhatsApp visible en todo momento permite que tus clientes te escriban al instante, desde cualquier página y con un solo clic.\n\nMenos fricción, más conversaciones y más oportunidades de venta.",
            color: "text-green-600",
            bg: "bg-green-50"
        },
        {
            icon: <Smartphone size={24} />,
            title: "Diseño Responsivo",
            details: "No importa desde dónde te visiten, tu web siempre se verá bien.\n\nTu sitio se ajusta automáticamente a celulares, tablets y computadores, ofreciendo una navegación clara, rápida y sin fricción.\n\nDiseñado pensando primero en el usuario móvil, donde hoy se generan la mayoría de las visitas y contactos.",
            color: "text-indigo-500",
            bg: "bg-indigo-50"
        },
        {
            icon: <Search size={24} />,
            title: "SEO Básico",
            details: "El SEO comienza desde la base.\n\nConfiguramos los elementos esenciales para que Google pueda rastrear, entender e indexar tu sitio de forma correcta: títulos, metadatos y estructura básica de palabras clave.\n\nNo es posicionamiento avanzado, es el punto de partida necesario para que tu web pueda aparecer en Google.",
            color: "text-yellow-500",
            bg: "bg-yellow-50"
        },
        {
            icon: <LifeBuoy size={24} />,
            title: "Soporte Post-Venta",
            details: "Tu web sigue funcionando, y nosotros seguimos contigo.\n\nOfrecemos soporte técnico prioritario por WhatsApp o Email, para ayudarte con consultas, ajustes básicos o incidencias técnicas.\n\nTranquilidad y respaldo cuando lo necesites.",
            color: "text-cyan-500",
            bg: "bg-cyan-50"
        },
        {
            icon: <ShieldCheck size={24} />,
            title: "Garantía Total",
            details: "Tú tienes el control.\n\nPrimero revisas y apruebas tu sitio.\nLuego se publica.\nY recién ahí realizas el pago final.\n\nAsí trabajamos: sin riesgos y con total confianza.",
            color: "text-emerald-500",
            bg: "bg-emerald-50"
        }
    ];

    useEffect(() => {
        if (selectedBenefit) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedBenefit]);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10 relative">

            {/* Modal Overlay */}
            {selectedBenefit && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
                        onClick={() => setSelectedBenefit(null)}
                    ></div>
                    <div className="relative bg-[#13121F] rounded-3xl shadow-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300 border border-white/5 flex flex-col">
                        <button
                            onClick={() => setSelectedBenefit(null)}
                            className="absolute top-4 right-4 bg-[#27253D] hover:bg-gray-200 text-[#8A8F9C] hover:text-white rounded-full p-2 transition-colors z-10"
                        >
                            <X size={20} />
                        </button>

                        <div className={`shrink-0 w-16 h-16 rounded-2xl ${selectedBenefit.bg} ${selectedBenefit.color} flex items-center justify-center mb-6 shadow-sm`}>
                            {/* Clonamos el icono para hacerlo más grande */}
                            {React.cloneElement(selectedBenefit.icon, { size: 32 })}
                        </div>

                        <h3 className="text-2xl font-black text-white mb-3 leading-tight shrink-0">
                            {selectedBenefit.title}
                        </h3>

                        <div className="overflow-y-auto pr-2">
                            <p className="text-[#9CA3AF] text-lg leading-relaxed whitespace-pre-line">
                                {selectedBenefit.details}
                            </p>
                        </div>

                        <button
                            onClick={() => setSelectedBenefit(null)}
                            className="w-full mt-8 bg-black text-white py-3.5 rounded-xl font-bold uppercase tracking-wide hover:bg-gray-900 transition-all shadow-lg shadow-black/20 shrink-0"
                        >
                            Entendido
                        </button>
                    </div>
                </div>
            )}

            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-center md:text-left">
                    <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                        ¿Qué incluye la promoción?
                    </h2>
                    <p className="text-[#8A8F9C] mt-2 font-medium">Todo esto te llevas con el Pago Único de $50.000</p>
                </div>
                <div className="bg-black text-[#FFD700] px-6 py-2 rounded-full font-black text-xl shadow-lg transform rotate-2">
                    Todo x $50.000
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((item, idx) => (
                    <div
                        key={idx}
                        onClick={() => setSelectedBenefit(item)}
                        className="flex items-center gap-4 p-5 rounded-2xl border border-white/5 hover:border-tecno-purple/50 hover:shadow-xl transition-all bg-[#13121F] group hover:-translate-y-1 cursor-pointer relative overflow-hidden"
                    >
                        <div className={`shrink-0 w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                            {item.icon}
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-white text-lg flex items-center justify-between gap-2">
                                <span className="flex items-center gap-2">
                                    {item.title}
                                    <CheckCircle size={14} className="text-tecno-purple" fill="black" />
                                </span>
                                <ChevronRight size={16} className="text-gray-300 group-hover:text-tecno-purple transition-colors" />
                            </h4>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-[#1D1B2E] rounded-2xl p-6 border border-white/5 text-center">
                <p className="text-sm text-[#9CA3AF] italic whitespace-pre-line leading-relaxed">
                    Inviertes una sola vez en el desarrollo de tu web.
                    {'\n\n'}
                    El hosting queda incluido sin pagos mensuales.
                    {'\n'}
                    El dominio es tuyo y se renueva anualmente; solo pagas su renovación, y si lo deseas, nosotros gestionamos todo el proceso sin cobrarte extra.
                    {'\n\n'}
                    <span className="font-bold text-white">Así de simple. Así trabajamos.</span>
                </p>
            </div>

            {/* Navigation Buttons */}
            {/* Navigation Buttons */}


        </div>
    );
};

export default StepBenefits;
