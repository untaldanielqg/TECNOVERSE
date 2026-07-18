import React, { useState } from 'react';
import { WizardData, ServiceItem } from '../../types';
import { Plus, X, Trash2, Briefcase, ShoppingBag, Layers, FileText, DollarSign, CreditCard, ChevronDown } from 'lucide-react';


interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  errors?: { [key: string]: string };
}

const Step16Offerings: React.FC<Props> = ({ data, update, onNext, onPrev, errors }) => {
  const [activeTab, setActiveTab] = useState<'services' | 'products' | 'plans'>('services');

  const maxItems = activeTab === 'services' ? 12 : activeTab === 'products' ? 20 : 6;

  const addItem = () => {
    if (data[activeTab].length >= maxItems) return;
    const newItem: ServiceItem = {
      id: Date.now().toString(),
      name: '',
      description: '',
      price: '',
      billingType: 'one_time',
      features: []
    };
    const key = activeTab;
    update({ [key]: [...data[key], newItem] });
  };


  const removeItem = (id: string) => {
    update({ [activeTab]: data[activeTab].filter((item: ServiceItem) => item.id !== id) });
  };

  const updateItem = (id: string, updates: Partial<ServiceItem>) => {
    const newList = data[activeTab].map((item: ServiceItem) =>
      item.id === id ? { ...item, ...updates } : item
    );
    update({ [activeTab]: newList });
  };

  // --- Logic for Plans Features ---
  const addFeature = (itemId: string, currentFeatures: string[]) => {
    updateItem(itemId, { features: [...(currentFeatures || []), ''] });
  };

  const updateFeature = (itemId: string, featureIndex: number, newValue: string, currentFeatures: string[]) => {
    const newFeatures = [...(currentFeatures || [])];
    newFeatures[featureIndex] = newValue;
    updateItem(itemId, { features: newFeatures });
  };

  const removeFeature = (itemId: string, featureIndex: number, currentFeatures: string[]) => {
    const newFeatures = (currentFeatures || []).filter((_, idx) => idx !== featureIndex);
    updateItem(itemId, { features: newFeatures });
  };

  const tabs = [
    { id: 'services', label: 'Servicios', icon: Briefcase, description: 'Lo que haces por tus clientes' },
    { id: 'products', label: 'Productos', icon: ShoppingBag, description: 'Lo que vendes físicamente' },
    { id: 'plans', label: 'Planes', icon: Layers, description: 'Paquetes o suscripciones' },
  ] as const;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl md:text-3xl font-black text-white">
            ¿Qué ofreces al mundo?
          </h2>
        </div>
        <p className="text-[#8A8F9C] text-sm">
          Define tu catálogo. Esto nos ayuda a estructurar tu sitio web con las secciones correctas.
        </p>
      </div>

      <div className="animate-in fade-in duration-500 space-y-6">
        <div className="flex p-1 bg-[#27253D]/50 rounded-2xl border border-white/5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group ${activeTab === tab.id
                ? 'bg-[#13121F] shadow-md text-white ring-1 ring-black/5'
                : 'text-[#6B7280] hover:bg-[#13121F]/50 hover:text-[#9CA3AF]'
                }`}
            >
              <tab.icon size={18} className={`transition-colors ${activeTab === tab.id ? 'text-tecno-purple' : 'text-[#6B7280] group-hover:text-[#8A8F9C]'}`} />
              <span className="text-xs font-bold tracking-wide">{tab.label}</span>
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-tecno-purple animate-in zoom-in-50 duration-300"></span>
              )}
            </button>
          ))}
        </div>

        <div className="space-y-6 min-h-[300px]">
          {data[activeTab].length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-white/5 rounded-3xl bg-[#1D1B2E]/50 group hover:border-tecno-purple/30 transition-colors">
              <div className="w-16 h-16 bg-[#13121F] rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform duration-300">
                {activeTab === 'services' && <Briefcase size={24} className="text-gray-300 group-hover:text-tecno-purple transition-colors" />}
                {activeTab === 'products' && <ShoppingBag size={24} className="text-gray-300 group-hover:text-tecno-purple transition-colors" />}
                {activeTab === 'plans' && <Layers size={24} className="text-gray-300 group-hover:text-tecno-purple transition-colors" />}
              </div>
              <h3 className="text-lg font-bold text-[#F3F4F6] mb-1">Aún no hay {tabs.find(t => t.id === activeTab)?.label.toLowerCase()}</h3>
              <p className="text-sm text-[#6B7280] max-w-xs mx-auto mb-6">
                {activeTab === 'services' && 'Agrega tus servicios principales para que los clientes sepan qué haces.'}
                {activeTab === 'products' && 'Lista tus productos estrella para mostrarlos en tu vitrina digital.'}
                {activeTab === 'plans' && 'Crea paquetes o planes para facilitar la decisión de compra.'}
              </p>
              <button
                onClick={addItem}
                className="bg-black text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg hover:bg-tecno-purple hover:text-white hover:scale-105 transition-all flex items-center gap-2"
              >
                <Plus size={16} />
                Agregar primer {activeTab.slice(0, -1)}
              </button>
            </div>
          ) : (
            <div className="grid gap-6">
              {data[activeTab].map((item: ServiceItem) => {
                const nameError = errors?.[`${activeTab}_${item.id}_name`];
                const descError = errors?.[`${activeTab}_${item.id}_description`];
                const priceError = errors?.[`${activeTab}_${item.id}_price`];

                return (
                  <div key={item.id} className="bg-[#13121F] p-6 rounded-2xl border border-white/5 shadow-sm hover:shadow-md transition-all group relative animate-in slide-in-from-bottom-2 duration-300">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute -top-3 -right-3 w-8 h-8 bg-[#13121F] border border-white/5 rounded-full text-gray-300 hover:text-red-500 hover:border-red-100 hover:shadow-md transition-all flex items-center justify-center z-10 opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={14} />
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      {/* Main Info */}
                      <div className="md:col-span-8 space-y-4">
                        <div>
                          <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                            <FileText size={10} /> Nombre <span className="text-tecno-purple">*</span>
                          </label>
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => updateItem(item.id, { name: e.target.value })}
                            placeholder={`Ej: ${activeTab === 'services' ? 'Consultoría Estratégica' : activeTab === 'products' ? 'Zapatillas Runner' : 'Plan Básico'}`}
                            className={`w-full text-lg font-bold text-white placeholder-gray-300 border-2 rounded-xl p-3 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 transition-all outline-none ${nameError ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                          />
                          {nameError && (
                            <p className="text-red-500 text-xs mt-2 font-bold ml-1">⚠️ {nameError}</p>
                          )}
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-1.5 block">
                            Descripción <span className="text-tecno-purple">*</span>
                          </label>
                          <textarea
                            value={item.description}
                            onChange={(e) => updateItem(item.id, { description: e.target.value })}
                            placeholder="Describe brevemente en qué consiste..."
                            className={`w-full text-sm text-[#D1D5DB] placeholder-gray-300 border-2 rounded-xl p-3 focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 bg-transparent resize-none h-auto min-h-[80px] outline-none transition-all ${descError ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`}
                            rows={2}
                          />
                          {descError && (
                            <p className="text-red-500 text-xs mt-2 font-bold ml-1">⚠️ {descError}</p>
                          )}
                        </div>

                        {/* FEATURES (Only for Plans) */}
                        {activeTab === 'plans' && (
                          <div className="mt-4 pt-4 border-t border-dashed border-white/5">
                            <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-3 flex items-center gap-1.5">
                              <Layers size={10} /> Incluye
                            </label>
                            <div className="space-y-2">
                              {(item.features || []).map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-2 group/feature">
                                  <span className="text-tecno-purple text-xs">●</span>
                                  <input
                                    type="text"
                                    value={feature}
                                    onChange={(e) => updateFeature(item.id, idx, e.target.value, item.features || [])}
                                    placeholder="Característica..."
                                    className="flex-grow text-sm border-none bg-transparent p-0 focus:ring-0 text-[#D1D5DB] placeholder-gray-300"
                                    autoFocus={feature === ''} // Autofocus on new features
                                  />
                                  <button
                                    onClick={() => removeFeature(item.id, idx, item.features || [])}
                                    className="text-gray-200 hover:text-red-400 opacity-0 group-hover/feature:opacity-100 transition-opacity"
                                  >
                                    <X size={14} />
                                  </button>
                                </div>
                              ))}
                              <button
                                onClick={() => addFeature(item.id, item.features || [])}
                                className="text-xs font-bold text-tecno-purple hover:text-white transition-colors flex items-center gap-1 mt-2"
                              >
                                <Plus size={12} /> Agregar item
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Pricing Info */}
                      <div className={`md:col-span-4 rounded-xl p-5 flex flex-col justify-between border-2 transition-all group-hover:border-tecno-purple/20 ${priceError ? 'bg-red-50 border-red-300' : 'bg-[#1D1B2E] border-dashed border-white/10'}`}>
                        {item.billingType !== 'quote' && (
                          <div className="animate-in fade-in slide-in-from-top-1">
                            <label className="text-[10px] font-black text-[#6B7280] uppercase tracking-widest mb-2 flex items-center gap-1.5">
                              <DollarSign size={12} strokeWidth={3} className="text-tecno-purple" /> Precio <span className="text-tecno-purple">*</span>
                            </label>
                            <div className="flex items-end gap-1 mb-4">
                              <span className="text-[#6B7280] font-bold text-2xl pb-1">$</span>
                              <input
                                type="text"
                                value={item.price}
                                onChange={(e) => {
                                  const rawValue = e.target.value.replace(/\D/g, '');
                                  const formatted = rawValue.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
                                  updateItem(item.id, { price: formatted });
                                }}
                                placeholder="0"
                                className="w-full bg-transparent border-none p-0 focus:ring-0 font-black text-4xl text-[#F3F4F6] outline-none placeholder-gray-200"
                              />
                            </div>
                            {priceError && (
                              <p className="text-red-500 text-xs font-bold -mt-2 mb-2 animate-pulse">⚠️ Obligatorio</p>
                            )}
                          </div>
                        )}

                        <div>
                          <label className="text-[10px] font-black text-[#6B7280] uppercase tracking-widest mb-2 flex items-center gap-1.5">
                            <CreditCard size={12} strokeWidth={3} /> Frecuencia
                          </label>
                          <div className="relative">
                            <select
                              value={item.billingType}
                              onChange={(e) => updateItem(item.id, { billingType: e.target.value as any })}
                              className="w-full appearance-none bg-[#13121F] rounded-xl border-2 border-white/5 text-sm font-bold text-[#D1D5DB] py-3 px-4 outline-none focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 transition-all cursor-pointer hover:border-white/20"
                            >
                              <option value="one_time">Pago Único</option>
                              <option value="monthly">Mensual</option>
                              <option value="annual">Anual</option>
                              <option value="per_plan">Por Proyecto</option>
                              <option value="quote">A Cotizar / Variable</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#6B7280]">
                              <ChevronDown size={16} strokeWidth={3} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {data[activeTab].length < maxItems && (
                <button
                  onClick={addItem}
                  className="w-full py-4 rounded-2xl border-2 border-dashed border-white/10 text-[#6B7280] hover:text-tecno-purple hover:border-tecno-purple hover:bg-tecno-purple/5 transition-all font-bold flex items-center justify-center gap-2 group"
                >
                  <div className="bg-[#27253D] text-[#6B7280] rounded-full p-1 group-hover:bg-tecno-purple group-hover:text-white transition-colors">
                    <Plus size={16} />
                  </div>
                  <span>Agregar otro {activeTab.slice(0, -1)} (Máx. {maxItems})</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>


    </div>
  );
};

export default Step16Offerings;
