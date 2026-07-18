import React, { useState, useEffect } from 'react';
import { WizardData } from '../../types';
import { SOCIAL_PLATFORMS, GOOGLE_MAPS_PRICE, SOCIAL_CREATION_PRICE } from '../../constants';
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  MessageCircle,
  MessageSquare,
  Send,
  Music2,
  Plus,
  Trash2,
  Share2,
  MapPin,
  CheckCircle2,
  XCircle
} from 'lucide-react';


interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const Step9Social: React.FC<Props> = ({ data, update, onNext, onPrev }) => {
  const [isAddingExisting, setIsAddingExisting] = useState(false);
  const [isAddingCreate, setIsAddingCreate] = useState(false);
  const [hasGoogleMaps, setHasGoogleMaps] = useState<boolean | null>(null);

  // Initial defaults for EXISTING
  useEffect(() => {
    const facebookExists = data.social.existing.some(s => s.platform === 'Facebook');
    const instagramExists = data.social.existing.some(s => s.platform === 'Instagram');

    let newExisting = [...data.social.existing];
    let changed = false;

    if (!facebookExists) {
      newExisting.push({ id: 'facebook-default', platform: 'Facebook', url: '' });
      changed = true;
    }
    if (!instagramExists) {
      newExisting.push({ id: 'instagram-default', platform: 'Instagram', url: '' });
      changed = true;
    }

    if (changed) {
      update({ social: { ...data.social, existing: newExisting } });
    }

    // Determine initial state of hasGoogleMaps based on data
    if (data.social.googleMapsUrl) {
      setHasGoogleMaps(true);
    } else if (data.social.googleMaps) {
      setHasGoogleMaps(false);
    }

  }, []); // Run once on mount

  const getIcon = (iconName: string, color: string) => {
    const props = { className: "w-6 h-6", style: { color } };
    switch (iconName) {
      case 'Facebook': return <Facebook {...props} />;
      case 'Instagram': return <Instagram {...props} />;
      case 'Linkedin': return <Linkedin {...props} />;
      case 'Youtube': return <Youtube {...props} />;
      case 'Twitter': return <Twitter {...props} />;
      case 'MessageCircle': return <MessageCircle {...props} />;
      case 'MessageSquare': return <MessageSquare {...props} />;
      case 'Send': return <Send {...props} />;
      case 'Music2': return <Music2 {...props} />;
      default: return <Share2 {...props} />;
    }
  };

  // --- Logic for EXISTING networks ---
  const addExistingPlatform = (platformName: string) => {
    if (data.social.existing.some(s => s.platform === platformName)) return;
    update({
      social: {
        ...data.social,
        existing: [...data.social.existing, { id: Date.now().toString(), platform: platformName, url: '' }]
      }
    });
    setIsAddingExisting(false);
  };

  const removeExistingPlatform = (platformName: string) => {
    update({ social: { ...data.social, existing: data.social.existing.filter(s => s.platform !== platformName) } });
  };

  const availableToAddExisting = SOCIAL_PLATFORMS.filter(p => !data.social.existing.some(s => s.platform === p.name));

  // --- Logic for TO CREATE networks ---
  const addCreatePlatform = (platformName: string) => {
    if (data.social.toCreate.includes(platformName)) return;
    update({ social: { ...data.social, toCreate: [...data.social.toCreate, platformName] } });
    setIsAddingCreate(false);
  };

  const removeCreatePlatform = (platformName: string) => {
    update({ social: { ...data.social, toCreate: data.social.toCreate.filter(p => p !== platformName) } });
  };

  const availableToAddCreate = SOCIAL_PLATFORMS.filter(p => !data.social.toCreate.includes(p.name));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex items-center">
        <h2 className="text-xl md:text-2xl font-black text-white">
          Redes Sociales y Mapa
        </h2>
      </div>

      <div className="space-y-12 animate-in fade-in duration-500">
        {/* --- EXISTING SECTION --- */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🔗</span>
            <div>
              <h3 className="font-black text-[#E5E7EB] text-lg">
                ¿Ya tienes redes sociales?
              </h3>
              <p className="text-xs text-[#6B7280]">Pega aquí los enlaces para conectarlos a tu sitio.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {[...data.social.existing].sort((a, b) => {
              const order = ['Facebook', 'Instagram'];
              const indexA = order.indexOf(a.platform);
              const indexB = order.indexOf(b.platform);
              if (indexA !== -1 && indexB !== -1) return indexA - indexB;
              if (indexA !== -1) return -1;
              if (indexB !== -1) return 1;
              return 0;
            }).map((item) => {
              const platformInfo = SOCIAL_PLATFORMS.find(p => p.name === item.platform) || { color: '#666', icon: 'Share2', name: item.platform };
              return (
                <div key={item.id} className="p-1.5 md:p-2 rounded-xl border border-white/10 bg-[#13121F] flex items-center gap-2 md:gap-3 shadow-sm animate-in fade-in overflow-hidden">
                  <div className="p-1.5 md:p-2 rounded-lg bg-[#1D1B2E] border border-white/5 shrink-0">
                    {getIcon(platformInfo.icon as any, platformInfo.color as any)}
                  </div>
                  <input
                    type="url"
                    placeholder={`URL de tu ${item.platform}...`}
                    className="min-w-0 flex-grow py-2 md:p-3 rounded-lg border-0 bg-transparent text-sm focus:ring-0 outline-none"
                    value={item.url}
                    onChange={(e) => {
                      const newExisting = data.social.existing.map(s => s.id === item.id ? { ...s, url: e.target.value } : s);
                      update({ social: { ...data.social, existing: newExisting } });
                    }}
                  />
                  <button
                    onClick={() => removeExistingPlatform(item.platform)}
                    className="p-1.5 md:p-2 text-gray-300 hover:text-red-500 transition-colors shrink-0"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })}

            {/* Add Button Existing */}
            <div className="relative">
              {!isAddingExisting ? (
                <button
                  onClick={() => setIsAddingExisting(true)}
                  className="flex items-center gap-2 text-sm font-bold text-tecno-purple hover:text-yellow-600 transition-colors px-2 py-1"
                >
                  <Plus size={16} /> Agregar otra red social
                </button>
              ) : (
                <div className="absolute top-0 left-0 z-10 w-full md:w-72 bg-[#13121F] rounded-xl shadow-xl border border-white/5 p-2 animate-in zoom-in-95">
                  <div className="text-xs font-bold text-[#6B7280] px-2 py-1 mb-1 uppercase">Seleccionar red</div>
                  <div className="max-h-64 overflow-y-auto space-y-1">
                    {availableToAddExisting.map(p => (
                      <button
                        key={p.id}
                        onClick={() => addExistingPlatform(p.name)}
                        className="w-full text-left px-3 py-2 hover:bg-[#1D1B2E] rounded-lg flex items-center gap-3 transition-colors"
                      >
                        {getIcon(p.icon as any, p.color as any)}
                        <span className="text-sm font-medium">{p.name}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setIsAddingExisting(false)}
                    className="w-full text-center text-xs text-[#6B7280] mt-2 py-1 hover:text-[#9CA3AF] border-t border-white/5 pt-2"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>


        {/* --- CREATE SECTION (Moved Up) --- */}
        <section className="bg-tecno-purple/5 p-4 md:p-6 rounded-3xl border border-tecno-purple/20">
          <div className="flex flex-col gap-2 mb-4 md:mb-6">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📱</span>
              <h3 className="font-black text-white text-lg md:text-xl">
                Crea nuevas redes
              </h3>
              <span className="bg-tecno-purple text-white text-xs font-bold px-2 py-1 rounded-lg shadow-sm">
                ${SOCIAL_CREATION_PRICE.toLocaleString('es-CL')} c/u
              </span>
            </div>

            <p className="text-xs text-[#8A8F9C] leading-snug pl-9">
              Te las entregamos configuradas y listas para usar. <br />
              <span className="font-bold text-tecno-purple">Incluye: Configuración + Foto Perfil + Foto Portada + Foto 1era Publicación.</span>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {/* Render selected "to create" items */}
            {data.social.toCreate.map(platformName => {
              const p = SOCIAL_PLATFORMS.find(pl => pl.name === platformName) || { name: platformName, description: '', color: '#000', icon: 'Share2' };
              return (
                <div key={p.name} className="p-3 md:p-4 rounded-xl border border-tecno-purple bg-[#13121F] shadow-sm flex items-center justify-between gap-3 animate-in fade-in relative">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="flex-shrink-0">
                      {getIcon(p.icon as any, p.color as any)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white truncate">{p.name}</span>
                        <span className="text-[10px] bg-tecno-purple/10 text-tecno-purple font-bold px-1.5 py-0.5 rounded border border-tecno-purple/20 whitespace-nowrap">+ ${SOCIAL_CREATION_PRICE.toLocaleString('es-CL')}</span>
                      </div>
                      <p className="text-[10px] md:text-xs text-[#6B7280] leading-tight mt-0.5">{p.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeCreatePlatform(p.name)}
                    className="p-1.5 text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })}

            {/* Add Button Create */}
            <div className="relative mt-2">
              {!isAddingCreate ? (
                <button
                  onClick={() => setIsAddingCreate(true)}
                  className="w-full py-3 rounded-xl border-2 border-dashed border-white/20 bg-[#13121F]/50 text-[#6B7280] font-bold hover:border-tecno-purple hover:text-tecno-purple hover:bg-[#13121F] transition-all flex items-center justify-center gap-2"
                >
                  <Plus size={20} /> Agregar red para crear
                </button>
              ) : (
                <div className="w-full bg-[#13121F] rounded-xl shadow-xl border border-white/5 p-2 animate-in zoom-in-95">
                  <div className="text-xs font-bold text-[#6B7280] px-2 py-1 mb-1 uppercase">Seleccionar red para crear</div>
                  <div className="max-h-64 overflow-y-auto space-y-1">
                    {availableToAddCreate.map(p => (
                      <button
                        key={p.id}
                        onClick={() => addCreatePlatform(p.name)}
                        className="w-full text-left px-3 py-2 hover:bg-[#1D1B2E] rounded-lg flex items-center gap-3 transition-colors"
                      >
                        {getIcon(p.icon as any, p.color as any)}
                        <div className="min-w-0">
                          <span className="text-sm font-bold block text-white">{p.name}</span>
                          <span className="text-[10px] text-[#8A8F9C] block leading-tight mt-0.5">{p.description}</span>
                        </div>
                      </button>
                    ))}
                    {availableToAddCreate.length === 0 && (
                      <div className="text-xs text-[#6B7280] px-2">Ya has seleccionado todas las redes disponibles.</div>
                    )}
                  </div>
                  <button
                    onClick={() => setIsAddingCreate(false)}
                    className="w-full text-center text-xs text-[#6B7280] mt-2 py-1 hover:text-[#9CA3AF] border-t border-white/5 pt-2"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>


        {/* --- GOOGLE MAPS SECTION (Moved Down) --- */}
        <section className="bg-[#13121F] border border-white/10 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-xl">📍</div>
            <div>
              <h3 className="font-black text-[#E5E7EB] text-lg">Google Maps</h3>
              <p className="text-xs text-[#6B7280] font-medium">¿Tu negocio ya aparece en Google?</p>
            </div>
          </div>

          <div className="flex gap-4 mb-4">
            <button
              onClick={() => {
                setHasGoogleMaps(true);
                update({ social: { ...data.social, googleMaps: false } }); // If they have it, they don't need creation
              }}
              className={`flex-1 py-3 px-4 rounded-xl border-2 font-bold text-sm transition-all flex items-center justify-center gap-2 ${hasGoogleMaps === true ? 'border-green-500 bg-green-50 text-green-700' : 'border-white/5 bg-[#1D1B2E] text-[#6B7280] hover:border-white/10'}`}
            >
              <CheckCircle2 size={18} /> Sí, ya tengo
            </button>
            <button
              onClick={() => {
                setHasGoogleMaps(false);
                // Don't auto-set googleMaps logic yet, let them click the offer
              }}
              className={`flex-1 py-3 px-4 rounded-xl border-2 font-bold text-sm transition-all flex items-center justify-center gap-2 ${hasGoogleMaps === false ? 'border-red-500 bg-red-50 text-red-700' : 'border-white/5 bg-[#1D1B2E] text-[#6B7280] hover:border-white/10'}`}
            >
              <XCircle size={18} /> No tengo
            </button>
          </div>

          {hasGoogleMaps === true && (
            <div className="animate-in fade-in slide-in-from-top-2">
              <label className="block text-xs font-bold text-[#D1D5DB] mb-2">Pega aquí el enlace de tu ficha:</label>
              <input
                type="url"
                placeholder="https://maps.google.com/..."
                className="w-full p-4 rounded-xl border border-white/10 bg-[#1D1B2E] focus:bg-[#13121F] focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                value={data.social.googleMapsUrl || ''}
                onChange={(e) => update({ social: { ...data.social, googleMapsUrl: e.target.value } })}
              />
            </div>
          )}

          {hasGoogleMaps === false && (
            <div className="animate-in fade-in slide-in-from-top-2 bg-tecno-purple/5 border border-tecno-purple/20 p-4 rounded-xl">
              <p className="text-sm text-[#E5E7EB] mb-3 font-medium">
                🌟 <strong>¡Recomendación TecnoVerse!</strong><br />
                Tener una ficha de Google Maps es <strong>esencial</strong> para recibir llamadas, aparecer en búsquedas locales y generar confianza.
              </p>

              <label className={`flex flex-col md:flex-row md:items-start md:justify-between p-4 rounded-xl border-2 cursor-pointer transition-all gap-4 ${data.social.googleMaps ? 'bg-[#13121F] border-tecno-purple shadow-sm' : 'bg-[#13121F]/50 border-tecno-purple/20'}`}>
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    className="w-5 h-5 flex-shrink-0 accent-tecno-purple mt-1"
                    checked={data.social.googleMaps}
                    onChange={(e) => update({ social: { ...data.social, googleMaps: e.target.checked } })}
                  />
                  <div>
                    <span className="font-black text-white block leading-tight mb-1">Crear mi Ficha de Negocio</span>
                    <span className="text-xs text-[#8A8F9C] leading-tight block">Configuración profesional completa + Verificación Técnica.</span>
                    <span className="text-[10px] text-[#6B7280] italic block mt-1">* Sujeto a disponibilidad y condiciones técnicas.</span>
                  </div>
                </div>
                <div className="pl-8 md:pl-0">
                  <span className="font-bold text-tecno-purple text-sm bg-tecno-purple/10 px-2 py-1 rounded-lg border border-tecno-purple/20 inline-block whitespace-nowrap">+ ${GOOGLE_MAPS_PRICE.toLocaleString('es-CL')}</span>
                </div>
              </label>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Step9Social;
