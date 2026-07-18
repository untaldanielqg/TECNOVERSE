import React, { useState } from 'react';
import { WizardData } from '../../types';
import { Info, Check, X, FileText, Users, Image, PenTool, Layout, MessageCircle, HelpCircle, Briefcase, Plus, ArrowRight, AlertTriangle } from 'lucide-react';


interface Props {
    data: WizardData;
    update: (updates: Partial<WizardData>) => void;
    onNext: () => void;
    onPrev: () => void;
    sectionName: string;
    stepIndex: number;
    error?: string;
    errors?: { [key: string]: string };
}

const MainToggle = ({ label, value, onChange }: { label: string, value: boolean | undefined, onChange: (val: boolean) => void }) => (
    <div className="space-y-2 mb-4">
        <label className="block text-[10px] font-black text-[#6B7280] uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
            {label}
        </label>
        <div className="grid grid-cols-2 gap-2">
            <button
                onClick={() => onChange(true)}
                className={`p-2 rounded-xl border-2 flex items-center gap-3 transition-all duration-300 relative overflow-hidden group ${value === true ? 'border-tecno-purple bg-[#13121F] shadow-md shadow-tecno-purple/10 scale-[1.01]' : 'border-white/5 hover:border-white/10 hover:bg-[#1D1B2E]'}`}
            >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${value === true ? 'bg-tecno-purple text-white' : 'bg-[#27253D] text-[#6B7280] group-hover:bg-[#13121F] group-hover:text-[#9CA3AF]'}`}>
                    <Check size={16} />
                </div>
                <span className={`font-bold text-sm leading-tight text-left ${value === true ? 'text-white' : 'text-[#8A8F9C]'}`}>
                    Sí, incluir
                </span>
            </button>

            <button
                onClick={() => {
                    onChange(false);
                }}
                className={`p-2 rounded-xl border-2 flex items-center gap-3 transition-all duration-300 relative overflow-hidden group ${value === false ? 'border-black bg-[#13121F] shadow-md scale-[1.01]' : 'border-white/5 hover:border-white/10 hover:bg-[#1D1B2E]'}`}
            >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${value === false ? 'bg-black text-white' : 'bg-[#27253D] text-[#6B7280] group-hover:bg-[#13121F] group-hover:text-[#9CA3AF]'}`}>
                    <X size={16} />
                </div>
                <span className={`font-bold text-sm leading-tight text-left ${value === false ? 'text-white' : 'text-[#8A8F9C]'}`}>
                    No, omitir
                </span>
            </button>
        </div>
    </div>
);

// Note component removed as requested

// Common Input Wrapper to apply styles consistently
const InputWrapper = ({ label, error, children, required }: { label: string, error?: string | boolean, children: React.ReactNode, required?: boolean }) => (
    <div className="group">
        <label className="block text-[10px] font-black text-[#6B7280] uppercase tracking-widest mb-1 group-focus-within:text-tecno-purple transition-colors">
            {label} {required && <span className="text-tecno-purple ml-1">*</span>}
        </label>
        {children}
        {typeof error === 'string' && error && (
            <p className="text-red-500 text-xs mt-1.5 font-bold animate-in fade-in slide-in-from-top-1 flex items-center gap-1.5">
                <AlertTriangle size={14} className="text-amber-500 shrink-0" />
                <span>{error}</span>
            </p>
        )}
    </div>
);

// Standard Input Class - COMPACT VERSION
const getInputClass = (isError?: boolean) => `w-full px-3 py-2.5 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none text-base font-bold focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${isError ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'}`;

