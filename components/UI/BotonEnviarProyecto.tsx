import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { WizardData } from '../../types';
import { Send, CheckCircle2, Loader2, Receipt } from 'lucide-react';
import {
    DOMAIN_PRICES,
    LOGO_CUSTOM_PRICE,
    SOCIAL_CREATION_PRICE,
    GOOGLE_MAPS_PRICE,
    EMAIL_PRICES
} from '../../constants';

interface Props {
    datosWizard: WizardData;
    totalPrice?: number;
}

const BotonEnviarProyecto: React.FC<Props> = ({ datosWizard, totalPrice }) => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const formatMessage = (data: WizardData) => {
        let message = `🚀 *NUEVO PROYECTO - ${data.businessName || 'Sin Nombre'}*\n`;
        message += `📅 Fecha: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}\n`;
        message += `--------------------------------------------------\n\n`;

        // RESUMEN DE INVERSIÓN (Carrito de Compra)
        message += `💰 *RESUMEN DE INVERSIÓN (Carrito)*\n`;
        const projectTypeNames: Record<string, string> = {
            'landing': 'Landing Page',
            'one_page': 'One Page',
            'full_web_blog_admin': 'Web Completa + Blog Administrable',
            'full_web_catalog_admin': 'Web Completa + Catálogo Administrable',
            'full_web_catalog_blog_admin': 'Web Completa + Catálogo + Blog Administrable',
            'ecommerce_full_auto': 'E-commerce Full Automático'
        };

        if (data.projectType) {
            message += `- Plan: ${projectTypeNames[data.projectType] || data.projectType} ($${(data.projectValue || 0).toLocaleString('es-CL')})\n`;
        }

        if (data.domain.type === 'suggested' && data.domain.extension) {
            const domainPrice = DOMAIN_PRICES[data.domain.extension] || 0;
            if (domainPrice > 0) {
                message += `- Extra Dominio (${data.domain.extension}): $${domainPrice.toLocaleString('es-CL')}\n`;
            }
        }

        if (data.email.wantEmail && data.email.provider) {
            const emailPrice = EMAIL_PRICES[data.email.provider]?.setup || 0;
            message += `- Email (${data.email.provider}): $${emailPrice.toLocaleString('es-CL')}\n`;
        }

        if (data.logo.type === 'custom_paid') {
            message += `- Logo Premium: $${LOGO_CUSTOM_PRICE.toLocaleString('es-CL')}\n`;
        }

        if (data.social.toCreate.length > 0) {
            const socialPrice = data.social.toCreate.length * SOCIAL_CREATION_PRICE;
            message += `- Pack RRSS (${data.social.toCreate.length}): $${socialPrice.toLocaleString('es-CL')}\n`;
        }

        if (data.social.googleMaps) {
            message += `- Google Maps: $${GOOGLE_MAPS_PRICE.toLocaleString('es-CL')}\n`;
        }

        message += `\n*TOTAL INVERSIÓN: $${(totalPrice || 0).toLocaleString('es-CL')}*\n`;
        message += `(Este es el monto exacto que se le mostró al cliente)\n`;
        message += `--------------------------------------------------\n\n`;

        // P2: INFORMACIÓN CLIENTE (StepClientInfo)
        message += `👤 *PÁGINA 2: INFORMACIÓN DEL CLIENTE*\n`;
        message += `Nombre: ${data.clientFirstName || ''} ${data.clientLastName || ''}\n`;
        message += `Fecha Nacimiento: ${data.clientBirthDate || 'No especificado'}\n`;
        message += `Teléfono: ${data.clientPhone || 'No especificado'}\n`;
        message += `Email: ${data.clientEmail || 'No especificado'}\n`;
        message += `\n`;

        // P3: CONCEPTOS BÁSICOS (StepProjectBasics)
        message += `💡 *PÁGINA 3: CONCEPTOS BÁSICOS*\n`;
        message += `Origen: ${data.referralSource || 'No especificado'}\n`;
        message += `Tipo Proyecto: ${projectTypeNames[data.projectType || ''] || 'No especificado'}\n`;
        message += `Inversión Base: $${(data.projectValue || 0).toLocaleString('es-CL')}\n`;
        message += `\n`;

        // P4: IDENTIDAD (Step3Identity)
        message += `📍 *PÁGINA 4: IDENTIDAD DEL NEGOCIO*\n`;
        if (data.alreadyHasInfo[4]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            message += `Nombre: ${data.businessName || 'No especificado'}\n`;
            if (data.slogan) message += `Slogan: ${data.slogan}\n`;
            message += `Razón Social: ${data.legalName || 'No especificada'}\n`;
            const registrationMap: Record<string, string> = {
                'yes': 'Sí, registrada',
                'in_process': 'En trámite',
                'no': 'Aún no'
            };
            message += `Estado Registro: ${registrationMap[data.isRegistered] || 'No especificado'}\n`;
        }
        message += `\n`;

        // P5: DOMINIO (Step4Domain)
        message += `🌐 *PÁGINA 5: DOMINIO WEB*\n`;
        if (data.alreadyHasInfo[5]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            if (data.domain) {
                message += `Tipo: ${data.domain.type === 'already_have' ? 'Ya tiene' : 'Necesita sugerencia'}\n`;
                if (data.domain.extension) message += `Extensión: ${data.domain.extension}\n`;
                if (data.domain.customDomain) message += `Dominio indicado: ${data.domain.customDomain}\n`;
            } else {
                message += `No especificado\n`;
            }
        }
        message += `\n`;

        // P6: CORREO (Step5Email)
        message += `✉️ *PÁGINA 6: CORREO CORPORATIVO*\n`;
        if (data.email) {
            message += `¿Quiere correo?: ${data.email.wantEmail ? 'SÍ' : 'NO'}\n`;
            if (data.email.wantEmail) {
                message += `Proveedor: ${data.email.provider === 'zoho' ? 'Zoho' : 'Gmail'}\n`;
                if (data.email.name) message += `Usuario deseado: ${data.email.name}@...\n`;
            }
        }
        message += `\n`;

        // P7: LOGO (Step6Logo)
        message += `🎨 *PÁGINA 7: LOGO*\n`;
        if (data.alreadyHasInfo[6]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            if (data.logo) {
                const logoTypeMap: Record<string, string> = {
                    'have': 'Ya tiene',
                    'none_free': 'Gratis (Solo texto)',
                    'custom_paid': 'Diseño Premium (Pago)'
                };
                message += `Estado: ${logoTypeMap[data.logo.type] || data.logo.type}\n`;
                if (data.logo.type === 'have' && data.logo.quality) {
                    message += `Formato: ${data.logo.quality === 'high' ? 'Alta Calidad / Vector (.AI, .SVG, PNG HD)' : 'Baja Calidad / Imagen (JPG, Word, Foto)'}\n`;
                }
                if (data.logo.description) message += `Descripción: ${data.logo.description}\n`;
            }
        }
        message += `\n`;

        // P8: COLORES (Step6bColors)
        message += `🌈 *PÁGINA 8: COLORES Y MARCA*\n`;
        if (data.alreadyHasInfo[7]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            if (data.colors) {
                const colorTypeMap: Record<string, string> = {
                    'have': 'Ya tiene definidos',
                    'from_logo': 'Basado en el logo',
                    'designer_proposal': 'Propuesta del diseñador'
                };
                message += `Preferencia: ${colorTypeMap[data.colors.type] || data.colors.type}\n`;
                if (data.colors.palette && data.colors.palette.some(c => c)) {
                    message += `Paleta: ${data.colors.palette.filter(Boolean).join(', ')}\n`;
                }
            }
        }
        message += `\n`;

        // P9: CONTACTO (Step7Contact)
        message += `📞 *PÁGINA 9: CONTACTO*\n`;
        if (data.alreadyHasInfo[8]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            message += `Email: ${data.contact.email}\n`;
            message += `Teléfono: ${data.contact.phone || 'No'}\n`;
            message += `WhatsApp: ${data.contact.whatsapp || 'No'}\n`;
            if (data.contact.extras && data.contact.extras.length > 0) {
                data.contact.extras.forEach(c => {
                    if (c.value) message += `- ${c.type}: ${c.value}\n`;
                });
            }
        }
        message += `\n`;

        // P10: UBICACIÓN (Step8Location)
        message += `🗺️ *PÁGINA 10: UBICACIÓN*\n`;
        if (data.alreadyHasInfo[9]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            if (data.location) {
                message += `Modalidad: ${Array.isArray(data.location.type) ? data.location.type.join(', ') : 'No esp.'}\n`;
                message += `Cobertura: ${data.location.coverage}\n`;
                if (data.location.address) message += `Dirección: ${data.location.address}\n`;
                if (data.location.commune) message += `Comuna: ${data.location.commune}\n`;
                if (data.location.city) message += `Ciudad: ${data.location.city}\n`;
                if (data.location.region) message += `Región: ${data.location.region}\n`;
                message += `Mostrar en web: ${data.location.showAddress ? 'SÍ' : 'NO'}\n`;
            }
        }
        message += `\n`;

        // P11: HORARIOS (Step9BusinessHours)
        message += `⏱️ *PÁGINA 11: HORARIOS DE ATENCIÓN*\n`;
        if (data.alreadyHasInfo[10]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            if (data.businessHours && data.businessHours.length > 0) {
                data.businessHours.forEach(h => {
                    if (h.isOpen) {
                        message += `- ${h.day}: ${h.is24Hours ? '24 Horas' : `${h.openTime} - ${h.closeTime}`}\n`;
                    } else {
                        message += `- ${h.day}: Cerrado\n`;
                    }
                });
            } else {
                message += `Sin horarios definidos\n`;
            }
        }
        message += `\n`;

        // P12: REDES SOCIALES (Step9Social)
        message += `📱 *PÁGINA 12: REDES SOCIALES*\n`;
        if (data.alreadyHasInfo[11]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            if (data.social.existing && data.social.existing.length > 0) {
                message += `Existentes:\n`;
                data.social.existing.filter(s => s.url).forEach(s => message += `- ${s.platform}: ${s.url}\n`);
            } else {
                message += `Existentes: Ninguna\n`;
            }
            if (data.social.toCreate && data.social.toCreate.length > 0) {
                message += `Crear nuevas (+$10.000 c/u): ${data.social.toCreate.join(', ')}\n`;
            }
            message += `Google Maps: ${data.social.googleMaps ? 'SÍ' : 'NO'}\n`;
        }
        message += `\n`;

        // P13: GESTIÓN DE REDES (Step10SocialManagement)
        message += `📈 *PÁGINA 13: GESTIÓN DE REDES (CM)*\n`;
        if (data.alreadyHasInfo[12]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            message += `¿Contrata Community Manager?: ${data.manageSocialMonthly ? 'SÍ' : 'NO'}\n`;
        }
        message += `\n`;

        // P14: OBJETIVOS (Step11Goals)
        message += `🎯 *PÁGINA 14: OBJETIVOS*\n`;
        if (data.alreadyHasInfo[13]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            message += data.goals && data.goals.length > 0 ? data.goals.join(', ') : 'No especificados';
            message += `\n`;
        }
        message += `\n`;

        // P15: ESTILO VISUAL (Step13Style)
        message += `🖼️ *PÁGINA 15: ESTILO VISUAL*\n`;
        if (data.alreadyHasInfo[14]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            message += data.visualStyles && data.visualStyles.length > 0 ? data.visualStyles.join(', ') : 'A criterio del diseñador';
            message += `\n`;
        }
        message += `\n`;

        // P16: REFERENCIAS (Step14References)
        message += `🔗 *PÁGINA 16: REFERENCIAS*\n`;
        if (data.alreadyHasInfo[15]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            message += `${data.references || 'Ninguna'}\n`;
            message += `Libertad al diseñador: ${data.freedomToDesigner ? 'SÍ' : 'NO'}\n`;
        }
        message += `\n`;

        // P17: DETALLES EMPRESA (Step15bCompanyDetails)
        message += `🏢 *PÁGINA 17: DETALLES EMPRESA*\n`;
        message += `Año de Creación: ${data.creationYear || 'No esp.'}\n`;
        message += `Misión: ${data.mission || 'No esp.'}\n`;
        message += `Visión: ${data.vision || 'No esp.'}\n`;
        message += `\n`;

        // P18: HISTORIA (Step15History)
        message += `📜 *PÁGINA 18: HISTORIA*\n`;
        if (data.alreadyHasInfo[17]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            message += `${data.history || 'No contada'}\n`;
            message += `¿Autoriza mejoras?: ${data.historyAuthorization ? 'SÍ' : 'NO'}\n`;
        }
        message += `\n`;

        // P19: ESTRATEGIA (Step16StrategicDefinition)
        message += `🧠 *PÁGINA 19: ESTRATEGIA*\n`;
        if (data.alreadyHasInfo[18]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            message += `Cliente Ideal: ${data.idealClient.type || '-'}${data.idealClient.industry ? ` (${data.idealClient.industry})` : ''}\n`;
            message += `Diferencial: ${data.competitiveAdvantage.mainWrapper || '-'} [${(data.competitiveAdvantage.options || []).join(', ')}]\n`;
            message += `Tono: ${data.communicationTone.style || '-'} (${data.communicationTone.informality || '-'})\n`;
        }
        message += `\n`;

        // P20: OFERTA (Step17Offerings)
        message += `📦 *PÁGINA 20: OFERTA (Servicios/Productos)*\n`;
        if (data.alreadyHasInfo[19]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            if ((data.services?.length || 0) + (data.products?.length || 0) + (data.plans?.length || 0) === 0) {
                message += `Sin oferta cargada.\n`;
            } else {
                if (data.services?.length) {
                    message += `SERVICIOS:\n`;
                    data.services.forEach(s => message += `- ${s.name} ($${s.price}): ${s.description}\n`);
                }
                if (data.products?.length) {
                    message += `PRODUCTOS:\n`;
                    data.products.forEach(p => message += `- ${p.name} ($${p.price}): ${p.description}\n`);
                }
                if (data.plans?.length) {
                    message += `PLANES:\n`;
                    data.plans.forEach(p => message += `- ${p.name} ($${p.price}): ${p.description}\n`);
                }
            }
        }
        message += `\n`;

        // P21: PROCESO DE TRABAJO (StepProcess)
        message += `⚙️ *PÁGINA 21: PROCESO DE TRABAJO*\n`;
        if (data.serviceProcess && data.serviceProcess.length > 0) {
            data.serviceProcess.forEach((step, idx) => {
                message += `  ${idx + 1}. ${step.title}: ${step.description}\n`;
            });
        } else {
            message += `No definido.\n`;
        }
        message += `\n`;

        // P22: EQUIPO (Step18Team)
        message += `👥 *PÁGINA 22: EQUIPO*\n`;
        if (data.alreadyHasInfo[21]) {
            message += `⚠️ Marcado: "YA TENGO LA INFORMACIÓN".\n`;
        } else {
            if (data.team && data.team.length > 0) {
                data.team.filter(t => t.name).forEach(t => {
                    message += `- ${t.name} (${t.role}): ${t.profession || ''}\n`;
                });
            } else {
                message += `Sin equipo especificado.\n`;
            }
        }
        message += `\n`;

        message += `--------------------------------------------------\n`;
        message += `Enviado desde TecnoVerse Wizard`;

        return message;
    };

    const enviarProyecto = async () => {
        setLoading(true);
        setError(null);

        const serviceId = 'service_vnm39br';
        const templateId = 'template_uzelo6l'; // REEMPLAZAR CON TU TEMPLATE ID
        const publicKey = '07kCR21PgpV_2RQvb';

        const templateParams = {
            cliente_nombre: `${datosWizard.clientFirstName} ${datosWizard.clientLastName}`,
            cliente_email: datosWizard.clientEmail,
            proyecto_detalles: formatMessage(datosWizard)
        };

        try {
            await emailjs.send(serviceId, templateId, templateParams, publicKey);
            setSuccess(true);
        } catch (err: any) {
            console.error('Error al enviar email:', err);
            const errorMessage = err?.text || err?.message || 'Error desconocido';
            setError(`Error: ${errorMessage}. Revisa consola.`);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <button
                disabled
                className="px-6 py-4 rounded-xl bg-green-500 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 w-full cursor-default"
            >
                <CheckCircle2 size={18} />
                ¡Enviado con éxito!
            </button>
        );
    }

    return (
        <div className="w-full">
            <button
                onClick={enviarProyecto}
                disabled={loading}
                className="w-full px-6 py-4 rounded-xl border-2 border-white/5 text-[#9CA3AF] font-bold text-xs uppercase tracking-widest hover:border-tecno-purple hover:bg-tecno-purple/10 hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95 bg-[#13121F] disabled:opacity-50 disabled:cursor-not-allowed group"
            >
                {loading ? (
                    <>
                        <Loader2 size={18} className="animate-spin" />
                        Enviando...
                    </>
                ) : (
                    <>
                        <Send size={18} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                        Enviar Proyecto
                    </>
                )}
            </button>
            {error && <p className="text-red-500 text-[10px] text-center mt-2 font-bold">{error}</p>}
        </div>
    );
};

export default BotonEnviarProyecto;
