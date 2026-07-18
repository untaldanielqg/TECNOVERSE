
import React from 'react';

export const BASE_PRICE = 50000;

export const DOMAIN_PRICES: Record<string, number> = {
  '.site': 0,
  '.store': 0,
  '.shop': 0,
  '.cl': 15000,
  '.com': 15000,
  '.pro': 15000,
};

export const LOGO_CUSTOM_PRICE = 15000;
export const SOCIAL_CREATION_PRICE = 15000;
export const GOOGLE_MAPS_PRICE = 20000;
export const EMAIL_PRICES = {
  zoho: { setup: 15000, monthly: 0 },
  gmail: { setup: 20000, monthly: 5000 }
};

export const STEPS_COUNT = 25; // 0 to 24, 25 is summary

export const SOCIAL_PLATFORMS = [
  { id: 'facebook', name: 'Facebook', description: 'La red social más grande. Esencial para construir comunidad y llegar a un público diverso (25-65+ años).', color: '#1877F2', icon: 'Facebook' },
  { id: 'instagram', name: 'Instagram', description: 'Visual e inspiracional. Clave para humanizar tu marca y conectar con nuevas generaciones.', color: '#E4405F', icon: 'Instagram' },
  { id: 'whatsapp', name: 'WhatsApp Business', description: 'El canal de venta directa #1. Indispensable para atención rápida y cerrar ventas.', color: '#25D366', icon: 'MessageCircle' },
  { id: 'youtube', name: 'YouTube', description: 'El 2° buscador más grande. Vital para demostrar productos y posicionarte como experto.', color: '#FF0000', icon: 'Youtube' },
  { id: 'tiktok', name: 'TikTok', description: 'Alcance orgánico explosivo. Ideal para mostrar el lado auténtico a una audiencia joven.', color: '#000000', icon: 'Music2' },
  { id: 'linkedin', name: 'LinkedIn', description: 'La red profesional. Obligatoria para negocios B2B, networking y presencia corporativa.', color: '#0A66C2', icon: 'Linkedin' },
  { id: 'messenger', name: 'Messenger', description: 'Extensión de Facebook. Permite automatizar respuestas y gestionar clientes potenciales.', color: '#00B2FF', icon: 'MessageSquare' },
  { id: 'telegram', name: 'Telegram', description: 'Seguridad y grandes comunidades. Perfecto para difusión y fidelización sin algoritmos.', color: '#0088CC', icon: 'Send' },
  { id: 'reddit', name: 'Reddit', description: 'Comunidades de nicho. Útil para conectar con usuarios apasionados por temas específicos.', color: '#FF4500', icon: 'MessageSquare' },
  { id: 'x', name: 'X', description: 'Conversación en tiempo real. Ideal para noticias, servicio al cliente y tendencias.', color: '#1DA1F2', icon: 'Twitter' },
];