const StepDynamicSection: React.FC<Props> = ({ data, update, onNext, onPrev, sectionName, stepIndex, error, errors }) => {
    const currentDetails = data.dynamicSectionDetails?.[sectionName] || {};

    // Helper to get field error based on step index, item index, and field name
    // Keys match those generated in App.tsx: dynamic_${stepIndex}_${index}_${field}
    const getFieldError = (index: number, field: string) => {
        return errors?.[`dynamic_${stepIndex}_${index}_${field}`];
    };

    const handleUpdate = (field: string, value: any) => {
        update({
            dynamicSectionDetails: {
                ...(data.dynamicSectionDetails || {}),
                [sectionName]: {
                    ...currentDetails,
                    [field]: value
                }
            }
        });
    };

    const renderContent = () => {
        const isActive = currentDetails.active === true;

        switch (sectionName) {
            case 'Reseñas': {
                const reviews = currentDetails.reviews || (currentDetails.clientName ? [{ id: 1, clientName: currentDetails.clientName, reviewText: currentDetails.reviewText }] : [{ id: 1, clientName: '', reviewText: '' }]);

                const updateReview = (index: number, field: string, value: string) => {
                    const newReviews = [...reviews];
                    newReviews[index] = { ...newReviews[index], [field]: value };

                    const updates: any = { reviews: newReviews };

                    if (index === 0) {
                        updates.clientName = newReviews[0].clientName;
                        updates.reviewText = newReviews[0].reviewText;
                    }

                    update({
                        dynamicSectionDetails: {
                            ...(data.dynamicSectionDetails || {}),
                            [sectionName]: {
                                ...currentDetails,
                                ...updates
                            }
                        }
                    });
                };

                const addReview = () => {
                    if (reviews.length < 3) {
                        const newReviews = [...reviews, { id: Date.now(), clientName: '', reviewText: '' }];
                        handleUpdate('reviews', newReviews);
                    }
                };

                const removeReview = (index: number) => {
                    const newReviews = reviews.filter((_: any, i: number) => i !== index);

                    const updates: any = { reviews: newReviews };

                    if (index === 0) {
                        if (newReviews.length > 0) {
                            updates.clientName = newReviews[0].clientName;
                            updates.reviewText = newReviews[0].reviewText;
                        } else {
                            updates.clientName = '';
                            updates.reviewText = '';
                        }
                    } else if (index === 0 && newReviews.length > 0) {
                        // Edge case if removing index 0, new index 0 takes over (handled above)
                    }

                    update({
                        dynamicSectionDetails: {
                            ...(data.dynamicSectionDetails || {}),
                            [sectionName]: {
                                ...currentDetails,
                                ...updates
                            }
                        }
                    });
                };

                return (
                    <div className="space-y-6">
                        <MainToggle label="¿Deseas mostrar reseñas de clientes?" value={currentDetails.active} onChange={(val) => handleUpdate('active', val)} />

                        {isActive && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                                {reviews.map((review: any, index: number) => (
                                    <div key={review.id || index} className="relative p-4 bg-[#13121F] rounded-2xl border-2 border-white/5 shadow-sm group hover:border-white/10 transition-all">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Reseña {index + 1}</span>
                                            {reviews.length > 1 && (
                                                <button
                                                    onClick={() => removeReview(index)}
                                                    className="text-[#6B7280] hover:text-red-500 transition-colors p-1"
                                                >
                                                    <X size={16} />
                                                </button>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            <InputWrapper label="Nombre del cliente" required={true} error={getFieldError(index, 'clientName')}>
                                                <input
                                                    type="text"
                                                    value={review.clientName || ''}
                                                    onChange={(e) => updateReview(index, 'clientName', e.target.value)}
                                                    className={getInputClass(!!getFieldError(index, 'clientName'))}
                                                    placeholder="Ej: Juan Pérez"
                                                />
                                            </InputWrapper>

                                            <InputWrapper label="Mensaje de la reseña" required={true} error={getFieldError(index, 'reviewText')}>
                                                <textarea
                                                    value={review.reviewText || ''}
                                                    onChange={(e) => updateReview(index, 'reviewText', e.target.value)}
                                                    className={getInputClass(!!getFieldError(index, 'reviewText')) + " min-h-[80px] text-sm"}
                                                    placeholder="Texto de la reseña..."
                                                />
                                            </InputWrapper>
                                        </div>
                                    </div>
                                ))}

                                {reviews.length < 3 && (
                                    <button
                                        onClick={addReview}
                                        className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-[#8A8F9C] font-bold text-sm hover:border-tecno-purple hover:text-tecno-purple hover:bg-tecno-purple/5 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Plus size={18} />
                                        Agregar otra reseña (Máx. 3)
                                    </button>
                                )}

                                <div className="p-3 bg-[#1D1B2E] rounded-xl border border-white/5 flex items-center justify-between">
                                    <label className="text-[10px] font-black text-[#6B7280] uppercase tracking-widest">¿Tienes capturas?</label>
                                    <div className="flex gap-2">
                                        <button onClick={() => handleUpdate('hasEvidence', true)} className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all ${currentDetails.hasEvidence === true ? 'bg-black text-white border-black' : 'bg-[#13121F] text-[#9CA3AF] border-white/10'}`}>Sí</button>
                                        <button onClick={() => handleUpdate('hasEvidence', false)} className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all ${currentDetails.hasEvidence === false ? 'bg-black text-white border-black' : 'bg-[#13121F] text-[#9CA3AF] border-white/10'}`}>No</button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                );
            }


            case 'Clientes': {
                // Initialize clients array, migrating legacy single-field data if necessary
                const clients = currentDetails.clients || (
                    currentDetails.companyName
                        ? [{ id: 1, name: currentDetails.companyName, description: currentDetails.clientDesc, workType: currentDetails.workType }]
                        : [{ id: 1, name: '', description: '', workType: '' }]
                );

                const updateClient = (index: number, field: string, value: string) => {
                    const newClients = [...clients];
                    newClients[index] = { ...newClients[index], [field]: value };

                    // Sync legacy fields for the first item for backward compatibility (optional but safe)
                    const updates: any = { clients: newClients };
                    if (index === 0) {
                        updates.companyName = newClients[0].name;
                        updates.clientDesc = newClients[0].description;
                        updates.workType = newClients[0].workType;
                    }

                    handleUpdate('clients', newClients);
                };

                const addClient = () => {
                    if (clients.length < 6) {
                        const newClients = [...clients, { id: Date.now(), name: '', description: '', workType: '' }];
                        handleUpdate('clients', newClients);
                    }
                };

                const removeClient = (index: number) => {
                    const newClients = clients.filter((_: any, i: number) => i !== index);

                    // If removing the last item, ensure at least one empty item remains or handle empty state
                    // Logic similar to reviews: if empty, maybe reset to clear

                    if (newClients.length === 0) {
                        // Decide if we want to enforce at least one or allow empty. 
                        // "Reseñas" logic enforced at least one empty if it was the last one being cleared? 
                        // Actually Reseñas logic logic was: if index 0, update legacy. 
                        // Let's allow empty if user deletes all, but maybe re-initialize if they toggle on/off?
                        // For now, let's just update.
                    }

                    handleUpdate('clients', newClients);
                };

                return (
                    <div className="space-y-6">
                        <MainToggle label="¿Has trabajado con clientes o empresas?" value={currentDetails.active} onChange={(val) => handleUpdate('active', val)} />

                        {isActive && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                                {clients.map((client: any, index: number) => (
                                    <div key={client.id || index} className="relative p-4 bg-[#13121F] rounded-2xl border-2 border-white/5 shadow-sm group hover:border-white/10 transition-all">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Cliente {index + 1}</span>
                                            {clients.length > 1 && (
                                                <button
                                                    onClick={() => removeClient(index)}
                                                    className="text-[#6B7280] hover:text-red-500 transition-colors p-1"
                                                >
                                                    <X size={16} />
                                                </button>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            <InputWrapper label="Nombre de la empresa" required={true} error={getFieldError(index, 'name')}>
                                                <input
                                                    type="text"
                                                    value={client.name || ''}
                                                    onChange={(e) => updateClient(index, 'name', e.target.value)}
                                                    className={getInputClass(!!getFieldError(index, 'name'))}
                                                    placeholder="Ej: Google, Coca-Cola..."
                                                />
                                            </InputWrapper>
                                            <InputWrapper label="Descripción breve del cliente (Opcional)">
                                                <input
                                                    type="text"
                                                    value={client.description || ''}
                                                    onChange={(e) => updateClient(index, 'description', e.target.value)}
                                                    className={getInputClass()}
                                                    placeholder="Ej: Soluciones tecnológicas para minería"
                                                />
                                            </InputWrapper>
                                            <InputWrapper label="Tipo de trabajo realizado (Opcional)">
                                                <input
                                                    type="text"
                                                    value={client.workType || ''}
                                                    onChange={(e) => updateClient(index, 'workType', e.target.value)}
                                                    className={getInputClass()}
                                                    placeholder="Ej: Desarrollo web y branding"
                                                />
                                            </InputWrapper>
                                        </div>
                                    </div>
                                ))}

                                {clients.length < 6 && (
                                    <button
                                        onClick={addClient}
                                        className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-[#8A8F9C] font-bold text-sm hover:border-tecno-purple hover:text-tecno-purple hover:bg-tecno-purple/5 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Plus size={18} />
                                        Agregar otro cliente
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                );
            }

            case 'Proyectos': {
                const projects = currentDetails.projects || [{ id: 1, name: '', description: '', url: '' }];

                const updateProject = (index: number, field: string, value: string) => {
                    const newProjects = [...projects];
                    newProjects[index] = { ...newProjects[index], [field]: value };
                    handleUpdate('projects', newProjects);
                };

                const addProject = () => {
                    if (projects.length < 6) {
                        const newProjects = [...projects, { id: Date.now(), name: '', description: '', url: '' }];
                        handleUpdate('projects', newProjects);
                    }
                };

                const removeProject = (index: number) => {
                    const newProjects = projects.filter((_: any, i: number) => i !== index);
                    handleUpdate('projects', newProjects);
                };

                return (
                    <div className="space-y-6">
                        <MainToggle label="¿Deseas mostrar trabajos o proyectos?" value={currentDetails.active} onChange={(val) => handleUpdate('active', val)} />

                        {isActive && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                                {projects.map((project: any, index: number) => (
                                    <div key={project.id || index} className="relative p-4 bg-[#13121F] rounded-2xl border-2 border-white/5 shadow-sm group hover:border-white/10 transition-all">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Proyecto {index + 1}</span>
                                            {projects.length > 1 && (
                                                <button
                                                    onClick={() => removeProject(index)}
                                                    className="text-[#6B7280] hover:text-red-500 transition-colors p-1"
                                                >
                                                    <X size={16} />
                                                </button>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            <InputWrapper label="Nombre del proyecto" required={true} error={getFieldError(index, 'name')}>
                                                <input
                                                    type="text"
                                                    value={project.name || ''}
                                                    onChange={(e) => updateProject(index, 'name', e.target.value)}
                                                    className={getInputClass(!!getFieldError(index, 'name'))}
                                                    placeholder="Ej: Rediseño Web Corporativo"
                                                />
                                            </InputWrapper>
                                            <InputWrapper label="Descripción breve (Opcional)">
                                                <input
                                                    type="text"
                                                    value={project.description || ''}
                                                    onChange={(e) => updateProject(index, 'description', e.target.value)}
                                                    className={getInputClass()}
                                                    placeholder="Ej: Aumento de leads en un 200%"
                                                />
                                            </InputWrapper>
                                            <InputWrapper label="Enlace / URL (Opcional)">
                                                <input
                                                    type="text"
                                                    value={project.url || ''}
                                                    onChange={(e) => updateProject(index, 'url', e.target.value)}
                                                    className={getInputClass()}
                                                    placeholder="Ej: www.ejemplo.com"
                                                />
                                            </InputWrapper>
                                        </div>
                                    </div>
                                ))}

                                {projects.length < 6 && (
                                    <button
                                        onClick={addProject}
                                        className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-[#8A8F9C] font-bold text-sm hover:border-tecno-purple hover:text-tecno-purple hover:bg-tecno-purple/5 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Plus size={18} />
                                        Agregar otro proyecto (Máx. 6)
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                );
            }

            case 'Galería': {
                const categories = currentDetails.galleryCategories || (
                    currentDetails.galleryType
                        ? [{ id: 1, name: currentDetails.galleryType, description: '', itemCount: '' }]
                        : [{ id: 1, name: '', description: '', itemCount: '' }]
                );

                const updateCategory = (index: number, field: string, value: string) => {
                    const newItems = [...categories];
                    newItems[index] = { ...newItems[index], [field]: value };

                    handleUpdate('galleryCategories', newItems);
                };

                const addCategory = () => {
                    if (categories.length < 6) {
                        const newItems = [...categories, { id: Date.now(), name: '', description: '', itemCount: '' }];
                        handleUpdate('galleryCategories', newItems);
                    }
                };

                const removeCategory = (index: number) => {
                    const newItems = categories.filter((_: any, i: number) => i !== index);
                    handleUpdate('galleryCategories', newItems);
                };

                return (
                    <div className="space-y-6">
                        <MainToggle label="¿Incluir una galería visual en el sitio?" value={currentDetails.active} onChange={(val) => handleUpdate('active', val)} />

                        {isActive && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                                {categories.map((item: any, index: number) => (
                                    <div key={item.id || index} className="relative p-4 bg-[#13121F] rounded-2xl border-2 border-white/5 shadow-sm group hover:border-white/10 transition-all">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Categoría / Álbum {index + 1}</span>
                                            {categories.length > 1 && (
                                                <button
                                                    onClick={() => removeCategory(index)}
                                                    className="text-[#6B7280] hover:text-red-500 transition-colors p-1"
                                                >
                                                    <X size={16} />
                                                </button>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            <InputWrapper label="Nombre de la Categoría / Álbum" required={true} error={getFieldError(index, 'name')}>
                                                <input
                                                    type="text"
                                                    value={item.name || ''}
                                                    onChange={(e) => updateCategory(index, 'name', e.target.value)}
                                                    className={getInputClass(!!getFieldError(index, 'name'))}
                                                    placeholder="Ej: Bodas, Retratos, Productos..."
                                                />
                                            </InputWrapper>

                                            <div className="grid grid-cols-2 gap-4">
                                                <InputWrapper label="Descripción (Opcional)">
                                                    <input
                                                        type="text"
                                                        value={item.description || ''}
                                                        onChange={(e) => updateCategory(index, 'description', e.target.value)}
                                                        className={getInputClass()}
                                                        placeholder="Ej: Fotos de la temporada 2024"
                                                    />
                                                </InputWrapper>
                                                <InputWrapper label="Cantidad de fotos (Máx. 5)">
                                                    <input
                                                        type="text"
                                                        value={item.itemCount || ''}
                                                        onChange={(e) => updateCategory(index, 'itemCount', e.target.value)}
                                                        className={getInputClass()}
                                                        placeholder="Ej: 5"
                                                    />
                                                </InputWrapper>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {categories.length < 6 && (
                                    <button
                                        onClick={addCategory}
                                        className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-[#8A8F9C] font-bold text-sm hover:border-tecno-purple hover:text-tecno-purple hover:bg-tecno-purple/5 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Plus size={18} />
                                        Agregar otra categoría (Máx. 6)
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                );
            }

            case 'Llamados a la Acción (CTA)': {
                const ctas = currentDetails.ctas || (
                    (currentDetails.mainAction || currentDetails.secondaryAction)
                        ? [
                            ...(currentDetails.mainAction ? [{ id: 1, text: currentDetails.mainAction, actionType: 'whatsapp', value: '', isPrimary: true }] : []),
                            ...(currentDetails.secondaryAction ? [{ id: 2, text: currentDetails.secondaryAction, actionType: 'link', value: '', isPrimary: false }] : [])
                        ]
                        : [{ id: 1, text: '', actionType: 'whatsapp', value: '', isPrimary: true }]
                );

                const updateCTA = (index: number, field: string, value: any) => {
                    const newItems = [...ctas];
                    newItems[index] = { ...newItems[index], [field]: value };
                    handleUpdate('ctas', newItems);
                };

                const addCTA = () => {
                    if (ctas.length < 4) {
                        const newItems = [...ctas, { id: Date.now(), text: '', actionType: 'link', value: '', isPrimary: false }];
                        handleUpdate('ctas', newItems);
                    }
                };

                const removeCTA = (index: number) => {
                    const newItems = ctas.filter((_: any, i: number) => i !== index);
                    handleUpdate('ctas', newItems);
                };

                const ctaSuggestions = ["Contáctanos", "Agendar Reunión", "Cotizar Ahora", "Ver Catálogo", "Más Información", "Comprar", "Suscribirse", "Empezar", "Descargar", "Registrarme"];

                return (
                    <div className="space-y-6">
                        <MainToggle label="¿Incluir Llamados a la Acción?" value={currentDetails.active} onChange={(val) => handleUpdate('active', val)} />

                        {isActive && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                                {ctas.map((item: any, index: number) => (
                                    <div key={item.id || index} className="relative p-4 bg-[#13121F] rounded-2xl border-2 border-white/5 shadow-sm group hover:border-white/10 transition-all">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${item.isPrimary ? 'bg-black text-white' : 'bg-[#27253D] text-[#8A8F9C]'}`}>
                                                {item.isPrimary ? 'Acción Principal' : 'Acción Secundaria'}
                                            </span>
                                            {ctas.length > 1 && (
                                                <button
                                                    onClick={() => removeCTA(index)}
                                                    className="text-[#6B7280] hover:text-red-500 transition-colors p-1"
                                                >
                                                    <X size={16} />
                                                </button>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            <InputWrapper label="Texto del Botón" required={true} error={getFieldError(index, 'text')}>
                                                <input
                                                    type="text"
                                                    value={item.text || ''}
                                                    onChange={(e) => updateCTA(index, 'text', e.target.value)}
                                                    className={getInputClass(!!getFieldError(index, 'text'))}
                                                    placeholder={item.actionType === 'whatsapp' ? 'Ej: Hablar con asesor' : 'Ej: Ver Catálogo'}
                                                />
                                                <div className="mt-2 flex flex-wrap gap-2">
                                                    {ctaSuggestions.map(sug => (
                                                        <button
                                                            key={sug}
                                                            onClick={() => updateCTA(index, 'text', sug)}
                                                            className="text-[10px] font-bold px-2 py-1 rounded-md bg-[#27253D] text-[#8A8F9C] hover:bg-tecno-purple/10 hover:text-tecno-purple transition-colors"
                                                        >
                                                            {sug}
                                                        </button>
                                                    ))}
                                                </div>
                                            </InputWrapper>

                                            <div className="flex flex-col md:grid md:grid-cols-2 gap-4">
                                                <InputWrapper label="Tipo de Acción">
                                                    <select
                                                        value={item.actionType || 'whatsapp'}
                                                        onChange={(e) => updateCTA(index, 'actionType', e.target.value)}
                                                        className={getInputClass()}
                                                    >
                                                        <option value="whatsapp">WhatsApp</option>
                                                        <option value="form">Formulario</option>
                                                        <option value="link">Ir a un Link</option>
                                                        <option value="call">Llamar</option>
                                                        <option value="download">Descargar archivo</option>
                                                    </select>
                                                </InputWrapper>

                                                <InputWrapper label="Prioridad visual">
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => updateCTA(index, 'isPrimary', true)}

                                                            className={`flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-all ${item.isPrimary ? 'bg-black text-white border-black shadow-md transform scale-[1.02]' : 'bg-[#13121F] text-[#8A8F9C] border-white/10 hover:border-white/20'}`}
                                                        >
                                                            Principal
                                                        </button>
                                                        <button
                                                            onClick={() => updateCTA(index, 'isPrimary', false)}
                                                            className={`flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-all ${!item.isPrimary ? 'bg-[#13121F] text-[#F3F4F6] border-white/20 shadow-sm' : 'bg-[#1D1B2E] text-[#6B7280] border-white/5'}`}
                                                        >
                                                            Secundaria
                                                        </button>
                                                    </div>
                                                </InputWrapper>
                                            </div>

                                            {item.actionType !== 'form' && (
                                                <InputWrapper label={
                                                    item.actionType === 'whatsapp' || item.actionType === 'call' ? 'Número de destino' : 'Enlace / URL'
                                                } required={true}>
                                                    <input
                                                        type="text"
                                                        value={item.value || ''}
                                                        onChange={(e) => updateCTA(index, 'value', e.target.value)}
                                                        className={getInputClass()}
                                                        placeholder={
                                                            item.actionType === 'link' ? 'https://...' : '+56 9...'
                                                        }
                                                    />
                                                </InputWrapper>
                                            )}
                                        </div>
                                    </div>
                                ))}

                                <button
                                    onClick={addCTA}
                                    className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-[#8A8F9C] font-bold text-sm hover:border-tecno-purple hover:text-tecno-purple hover:bg-tecno-purple/5 transition-all flex items-center justify-center gap-2"
                                >
                                    <Plus size={18} />
                                    Agregar otro botón
                                </button>
                            </div>
                        )}
                    </div>
                );
            }

            case 'Proceso de Trabajo': {
                const steps = currentDetails.workSteps || [
                    { id: 1, title: 'Diagnóstico', description: '' },
                    { id: 2, title: 'Propuesta', description: '' },
                    { id: 3, title: 'Ejecución', description: '' }
                ];

                const updateStep = (index: number, field: string, value: string) => {
                    const newItems = [...steps];
                    newItems[index] = { ...newItems[index], [field]: value };

                    handleUpdate('workSteps', newItems);
                };

                const addStep = () => {
                    if (steps.length < 10) {
                        const newItems = [...steps, { id: Date.now(), title: '', description: '' }];
                        handleUpdate('workSteps', newItems);
                    }
                };

                const removeStep = (index: number) => {
                    const newItems = steps.filter((_: any, i: number) => i !== index);
                    handleUpdate('workSteps', newItems);
                };

                const stepSuggestions = ["Reunión Inicial", "Investigación", "Estrategia", "Diseño", "Desarrollo", "Revisión", "Lanzamiento", "Soporte", "Optimización", "Entrega"];

                return (
                    <div className="space-y-6">
                        <MainToggle label="¿Mostrar tu proceso de trabajo?" value={currentDetails.active} onChange={(val) => handleUpdate('active', val)} />

                        {isActive && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                                {steps.map((item: any, index: number) => (
                                    <div key={item.id || index} className="relative p-4 bg-[#13121F] rounded-2xl border-2 border-white/5 shadow-sm group hover:border-white/10 transition-all">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Paso {index + 1}</span>
                                            {steps.length > 2 && (
                                                <button
                                                    onClick={() => removeStep(index)}
                                                    className="text-[#6B7280] hover:text-red-500 transition-colors p-1"
                                                >
                                                    <X size={16} />
                                                </button>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            <InputWrapper label="Nombre del paso" required={true} error={getFieldError(index, 'title')}>
                                                <input
                                                    type="text"
                                                    value={item.title || ''}
                                                    onChange={(e) => updateStep(index, 'title', e.target.value)}
                                                    className={getInputClass(!!getFieldError(index, 'title'))}
                                                    placeholder="Ej: Reunión Inicial"
                                                />
                                                <div className="mt-2 flex flex-wrap gap-2">
                                                    {stepSuggestions.map(sug => (
                                                        <button
                                                            key={sug}
                                                            onClick={() => updateStep(index, 'title', sug)}
                                                            className="text-[10px] font-bold px-2 py-1 rounded-md bg-[#27253D] text-[#8A8F9C] hover:bg-tecno-purple/10 hover:text-tecno-purple transition-colors"
                                                        >
                                                            {sug}
                                                        </button>
                                                    ))}
                                                </div>
                                            </InputWrapper>

                                            <InputWrapper label="Descripción breve">
                                                <textarea
                                                    value={item.description || ''}
                                                    onChange={(e) => updateStep(index, 'description', e.target.value)}
                                                    className={getInputClass() + " min-h-[60px] text-sm"}
                                                    placeholder="Ej: Definimos los objetivos y alcance del proyecto..."
                                                />
                                            </InputWrapper>
                                        </div>
                                    </div>
                                ))}

                                <button
                                    onClick={addStep}
                                    className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-[#8A8F9C] font-bold text-sm hover:border-tecno-purple hover:text-tecno-purple hover:bg-tecno-purple/5 transition-all flex items-center justify-center gap-2"
                                >
                                    <Plus size={18} />
                                    Agregar otro paso (Máx. 10)
                                </button>
                            </div>
                        )}
                    </div>
                );
            }

            case 'Preguntas Frecuentes': {
                const faqItems = currentDetails.faqItems || (
                    currentDetails.faqText
                        ? [{ id: 1, question: 'Pregunta General', answer: currentDetails.faqText }]
                        : [{ id: 1, question: '', answer: '' }]
                );

                const updateFAQ = (index: number, field: string, value: string) => {
                    const newItems = [...faqItems];
                    newItems[index] = { ...newItems[index], [field]: value };

                    // Sync legacy for fallback
                    const updates: any = { faqItems: newItems };
                    if (index === 0) {
                        updates.faqText = newItems[0].answer;
                    }

                    handleUpdate('faqItems', newItems);
                };

                const addFAQ = () => {
                    if (faqItems.length < 8) {
                        const newItems = [...faqItems, { id: Date.now(), question: '', answer: '' }];
                        handleUpdate('faqItems', newItems);
                    }
                };

                const removeFAQ = (index: number) => {
                    const newItems = faqItems.filter((_: any, i: number) => i !== index);
                    handleUpdate('faqItems', newItems);
                };

                return (
                    <div className="space-y-6">
                        <MainToggle label="¿Incluir Preguntas Frecuentes?" value={currentDetails.active} onChange={(val) => handleUpdate('active', val)} />

                        {isActive && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                                <div className="p-4 bg-[#1D1B2E] rounded-xl border border-white/5">
                                    <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-3">¿Tienes preguntas definidas?</label>
                                    <div className="flex gap-3">
                                        <button onClick={() => handleUpdate('hasDefinedQuestions', true)} className={`px-4 py-2 rounded-lg border text-sm font-bold transition-all ${currentDetails.hasDefinedQuestions === true ? 'bg-black text-white border-black' : 'bg-[#13121F] text-[#9CA3AF] border-white/10'}`}>Sí</button>
                                        <button onClick={() => handleUpdate('hasDefinedQuestions', false)} className={`px-4 py-2 rounded-lg border text-sm font-bold transition-all ${currentDetails.hasDefinedQuestions === false ? 'bg-black text-white border-black' : 'bg-[#13121F] text-[#9CA3AF] border-white/10'}`}>No</button>
                                    </div>
                                </div>

                                {currentDetails.hasDefinedQuestions === true && (
                                    <div className="space-y-4">
                                        {faqItems.map((item: any, index: number) => (
                                            <div key={item.id || index} className="relative p-4 bg-[#13121F] rounded-2xl border-2 border-white/5 shadow-sm group hover:border-white/10 transition-all">
                                                <div className="flex justify-between items-center mb-3">
                                                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Pregunta {index + 1}</span>
                                                    {faqItems.length > 1 && (
                                                        <button
                                                            onClick={() => removeFAQ(index)}
                                                            className="text-[#6B7280] hover:text-red-500 transition-colors p-1"
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    )}
                                                </div>
                                                <div className="space-y-3">
                                                    <InputWrapper label="Pregunta" required={true} error={getFieldError(index, 'question')}>
                                                        <input
                                                            type="text"
                                                            value={item.question || ''}
                                                            onChange={(e) => updateFAQ(index, 'question', e.target.value)}
                                                            className={getInputClass(!!getFieldError(index, 'question'))}
                                                            placeholder="Ej: ¿Cuáles son los medios de pago?"
                                                        />
                                                    </InputWrapper>
                                                    <InputWrapper label="Respuesta" required={true} error={getFieldError(index, 'answer')}>
                                                        <textarea
                                                            value={item.answer || ''}
                                                            onChange={(e) => updateFAQ(index, 'answer', e.target.value)}
                                                            className={getInputClass(!!getFieldError(index, 'answer')) + " min-h-[80px] text-sm"}
                                                            placeholder="Respuesta aquí..."
                                                        />
                                                    </InputWrapper>
                                                </div>
                                            </div>
                                        ))}

                                        {faqItems.length < 8 && (
                                            <button
                                                onClick={addFAQ}
                                                className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-[#8A8F9C] font-bold text-sm hover:border-tecno-purple hover:text-tecno-purple hover:bg-tecno-purple/5 transition-all flex items-center justify-center gap-2"
                                            >
                                                <Plus size={18} />
                                                Agregar otra pregunta (Máx. 8)
                                            </button>
                                        )}
                                    </div>
                                )}

                                {currentDetails.hasDefinedQuestions === false && (
                                    <div className="p-4 bg-blue-50 text-blue-800 rounded-xl text-sm font-medium border border-blue-100 flex items-center gap-3">
                                        <Info size={20} />
                                        <span>Entendido. Nosotros propondremos las preguntas frecuentes más relevantes para tu negocio.</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                );
            }

            case 'Centro de Ayuda / Soporte': {
                const supportChannels = currentDetails.supportChannels || (
                    currentDetails.supportChannel
                        ? [{
                            id: 1,
                            type: currentDetails.supportChannel.toLowerCase(),
                            value: '',
                            availability: currentDetails.supportHours || ''
                        }]
                        : [{ id: 1, type: 'email', value: '', availability: '' }]
                );

                const updateChannel = (index: number, field: string, value: string) => {
                    const newChannels = [...supportChannels];
                    newChannels[index] = { ...newChannels[index], [field]: value };
                    handleUpdate('supportChannels', newChannels);
                };

                const addChannel = () => {
                    if (supportChannels.length < 2) {
                        const newChannels = [...supportChannels, { id: Date.now(), type: 'whatsapp', value: '', availability: '' }];
                        handleUpdate('supportChannels', newChannels);
                    }
                };

                const removeChannel = (index: number) => {
                    const newChannels = supportChannels.filter((_: any, i: number) => i !== index);
                    handleUpdate('supportChannels', newChannels);
                };

                return (
                    <div className="space-y-6">
                        <MainToggle label="¿Incluir Centro de Ayuda o Soporte?" value={currentDetails.active} onChange={(val) => handleUpdate('active', val)} />

                        {isActive && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                                {supportChannels.map((channel: any, index: number) => (
                                    <div key={channel.id || index} className="relative p-4 bg-[#13121F] rounded-2xl border-2 border-white/5 shadow-sm group hover:border-white/10 transition-all">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Canal {index + 1}</span>
                                            {supportChannels.length > 1 && (
                                                <button
                                                    onClick={() => removeChannel(index)}
                                                    className="text-[#6B7280] hover:text-red-500 transition-colors p-1"
                                                >
                                                    <X size={16} />
                                                </button>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            <InputWrapper label="Tipo de Canal">
                                                <select
                                                    value={channel.type || 'email'}
                                                    onChange={(e) => updateChannel(index, 'type', e.target.value)}
                                                    className={getInputClass()}
                                                >
                                                    <option value="email">Email</option>
                                                    <option value="whatsapp">WhatsApp</option>
                                                    <option value="phone">Teléfono / Celular</option>
                                                    <option value="form">Formulario Web</option>
                                                    <option value="chat">Chat en Vivo</option>
                                                </select>
                                            </InputWrapper>

                                            <InputWrapper
                                                label={
                                                    channel.type === 'email' ? 'Dirección de correo' :
                                                        channel.type === 'phone' || channel.type === 'whatsapp' ? 'Número de contacto' :
                                                            'Enlace / URL'
                                                }
                                                required={true}
                                                error={getFieldError(index, 'value')}
                                            >
                                                <input
                                                    type={channel.type === 'email' ? 'email' : 'text'}
                                                    value={channel.value || ''}
                                                    onChange={(e) => updateChannel(index, 'value', e.target.value)}
                                                    className={getInputClass(!!getFieldError(index, 'value'))}
                                                    placeholder={
                                                        channel.type === 'email' ? 'contacto@tuempresa.com' :
                                                            channel.type === 'phone' ? '+56 9 1234 5678' :
                                                                'www.tuempresa.com/soporte'
                                                    }
                                                />
                                            </InputWrapper>

                                            <InputWrapper label="Horario de atención (Opcional)">
                                                <input
                                                    type="text"
                                                    value={channel.availability || ''}
                                                    onChange={(e) => updateChannel(index, 'availability', e.target.value)}
                                                    className={getInputClass()}
                                                    placeholder="Ej: Lunes a Viernes 9am - 6pm"
                                                />
                                            </InputWrapper>
                                        </div>
                                    </div>
                                ))}

                                {supportChannels.length < 2 && (
                                    <button
                                        onClick={addChannel}
                                        className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-[#8A8F9C] font-bold text-sm hover:border-tecno-purple hover:text-tecno-purple hover:bg-tecno-purple/5 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Plus size={18} />
                                        Agregar otro canal (Máx. 2)
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                );
            }

            case 'Alianzas / Partners': {
                const partners = currentDetails.partners || [{ id: 1, name: '', description: '', website: '' }];

                const updatePartner = (index: number, field: string, value: string) => {
                    const newItems = [...partners];
                    newItems[index] = { ...newItems[index], [field]: value };

                    handleUpdate('partners', newItems);
                };

                const addPartner = () => {
                    if (partners.length < 6) {
                        const newItems = [...partners, { id: Date.now(), name: '', description: '', website: '' }];
                        handleUpdate('partners', newItems);
                    }
                };

                const removePartner = (index: number) => {
                    const newItems = partners.filter((_: any, i: number) => i !== index);
                    handleUpdate('partners', newItems);
                };

                return (
                    <div className="space-y-6">
                        <MainToggle label="¿Deseas mostrar alianzas o partners?" value={currentDetails.active} onChange={(val) => handleUpdate('active', val)} />

                        {isActive && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                                {partners.map((item: any, index: number) => (
                                    <div key={item.id || index} className="relative p-4 bg-[#13121F] rounded-2xl border-2 border-white/5 shadow-sm group hover:border-white/10 transition-all">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Partner / Aliado {index + 1}</span>
                                            {partners.length > 1 && (
                                                <button
                                                    onClick={() => removePartner(index)}
                                                    className="text-[#6B7280] hover:text-red-500 transition-colors p-1"
                                                >
                                                    <X size={16} />
                                                </button>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            <InputWrapper label="Nombre de la empresa / Partner" required={true} error={getFieldError(index, 'name')}>
                                                <input
                                                    type="text"
                                                    value={item.name || ''}
                                                    onChange={(e) => updatePartner(index, 'name', e.target.value)}
                                                    className={getInputClass(!!getFieldError(index, 'name'))}
                                                    placeholder="Ej: Microsoft, Google, Proveedor Local..."
                                                />
                                            </InputWrapper>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <InputWrapper label="Tipo de alianza (Opcional)">
                                                    <input
                                                        type="text"
                                                        value={item.description || ''}
                                                        onChange={(e) => updatePartner(index, 'description', e.target.value)}
                                                        className={getInputClass()}
                                                        placeholder="Ej: Tecnológico, Comercial..."
                                                    />
                                                </InputWrapper>
                                                <InputWrapper label="Sitio Web (Opcional)">
                                                    <input
                                                        type="text"
                                                        value={item.website || ''}
                                                        onChange={(e) => updatePartner(index, 'website', e.target.value)}
                                                        className={getInputClass()}
                                                        placeholder="www.partner.com"
                                                    />
                                                </InputWrapper>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {partners.length < 6 && (
                                    <button
                                        onClick={addPartner}
                                        className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-[#8A8F9C] font-bold text-sm hover:border-tecno-purple hover:text-tecno-purple hover:bg-tecno-purple/5 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Plus size={18} />
                                        Agregar otro partner (Máx. 6)
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                );
            }

            case 'Trabaja con Nosotros': {
                const vacancies = currentDetails.vacancies || [{ id: 1, position: '', modality: 'remoto', type: 'full_time', description: '' }];

                const updateVacancy = (index: number, field: string, value: string) => {
                    const newItems = [...vacancies];
                    newItems[index] = { ...newItems[index], [field]: value };
                    handleUpdate('vacancies', newItems);
                };

                const addVacancy = () => {
                    if (vacancies.length < 3) {
                        const newItems = [...vacancies, { id: Date.now(), position: '', modality: 'remoto', type: 'full_time', description: '' }];
                        handleUpdate('vacancies', newItems);
                    }
                };

                const removeVacancy = (index: number) => {
                    const newItems = vacancies.filter((_: any, i: number) => i !== index);
                    handleUpdate('vacancies', newItems);
                };

                return (
                    <div className="space-y-6">
                        <MainToggle label="¿Incluir 'Trabaja con Nosotros'?" value={currentDetails.active} onChange={(val) => handleUpdate('active', val)} />

                        {isActive && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                                <div className="p-4 bg-[#1D1B2E] rounded-xl border border-white/5">
                                    <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-3">¿Publicar vacantes activas?</label>
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <button onClick={() => handleUpdate('hasVacancies', true)} className={`flex-1 px-4 py-2 rounded-lg border text-xs sm:text-sm font-bold transition-all ${currentDetails.hasVacancies === true ? 'bg-black text-white border-black' : 'bg-[#13121F] text-[#9CA3AF] border-white/10'}`}>Sí, busco personal</button>
                                        <button onClick={() => handleUpdate('hasVacancies', false)} className={`flex-1 px-4 py-2 rounded-lg border text-xs sm:text-sm font-bold transition-all ${currentDetails.hasVacancies === false ? 'bg-black text-white border-black' : 'bg-[#13121F] text-[#9CA3AF] border-white/10'}`}>No por ahora</button>
                                    </div>
                                </div>

                                {currentDetails.hasVacancies === true && (
                                    <div className="space-y-4">
                                        {vacancies.map((item: any, index: number) => (
                                            <div key={item.id || index} className="relative p-4 bg-[#13121F] rounded-2xl border-2 border-white/5 shadow-sm group hover:border-white/10 transition-all">
                                                <div className="flex justify-between items-center mb-3">
                                                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Vacante {index + 1}</span>
                                                    {vacancies.length > 1 && (
                                                        <button
                                                            onClick={() => removeVacancy(index)}
                                                            className="text-[#6B7280] hover:text-red-500 transition-colors p-1"
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    )}
                                                </div>
                                                <div className="space-y-3">
                                                    <InputWrapper label="Cargo / Puesto" required={true} error={getFieldError(index, 'position')}>
                                                        <input
                                                            type="text"
                                                            value={item.position || ''}
                                                            onChange={(e) => updateVacancy(index, 'position', e.target.value)}
                                                            className={getInputClass(!!getFieldError(index, 'position'))}
                                                            placeholder="Ej: Diseñador UI/UX Senior"
                                                        />
                                                    </InputWrapper>

                                                    <div className="flex flex-col md:grid md:grid-cols-2 gap-4">
                                                        <InputWrapper label="Modalidad">
                                                            <select
                                                                value={item.modality || 'remoto'}
                                                                onChange={(e) => updateVacancy(index, 'modality', e.target.value)}
                                                                className={getInputClass()}
                                                            >
                                                                <option value="remoto">Remoto</option>
                                                                <option value="hibrido">Híbrido</option>
                                                                <option value="presencial">Presencial</option>
                                                            </select>
                                                        </InputWrapper>
                                                        <InputWrapper label="Tipo de jornada">
                                                            <select
                                                                value={item.type || 'full_time'}
                                                                onChange={(e) => updateVacancy(index, 'type', e.target.value)}
                                                                className={getInputClass()}
                                                            >
                                                                <option value="full_time">Full Time</option>
                                                                <option value="part_time">Part Time</option>
                                                                <option value="freelance">Freelance</option>
                                                                <option value="pasantia">Pasantía</option>
                                                            </select>
                                                        </InputWrapper>
                                                    </div>
                                                    <InputWrapper label="Requisitos breves (Opcional)">
                                                        <textarea
                                                            value={item.description || ''}
                                                            onChange={(e) => updateVacancy(index, 'description', e.target.value)}
                                                            className={getInputClass() + " min-h-[60px] text-sm"}
                                                            placeholder="Ej: Exp en Figma, Adobe Suite, Inglés..."
                                                        />
                                                    </InputWrapper>
                                                </div>
                                            </div>
                                        ))}

                                        {vacancies.length < 3 && (
                                            <button
                                                onClick={addVacancy}
                                                className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-[#8A8F9C] font-bold text-sm hover:border-tecno-purple hover:text-tecno-purple hover:bg-tecno-purple/5 transition-all flex items-center justify-center gap-2"
                                            >
                                                <Plus size={18} />
                                                Agregar otra vacante (Máx. 3)
                                            </button>
                                        )}
                                    </div>
                                )}

                                {currentDetails.hasVacancies === false && (
                                    <InputWrapper label="Tipo de perfiles buscados (General)">
                                        <input
                                            type="text"
                                            value={currentDetails.careerProfiles || ''}
                                            onChange={(e) => handleUpdate('careerProfiles', e.target.value)}
                                            className={getInputClass()}
                                            placeholder="Ej: Siempre buscamos talento comercial y creativo..."
                                        />
                                        <p className="text-xs text-[#6B7280] mt-1">Se mostrará un mensaje general para recepción de CVs espontáneos.</p>
                                    </InputWrapper>
                                )}
                            </div>
                        )}
                    </div>
                );
            }

            default:
                // Default fallback
                return (
                    <div className="space-y-4">
                        <MainToggle label={`¿Incluir contenido para ${sectionName}?`} value={currentDetails.active} onChange={(val) => handleUpdate('active', val)} />
                        {isActive && (
                            <textarea
                                value={currentDetails.generalText || ''}
                                onChange={(e) => handleUpdate('generalText', e.target.value)}
                                className={getInputClass()}
                                placeholder="Detalles adicionales..."
                            />
                        )}
                    </div>
                );
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500 pb-10">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 mb-2">
                    <span className="bg-gradient-to-r from-gray-100 to-gray-50 text-[#9CA3AF] text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider border border-white/10">
                        Opcional {stepIndex} de 4
                    </span>
                </div>
                {/* Title styled EXACTLY like Step3/11 */}
                <h2 className="text-2xl md:text-3xl font-black text-white">
                    Sobre: {sectionName}
                </h2>
                <p className="text-sm text-[#8A8F9C]">
                    Define el contenido de esta sección.
                </p>
            </div>

            <div className="animate-in fade-in duration-500">
                {/* Removed the big white card wrapper */}
                <div className="relative z-10">
                    {renderContent()}
                </div>

                {/* Error Message Styled Like Step3 */}
                {error && (
                    <p className="text-red-500 text-xs mt-2 font-bold ml-1 animate-in fade-in slide-in-from-top-1 text-center">
                        ⚠️ {error}
                    </p>
                )}
            </div>

        </div>
    );
};

export default StepDynamicSection;
