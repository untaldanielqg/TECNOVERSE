
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  BASE_PRICE,
  DOMAIN_PRICES,
  LOGO_CUSTOM_PRICE,
  SOCIAL_CREATION_PRICE,
  GOOGLE_MAPS_PRICE,
  EMAIL_PRICES
} from './constants';
import { WizardData, SocialMediaItem, ServiceItem, Colleague } from './types';
import Step1Offer from './components/steps/Step1Offer';
import StepClientInfo from './components/steps/StepClientInfo';
import StepProjectBasics from './components/steps/StepProjectBasics';
import Step3Identity from './components/steps/Step3Identity';
import Step4Domain from './components/steps/Step4Domain';
import Step5Email from './components/steps/Step5Email';
import Step5Logo from './components/steps/Step5Logo';
import Step6Colors from './components/steps/Step6Colors';
import Step7Contact from './components/steps/Step7Contact';
import Step8Location from './components/steps/Step8Location';
import Step9BusinessHours from './components/steps/Step9BusinessHours';
import Step9Social from './components/steps/Step9Social';
import Step10SocialManagement from './components/steps/Step10SocialManagement';
import Step11Goals from './components/steps/Step11Goals';

import Step13Style from './components/steps/Step13Style';
import Step14References from './components/steps/Step14References';
import Step15History from './components/steps/Step15History';
import Step15bCompanyDetails from './components/steps/Step15bCompanyDetails';
import Step16StrategicDefinition from './components/steps/Step16StrategicDefinition';
import Step17Offerings from './components/steps/Step17Offerings';
import StepProcess from './components/steps/StepProcess';
import Step18Team from './components/steps/Step18Team';
import FinalSummary from './components/steps/FinalSummary';
import StepPlaceholder from './components/steps/StepPlaceholder';
import StepDynamicSection from './components/steps/StepDynamicSection';
import Header from './components/UI/Header';
import FooterNavigation from './components/UI/FooterNavigation';

