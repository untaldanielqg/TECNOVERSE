import React from 'react';
import { WizardData } from '../../types';

interface Props {
    onNext: () => void;
    onPrev: () => void;
    title: string;
}

const StepPlaceholder: React.FC<Props> = ({ onNext, onPrev, title }) => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-black text-white tracking-tight">{title}</h2>
                <p className="text-[#8A8F9C]">
                    Esta página está reservada para futuro contenido.
                </p>
            </div>

            <div className="h-64 rounded-3xl border-2 border-dashed border-white/10 bg-[#1D1B2E] flex items-center justify-center">
                <p className="text-[#6B7280] font-medium">Espacio Disponible</p>
            </div>
        </div>
    );
};

export default StepPlaceholder;
