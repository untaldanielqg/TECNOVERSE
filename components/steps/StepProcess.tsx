import React, { useEffect } from 'react';
import { WizardData, WorkStep } from '../../types';
import { Layers, Plus, Trash2, ArrowRight } from 'lucide-react';

interface Props {
    data: WizardData;
    update: (updates: Partial<WizardData>) => void;
    onNext: () => void;
    onPrev: () => void;
    errors?: { [key: string]: string };
}

const StepProcess: React.FC<Props> = ({ data, update, onNext, onPrev, errors }) => {
    const steps = data.serviceProcess || [];

    const PREDEFINED_STEPS: Omit<WorkStep, 'id'>[] = [
        { title: 'Contacto Inicial', description: 'Nos envías tu solicitud y agendamos una breve llamada para conocernos.' },
        { title: 'Reunión de Diagnóstico', description: 'Analizamos a fondo tus necesidades, objetivos y desafíos actuales.' },
        { title: 'Propuesta y Cotización', description: 'Te enviamos una propuesta detallada con alcance, tiempos y presupuesto.' },
        { title: 'Acuerdo y Contratación', description: 'Formalizamos el acuerdo y definimos el cronograma de trabajo.' },
        { title: 'Planificación y Estrategia', description: 'Definimos la hoja de ruta y los recursos necesarios para comenzar.' },
        { title: 'Desarrollo / Ejecución', description: 'Ponemos manos a la obra y comenzamos a construir tu solución.' },
        { title: 'Revisión y Feedback', description: 'Te presentamos avances para recibir tus comentarios y ajustar detalles.' },
        { title: 'Entrega Final', description: 'Te entregamos el proyecto terminado y listo para su lanzamiento.' }
    ];

    useEffect(() => {
        if (steps.length === 0) {
            update({
                serviceProcess: [
                    {
                        id: Date.now().toString(),
                        ...PREDEFINED_STEPS[0]
                    }
                ]
            });
        }
    }, [data.serviceProcess]);

    const addStep = () => {
        const nextIndex = steps.length;
        let newStepData: Omit<WorkStep, 'id'> = { title: '', description: '' };

        if (nextIndex < PREDEFINED_STEPS.length) {
            newStepData = PREDEFINED_STEPS[nextIndex];
        }

        const newStep: WorkStep = {
            id: Date.now().toString(),
            ...newStepData
        };
        update({ serviceProcess: [...steps, newStep] });
    };

    const updateStep = (id: string, field: keyof WorkStep, value: string) => {
        const newSteps = steps.map(s => s.id === id ? { ...s, [field]: value } : s);
        update({ serviceProcess: newSteps });
    };

    const removeStep = (id: string) => {
        const newSteps = steps.filter(s => s.id !== id);
        update({ serviceProcess: newSteps });
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <div className="bg-tecno-lime/10 p-2 rounded-lg">
                        <Layers size={24} className="text-tecno-lime" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-white">
                        ¿Cómo trabajas? (Proceso)
                    </h2>
                </div>
                <p className="text-[#8A8F9C] text-sm max-w-xl">
                    Describe los pasos clave desde que el cliente te contacta hasta la entrega final. Esto genera mucha confianza y transparencia.
                </p>
            </div>

            <div className="space-y-4">
                {steps.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-white/10 rounded-3xl bg-[#1D1B2E]/50">
                        <Layers size={48} className="text-gray-200 mb-4" />
                        <h3 className="text-lg font-bold text-[#8A8F9C] mb-1">Aún no has definido tu proceso</h3>
                        <p className="text-sm text-[#6B7280] mb-6">Agrega los pasos para que tus clientes sepan qué esperar.</p>
                        <button
                            onClick={addStep}
                            className="bg-black text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-tecno-lime transition-all flex items-center gap-2"
                        >
                            <Plus size={18} />
                            Agregar Primer Paso
                        </button>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {steps.map((step, index) => (
                            <div key={step.id} className="relative bg-[#13121F] p-6 rounded-2xl border border-white/5 shadow-sm group hover:border-tecno-lime/30 transition-all">
                                <div className="absolute top-4 right-4 flex gap-2">
                                    <button
                                        onClick={() => removeStep(step.id)}
                                        className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-tecno-lime/10 text-tecno-lime flex items-center justify-center font-bold text-sm shrink-0 mt-1">
                                        {index + 1}
                                    </div>
                                    <div className="flex-1 space-y-4">
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest">Nombre del Paso</label>
                                            <input
                                                type="text"
                                                value={step.title}
                                                onChange={(e) => updateStep(step.id, 'title', e.target.value)}
                                                placeholder="Ej: Reunión de Diagnóstico"
                                                className={`w-full font-bold text-lg border-b-2 border-white/5 focus:border-tecno-lime outline-none py-1 transition-colors ${errors?.[`step_${step.id}_title`] ? 'border-red-300' : ''}`}
                                            />
                                            {errors?.[`step_${step.id}_title`] && <p className="text-red-500 text-xs font-bold">⚠️ {errors[`step_${step.id}_title`]}</p>}
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest">Descripción</label>
                                            <textarea
                                                value={step.description}
                                                onChange={(e) => updateStep(step.id, 'description', e.target.value)}
                                                placeholder="Ej: Analizamos tus necesidades para crear una propuesta a medida..."
                                                className={`w-full text-sm text-[#9CA3AF] bg-[#1D1B2E] rounded-xl p-3 border border-transparent focus:bg-[#13121F] focus:border-tecno-lime outline-none transition-all min-h-[80px] resize-none ${errors?.[`step_${step.id}_description`] ? 'border-red-300' : ''}`}
                                            />
                                            {errors?.[`step_${step.id}_description`] && <p className="text-red-500 text-xs font-bold">⚠️ {errors[`step_${step.id}_description`]}</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <button
                            onClick={addStep}
                            className="w-full py-4 border-2 border-dashed border-white/10 rounded-2xl text-[#6B7280] font-bold hover:text-tecno-lime hover:border-tecno-lime hover:bg-tecno-lime/5 transition-all flex items-center justify-center gap-2"
                        >
                            <Plus size={18} />
                            Agregar siguiente paso
                        </button>
                    </div>
                )}

                {errors?.serviceProcess && (
                    <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium flex items-center gap-2 animate-in fade-in">
                        <AlertTriangle size={18} />
                        {errors.serviceProcess}
                    </div>
                )}
            </div>


        </div>
    );
};

export default StepProcess;

function AlertTriangle({ size, className }: { size: number, className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
        </svg>
    )
}