const INITIAL_STATE: WizardData = {
  intention: null,
  clientFirstName: '',
  clientLastName: '',
  clientBirthDate: '',
  clientPhone: '',
  clientEmail: '',
  referralSource: '',
  projectType: null,
  projectValue: 0,
  businessName: '',
  legalName: '',
  isRegistered: null,
  slogan: '',
  domain: { type: null, extension: null },
  email: { wantEmail: null, name: 'contacto', provider: null, setupPrice: 0, monthlyPrice: 0 },
  logo: { type: null },
  colors: { type: 'designer_proposal', palette: [] },
  contact: { phone: '', email: '', whatsapp: '', extras: [] },
  location: { type: [], coverage: '', city: '', commune: '', region: '' },
  social: { existing: [], toCreate: [], googleMaps: false },
  manageSocialMonthly: false,
  goals: [],
  sections: [
    'Inicio', 'Nosotros', 'Servicios / Productos', 'Contacto',
    'Preguntas Frecuentes'
  ],
  isManualSections: true,
  visualStyles: [],
  references: '',
  freedomToDesigner: false,
  history: '',
  historyAuthorization: false,
  creationYear: '',
  mission: '',
  vision: '',
  existsOnline: null,
  onlineDetails: '',
  dynamicSectionDetails: {},
  // Business Hours (Step 9)
  businessHours: [
    { day: 'Lunes', isOpen: false, is24Hours: false, openTime: '09:00', closeTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
    { day: 'Martes', isOpen: false, is24Hours: false, openTime: '09:00', closeTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
    { day: 'Miércoles', isOpen: false, is24Hours: false, openTime: '09:00', closeTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
    { day: 'Jueves', isOpen: false, is24Hours: false, openTime: '09:00', closeTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
    { day: 'Viernes', isOpen: false, is24Hours: false, openTime: '09:00', closeTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
    { day: 'Sábado', isOpen: false, is24Hours: false, openTime: '10:00', closeTime: '14:00', breakStart: '', breakEnd: '' },
    { day: 'Domingo', isOpen: false, is24Hours: false, openTime: '10:00', closeTime: '14:00', breakStart: '', breakEnd: '' },
  ],
  // Strategic Definition Checks
  idealClient: { type: '', industry: '', knowledgeLevel: '' },
  competitiveAdvantage: { mainWrapper: '', options: [], other: '' },
  communicationTone: { style: '', informality: '' },
  mainGoalStrategic: { goal: '', action: '' },
  successMetric: { type: '', monthlyGoal: '' },
  services: [],
  products: [],
  plans: [],
  serviceProcess: [],
  team: [],
  alreadyHasInfo: {},
  currentStep: 0,
};

const App: React.FC = () => {
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [formData, setFormData] = useState<WizardData>(() => {
    const saved = sessionStorage.getItem('tecnoverse_wizard_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Merge with INITIAL_STATE
      const merged = { ...INITIAL_STATE, ...parsed, businessHours: parsed.businessHours || INITIAL_STATE.businessHours };

      // Auto-migrate: Force removal of unwanted sections if they exist in valid state
      // This ensures 'Galería', 'Proceso', 'Trabaja' are removed if previously added
      if (merged.sections.some(s => ['Galería', 'Proceso de Trabajo', 'Trabaja con Nosotros'].includes(s))) {
        merged.sections = INITIAL_STATE.sections; // Reset to just mandatory + FAQ
        merged.isManualSections = true;
        // Fix blank screen: if on a removed step (14-17), go back to Structure (12)
        if (merged.currentStep >= 14 && merged.currentStep <= 17) {
          merged.currentStep = 12;
        }
      } else if (!merged.isManualSections && merged.sections.length <= 4) {
        // Old logic: Upgrade empty expert mode to current default
        merged.sections = INITIAL_STATE.sections;
        merged.isManualSections = true;
      }

      return merged;
    }
    return INITIAL_STATE;
  });

  useEffect(() => {
    sessionStorage.setItem('tecnoverse_wizard_state', JSON.stringify(formData));
  }, [formData]);

  // FORCE CLEANUP: Aggressively remove eliminated sections from active state (fixes HMR persistence)
  useEffect(() => {
    // UPDATED: Now banning ALL dynamic sections including 'Preguntas Frecuentes'
    const banned = ['Galería', 'Proceso de Trabajo', 'Trabaja con Nosotros', 'Preguntas Frecuentes'];
    if (formData.sections.some(s => banned.includes(s))) {
      setFormData(prev => {
        // Filter out banned sections
        const cleanSections = prev.sections.filter(s => !banned.includes(s));

        // Also reset step if we are on a banned step range (14-17) just in case
        // We know dynamic steps start at 14. If we remove 3 items, the range shrinks.
        // Safest is to jump to Step 12 (Structure) if on a dynamic step to be safe.
        const shouldResetStep = prev.currentStep >= 14 && prev.currentStep <= 18;

        return {
          ...prev,
          sections: cleanSections,
          currentStep: shouldResetStep ? 12 : prev.currentStep
        };
      });
    }
  }, [formData.sections, formData.currentStep]);

  const getDynamicSections = useCallback(() => {
    if (!formData.isManualSections) return [];
    const mandatory = ['Inicio', 'Nosotros', 'Servicios / Productos', 'Contacto'];
    const skipped = [
      'Equipo', 'Planes y Precios', 'Ubicación', 'Cobertura',
      'Términos y Condiciones', 'Política de Privacidad', 'Política de Cookies',
      'Blog', 'Noticias / Prensa'
    ];
    return formData.sections.filter(s => !mandatory.includes(s) && !skipped.includes(s));
  }, [formData.isManualSections, formData.sections]);

  const totalPrice = useMemo(() => {
    let total = formData.projectValue || BASE_PRICE;

    // Domain cost
    if (formData.domain.type === 'suggested') {
      total += DOMAIN_PRICES[formData.domain.extension] || 0;
    }

    // Logo cost
    if (formData.logo.type === 'custom_paid') {
      total += LOGO_CUSTOM_PRICE;
    }

    // Social creation cost
    total += formData.social.toCreate.length * SOCIAL_CREATION_PRICE;

    // Google Maps cost
    if (formData.social.googleMaps) {
      total += GOOGLE_MAPS_PRICE;
    }

    // Email cost
    if (formData.email.wantEmail && formData.email.provider) {
      const emailPrice = EMAIL_PRICES[formData.email.provider]?.setup || 0;
      total += emailPrice;
    }

    return total;
  }, [formData.domain, formData.logo, formData.social, formData.email, formData.projectValue]);

  const nextStep = () => {
    // Validation for Step 1: Client Info (NEW)
    if (formData.currentStep === 1 && !formData.alreadyHasInfo[1]) {
      const newErrors: { [key: string]: string } = {};
      if (!formData.clientFirstName || formData.clientFirstName.trim() === '') newErrors.clientFirstName = "El nombre es obligatorio.";
      if (!formData.clientLastName || formData.clientLastName.trim() === '') newErrors.clientLastName = "El apellido es obligatorio.";
      if (!formData.clientBirthDate) newErrors.clientBirthDate = "La fecha de nacimiento es obligatoria.";
      if (!formData.clientPhone || formData.clientPhone.replace(/\D/g, '').length < 8) newErrors.clientPhone = "Ingresa un teléfono válido.";
      if (!formData.clientEmail || !formData.clientEmail.includes('@')) newErrors.clientEmail = "Ingresa un email válido.";

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 2: Project Basics (NEW)
    if (formData.currentStep === 2 && !formData.alreadyHasInfo[2]) {
      const newErrors: { [key: string]: string } = {};
      if (!formData.referralSource) newErrors.referralSource = "Por favor, dinos cómo nos conociste.";
      if (!formData.projectType) newErrors.projectType = "Debes seleccionar un tipo de proyecto.";

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 3: Identity (Was 2, previously 4)
    if (formData.currentStep === 3 && !formData.alreadyHasInfo[3]) {
      const newErrors: { [key: string]: string } = {};
      if (!formData.businessName || formData.businessName.trim() === '') newErrors.businessName = "El nombre del negocio es obligatorio.";
      // legalName is now optional
      if (!formData.isRegistered) newErrors.isRegistered = "Debes indicar el estado de registro.";

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 4: Domain (Was 3, previously 5)
    if (formData.currentStep === 4 && !formData.alreadyHasInfo[4]) {
      if (!formData.domain.type) {
        setErrors({ domainType: "Por favor, selecciona si deseas un dominio sugerido o si ya tienes uno." });
        return;
      }

      if (formData.domain.type === 'already_have' && (!formData.domain.customDomain || formData.domain.customDomain.trim() === '')) {
        setErrors({ customDomain: "Por favor, ingresa tu dominio actual." });
        return;
      }

      if (formData.domain.type === 'suggested' && !formData.domain.extension) {
        setErrors({ extension: "Por favor, selecciona una extensión para tu dominio sugerido." });
        return;
      }

      setErrors({});
    }

    // Validation for Step 5: Email (NEW)
    if (formData.currentStep === 5 && !formData.alreadyHasInfo[5]) {
      if (formData.email.wantEmail === null) {
        setErrors({ wantEmail: "Por favor, indica si deseas un correo corporativo o no." });
        return;
      }
      if (formData.email.wantEmail) {
        if (!formData.email.provider) {
          setErrors({ provider: "Por favor, selecciona un proveedor (Zoho o Gmail)." });
          return;
        }
        if (!formData.email.name || formData.email.name.trim() === '') {
          setErrors({ emailName: "Por favor, ingresa el nombre para tu correo (ej: contacto)." });
          return;
        }
      }
      setErrors({});
    }

    // Validation for Step 6: Logo (Was 5, previously 6)
    if (formData.currentStep === 6 && !formData.alreadyHasInfo[6]) {
      const newErrors: { [key: string]: string } = {};

      if (!formData.logo.type) {
        newErrors.logoDescription = "Debes seleccionar una opción de logo para continuar.";
      }

      if (formData.logo.type === 'custom_paid' && (!formData.logo.description || formData.logo.description.trim() === '')) {
        newErrors.logoDescription = "Por favor, cuéntanos sobre tu logo ideal para continuar.";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      } else {
        setErrors({});
      }
    }



    // Validation for Step 7: Colors (Was 6, previously 7)
    if (formData.currentStep === 7 && !formData.alreadyHasInfo[7]) {
      if (formData.colors.type === 'have' && (!formData.colors.palette || formData.colors.palette.length === 0 || formData.colors.palette.some(c => !c || c.trim() === ''))) {
        setErrors({ customColors: "Por favor, define todos los colores de tu paleta." });
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 8: Contact (Was 7, previously 8)
    if (formData.currentStep === 8 && !formData.alreadyHasInfo[8]) {
      const newErrors: { [key: string]: string } = {};

      // Validate phone: keep only digits/plus, length checks
      if (!formData.contact.phone || formData.contact.phone.replace(/\D/g, '').length < 8) {
        newErrors.phone = "Ingresa un teléfono válido.";
      }

      if (!formData.contact.whatsapp || formData.contact.whatsapp.replace(/\D/g, '').length < 8) {
        newErrors.whatsapp = "Ingresa un WhatsApp válido.";
      }

      if (!formData.contact.email || !formData.contact.email.includes('@')) {
        newErrors.email = "Ingresa un email válido (con @).";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 9: Location (Was 8, previously 9)
    if (formData.currentStep === 9 && !formData.alreadyHasInfo[9]) {
      const newErrors: { [key: string]: string } = {};

      if (formData.location.type.length === 0) {
        newErrors.locationType = "Selecciona al menos una opción de atención.";
      }

      if (!formData.location.coverage || formData.location.coverage.trim().length === 0) {
        newErrors.coverage = "Por favor, indica tu cobertura geográfica.";
      }

      if (formData.location.type.includes('presencial')) {
        if (!formData.location.address || formData.location.address.trim().length === 0) {
          newErrors.address = "La dirección es obligatoria para atención presencial.";
        }
        if (!formData.location.commune || formData.location.commune.trim().length === 0) {
          newErrors.commune = "La comuna es obligatoria.";
        }
        if (!formData.location.city || formData.location.city.trim().length === 0) {
          newErrors.city = "La ciudad es obligatoria.";
        }
        if (!formData.location.region || formData.location.region.trim().length === 0) {
          newErrors.region = "La región es obligatoria.";
        }
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 10: Business Hours (Was 9, previously 10)
    if (formData.currentStep === 10 && !formData.alreadyHasInfo[10]) {
      const openDaysCount = formData.businessHours.filter(day => day.isOpen).length;
      if (openDaysCount < 5) {
        setErrors({ businessHours: "Debes seleccionar al menos 5 días de atención." });
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 11: Social (Was 10, previously 11)
    if (formData.currentStep === 11 && !formData.alreadyHasInfo[11]) {
      setErrors({});
    }

    // Validation for Step 12: Social Management (Was 11, previously 12)
    if (formData.currentStep === 12 && !formData.alreadyHasInfo[12]) {
      setErrors({});
    }


    // Validation for Step 13: Goals (Was 12, previously 13)
    if (formData.currentStep === 13 && !formData.alreadyHasInfo[13]) {
      if (!formData.goals || formData.goals.length !== 2) {
        setErrors({ goals: "Debes seleccionar exactamente 2 objetivos principales." });
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 14 - REMOVED

    // Validation for Step 14..17 (Dynamic) - Now 14..17


    // Validation for Step 14..17 (Placeholders) - No validation needed

    // Validation for Step 18: Visual Style (Was 17, previously 19)
    // Validation for Step 18: Visual Style (Was 17, previously 19)
    // Validation for Step 18: Visual Style (Was 17, previously 19)
    // Validation for Step 14: Visual Style (Was 17/18)
    if (formData.currentStep === 14 && !formData.alreadyHasInfo[14]) {
      if (!formData.visualStyles || formData.visualStyles.length === 0) {
        setErrors({ visualStyles: "Debes seleccionar al menos 1 estilo visual (máximo 3)." });
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 15: References (Was 18/19)
    if (formData.currentStep === 15 && !formData.alreadyHasInfo[15]) {
      if (!formData.freedomToDesigner && (!formData.references || formData.references.trim().length === 0)) {
        setErrors({ references: "Debes escribir tus referencias o marcar 'Libertad total al diseñador'." });
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 16: Company Details (Was 20/21)
    if (formData.currentStep === 16) {
      const newErrors: { [key: string]: string } = {};

      if (!formData.creationYear || formData.creationYear === "") {
        newErrors.creationYear = "El año de creación es obligatorio.";
      } else if (parseInt(formData.creationYear.toString()) > 2026) {
        newErrors.creationYear = "El año no puede ser mayor a 2026.";
      }

      if (!formData.mission || formData.mission.trim().length < 20) {
        newErrors.mission = "Describe tu misión con al menos 20 caracteres.";
      }

      if (!formData.vision || formData.vision.trim().length < 20) {
        newErrors.vision = "Describe tu visión con al menos 20 caracteres.";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 17: History (Was 20/21)
    if (formData.currentStep === 17) {
      if (!formData.history || formData.history.trim().length === 0) {
        setErrors({ history: "Por favor cuéntanos tu historia. Es fundamental para el proyecto." });
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 18: Strategic Definition (Was 22)
    if (formData.currentStep === 18 && !formData.alreadyHasInfo[18]) {
      const newErrors: { [key: string]: string } = {};

      if (!formData.idealClient.type) newErrors.idealClientType = "Selecciona tu público objetivo.";
      if (!formData.idealClient.knowledgeLevel) newErrors.idealClientKnowledge = "Indica el nivel digital del cliente.";

      if (!formData.competitiveAdvantage.mainWrapper) newErrors.advantageMain = "Describe tu principal ventaja.";
      if ((formData.competitiveAdvantage.options || []).length === 0) newErrors.advantageOptions = "Selecciona al menos 1 concepto.";

      if (!formData.communicationTone.style) newErrors.toneStyle = "Elige un estilo de tono.";
      if (!formData.communicationTone.informality) newErrors.toneInformality = "Elige el trato (Tú/Usted).";

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 19: Offerings (Was 23)
    if (formData.currentStep === 19 && !formData.alreadyHasInfo[19]) {
      const newErrors: { [key: string]: string } = {};

      ['services', 'products', 'plans'].forEach((category) => {
        // @ts-ignore
        const items = formData[category] as any[];

        items.forEach((item) => {
          if (!item.name || item.name.trim() === '') {
            newErrors[`${category}_${item.id}_name`] = "El nombre es obligatorio.";
          }
          if (!item.description || item.description.trim() === '') {
            newErrors[`${category}_${item.id}_description`] = "La descripción es obligatoria.";
          }
          if (item.billingType !== 'quote' && (!item.price || item.price.trim() === '' || item.price === '0')) {
            newErrors[`${category}_${item.id}_price`] = "Ingresa un precio válido.";
          }
        });
      });

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 20: Process (Was 24)
    if (formData.currentStep === 20) {
      const newErrors: { [key: string]: string } = {};
      const steps = formData.serviceProcess || [];

      if (steps.length < 4) {
        newErrors.serviceProcess = "Debes definir al menos 4 pasos.";
      }

      steps.forEach((step) => {
        if (!step.title || step.title.trim() === '') {
          newErrors[`step_${step.id}_title`] = "Título obligatorio";
        }
        if (!step.description || step.description.trim() === '') {
          newErrors[`step_${step.id}_description`] = "Descripción obligatoria";
        }
      });

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      } else {
        setErrors({});
      }
    }

    // Validation for Step 21: Team (Was 25)
    if (formData.currentStep === 21 && !formData.alreadyHasInfo[21]) {
      const newErrors: { [key: string]: string } = {};

      formData.team.forEach((member) => {
        if (!member.name || member.name.trim() === '') {
          newErrors[`team_${member.id}_name`] = "Obligatorio";
        }
        if (!member.role || member.role.trim() === '') {
          newErrors[`team_${member.id}_role`] = "Obligatorio";
        }
      });

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      } else {
        setErrors({});
      }
    }

    setFormData((prev) => {
      const nextStep = prev.currentStep + 1;

      // Auto-save happens in useEffect
      return { ...prev, currentStep: nextStep };
    });
    window.scrollTo(0, 0);
  };

  const prevStep = () => {
    setFormData((prev) => {
      const prevStep = prev.currentStep - 1;
      return { ...prev, currentStep: prevStep };
    });
    window.scrollTo(0, 0);
  };

  const updateData = useCallback((updates: Partial<WizardData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  }, []);

  const renderStep = () => {
    switch (formData.currentStep) {
      case 0: return <Step1Offer onNext={nextStep} onPrev={prevStep} />;
      case 1: return <StepClientInfo data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 2: return <StepProjectBasics data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 3: return <Step3Identity data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 4: return <Step4Domain data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 5: return <Step5Email data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 6: return <Step5Logo data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} error={errors.logoDescription} />;
      case 7: return <Step6Colors data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} error={errors.customColors} />;
      case 8: return <Step7Contact data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 9: return <Step8Location data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 10: return <Step9BusinessHours data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} error={errors.businessHours} />;
      case 11: return <Step9Social data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} />;
      case 12: return <Step10SocialManagement data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} />;
      case 13: return <Step11Goals data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} error={errors.goals} />;

      // SHIFTED STEPS (Was 18 -> Now 14)
      case 14: return <Step13Style data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} error={errors.visualStyles} />;
      case 15: return <Step14References data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} error={errors.references} />;
      case 16: return <Step15bCompanyDetails data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 17: return <Step15History data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} error={errors.history} />;
      case 18: return <Step16StrategicDefinition data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 19: return <Step17Offerings data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 20: return <StepProcess data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 21: return <Step18Team data={formData} update={updateData} onNext={nextStep} onPrev={prevStep} errors={errors} />;
      case 22: return <FinalSummary data={formData} totalPrice={totalPrice} />;
      default: return <div>Paso no encontrado</div>;
    }
  };

  const goToHome = () => {
    setFormData(prev => ({ ...prev, currentStep: 0 }));
    window.scrollTo(0, 0);
  };

  const resetWizard = () => {
    setShowResetConfirm(true);
  };

  const confirmReset = () => {
    sessionStorage.removeItem('tecnoverse_wizard_state');
    setFormData(INITIAL_STATE);
    setShowResetConfirm(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentStep={formData.currentStep}
        totalSteps={23}
        formData={formData}
        totalPrice={totalPrice}
        onGoHome={goToHome}
        onReset={resetWizard}
      />

      {/* Custom Reset Confirmation Modal */}
      {
        showResetConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
              onClick={() => setShowResetConfirm(false)}
            ></div>
            <div className="relative bg-zinc-900 rounded-3xl shadow-2xl max-w-sm w-full p-8 border border-white/10 flex flex-col items-center text-center animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
                <AlertTriangle size={32} className="text-red-500" />
              </div>

              <h3 className="text-2xl font-black text-white mb-2">
                ¿Comenzar de cero?
              </h3>
              <p className="text-[#6B7280] mb-8">
                Esta acción borrará todos tus datos y volverás al inicio. No podrás deshacer este cambio.
              </p>

              <div className="flex flex-col gap-3 w-full">
                <button
                  onClick={confirmReset}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-red-500/20"
                >
                  Sí, borrar todo
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="w-full bg-[#13121F]/5 hover:bg-[#13121F]/10 text-white font-bold py-3.5 rounded-xl transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )
      }

      <main className={`flex-grow container mx-auto px-4 ${formData.currentStep > 0 ? 'py-4 md:py-6 pb-64' : 'py-6 pb-32'} flex flex-col`}>
        <div className="max-w-3xl mx-auto w-full">
          <div className={`bg-[#13121F] rounded-3xl shadow-sm border border-white/5 ${formData.currentStep > 0 ? 'p-4 md:p-10 pb-20 min-h-[350px]' : 'p-4 md:p-6'}`}>
            {renderStep()}
            {/* Espaciador global para asegurar que el contenido despeje el FooterNavigation fixed */}
            {formData.currentStep > 0 && <div className="h-32 md:h-20" aria-hidden="true" />}
          </div>
        </div>
      </main>

      <FooterNavigation currentStep={formData.currentStep} onNext={nextStep} onPrev={prevStep} />
    </div >
  );
};

export default App;
