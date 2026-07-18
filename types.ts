
export type ProjectIntention = 'start_business' | 'improve_presence' | 'sell_more' | 'professionalize';

export interface DomainInfo {
  type: 'suggested' | 'already_have' | null;
  extension: string | null; // .site, .store, .shop, .cl, .com, .pro
  customDomain?: string;
  provider?: string;
  password?: string;
}

export interface EmailInfo {
  wantEmail: boolean | null;
  name: string;
  provider: 'zoho' | 'gmail' | null;
  setupPrice: number;
  monthlyPrice: number;
}

export interface LogoInfo {
  type: 'have' | 'none_free' | 'custom_paid' | null;
  quality?: 'high' | 'low';
  description?: string;
}

export interface SocialMediaItem {
  id: string;
  platform: string;
  url?: string;
  wantsCreation?: boolean;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: string;
  billingType: 'monthly' | 'annual' | 'per_plan' | 'one_time' | 'quote';
  features?: string[];
}

export interface Colleague {
  id: string;
  name: string;
  role: string;
  profession?: string;
}

export interface Client {
  id: string;
  name: string;      // Nombre de la empresa
  description?: string; // Descripción breve
  workType?: string;    // Tipo de trabajo realizado
}

export interface Project {
  id: string;
  name: string;         // Nombre del proyecto
  description?: string; // Descripción breve
  url?: string;         // Enlace al proyecto (Opcional)
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Vacancy {
  id: string;
  position: string; // Cargo / Puesto
  modality?: 'remoto' | 'hibrido' | 'presencial';
  type?: 'full_time' | 'part_time' | 'freelance' | 'pasantia';
  description?: string;
}

export interface SupportChannel {
  id: string;
  type: 'whatsapp' | 'email' | 'phone' | 'form' | 'chat';
  value: string;         // Número, Email o Link
  availability?: string; // Ej: Lunes a Viernes 9am - 6pm
}

export interface Partner {
  id: string;
  name: string;
  description?: string; // Tipo de alianza (ej: Tecnológico, Comercial)
  website?: string;
}

export interface CTA {
  id: string;
  text: string; // Ej: "Cotizar Ahora"
  actionType: 'whatsapp' | 'form' | 'link' | 'call' | 'download';
  value?: string; // Link o destino (opcional dependiendo del tipo)
  isPrimary: boolean; // Para distinguir estilo visual
}

export interface WorkStep {
  id: string;
  title: string; // Ej: "Diagnóstico"
  description: string; // Ej: "Analizamos tu situación actual..."
}

export interface GalleryCategory {
  id: string;
  name: string; // Ej: "Bodas", "Retratos", "Promociones"
  description?: string; // Breve descripción o cantidad estimada
  itemCount?: string; // Ej: "10-15 fotos"
}

export interface WizardData {
  intention: ProjectIntention | null;
  clientFirstName: string;
  clientLastName: string;
  clientBirthDate: string;
  clientPhone: string;
  clientEmail: string;
  referralSource: string;
  projectType: 'landing' | 'one_page' | 'full_web_blog_admin' | 'full_web_catalog_admin' | 'full_web_catalog_blog_admin' | 'ecommerce_full_auto' | null;
  projectValue: number;
  businessName: string;
  legalName: string;
  isRegistered: 'yes' | 'no' | 'in_process' | null;
  slogan: string;
  domain: DomainInfo;
  email: EmailInfo;
  logo: LogoInfo;
  colors: {
    type: 'have' | 'from_logo' | 'designer_proposal';
    palette: string[];
  };
  contact: {
    phone: string;
    email: string;
    whatsapp: string;
    extras: { type: string; value: string }[];
  };
  location: {
    type: ('presencial' | 'remoto' | 'domicilio')[];
    address?: string;
    city?: string;
    commune?: string;
    region?: string;
    showAddress?: boolean;
    coverage: string;
  };
  social: {
    existing: SocialMediaItem[];
    toCreate: string[]; // platforms to create
    googleMaps: boolean;
    googleMapsUrl?: string;
  };
  manageSocialMonthly: boolean;
  goals: string[]; // max 2
  sections: string[];
  isManualSections: boolean;
  visualStyles: string[]; // max 3
  references: string;
  freedomToDesigner: boolean;
  history: string;
  historyAuthorization?: boolean;
  creationYear: string;
  mission: string;
  vision: string;
  dynamicSectionDetails: { [key: string]: any };

  // Identity Extras
  existsOnline: 'yes' | 'no' | null;
  onlineDetails: string;

  // Business Hours (Step 9)
  businessHours: {
    day: string;
    isOpen: boolean;
    is24Hours: boolean;
    openTime: string;
    closeTime: string;
    breakStart: string;
    breakEnd: string;
  }[];

  // Strategic Definition (New Step 16)
  // Strategic Definition (Step 16) - Structured Data
  idealClient: {
    type: 'Emprendedores' | 'Pymes' | 'Empresas' | 'Startups' | 'Profesional independiente' | 'Personas comunes' | 'Todo tipo de clientes' | '';
    industry: string;
    knowledgeLevel: 'Bajo' | 'Medio' | 'Alto' | '';
  };
  competitiveAdvantage: {
    mainWrapper: string;
    options: string[]; // max 3
    other?: string;
  };
  communicationTone: {
    style: 'Profesional / Corporativo' | 'Cercano / Humano' | 'Técnico' | 'Comercial / Persuasivo' | 'Creativo' | '';
    informality: 'Tú' | 'Usted' | '';
  };
  mainGoalStrategic: {
    goal: 'Generar ventas' | 'Recibir contactos' | 'Mostrar portafolio' | 'Posicionar la marca' | 'Informar servicios' | '';
    action: 'Escribir por WhatsApp' | 'Enviar formulario' | 'Agendar llamada' | 'Comprar' | string | '';
  };
  successMetric: {
    type: 'Cantidad de mensajes recibidos' | 'Ventas generadas' | 'Llamadas' | 'Formularios enviados' | 'Visitas al sitio' | '';
    monthlyGoal?: string; // opcional
  };
  services: ServiceItem[];
  products: ServiceItem[];
  plans: ServiceItem[];
  serviceProcess: WorkStep[];
  team: Colleague[];
  alreadyHasInfo: { [key: number]: boolean };
  currentStep: number;
}
