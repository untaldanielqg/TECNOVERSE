import React from 'react';
import { Check, Edit3, FileCheck } from 'lucide-react';

interface Props {
    stepIndex: number;
    hasInfo: boolean;
    onUpdate: (val: boolean) => void;
}

const StepSkipToggle: React.FC<Props> = ({ hasInfo, onUpdate }) => {
    return (
        <div className="bg-[#1D1B2E]/50 p-3 md:p-4 rounded-2xl border border-white/5/50 mb-6">
            <p className="text-[#F3F4F6] font-bold text-xs md:text-sm mb-3 text-center">¿Ya tienes esta información definida?</p>
            <div className="flex flex-col sm:flex-row gap-2">
                <button
                    onClick={() => onUpdate(false)}
                    className={`flex-1 px-3 py-2 rounded-xl border-2 transition-all flex items-center justify-between group ${!hasInfo
                        ? 'border-tecno-purple bg-tecno-purple/5 text-tecno-purple'
                        : 'border-white/5 bg-[#13121F] text-[#6B7280]'
                        }`}
                >
                    <div className="flex items-center gap-2">
                        <Edit3 size={14} className={!hasInfo ? 'text-tecno-purple' : 'text-gray-300'} />
                        <span className="font-bold text-[10px] md:text-xs uppercase tracking-tight">Completaré ahora</span>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${!hasInfo ? 'border-tecno-purple' : 'border-white/10'}`}>
                        {!hasInfo && <div className="w-2 h-2 rounded-full bg-tecno-purple animate-in zoom-in-50 duration-300" />}
                    </div>
                </button>

                <button
                    onClick={() => onUpdate(true)}
                    className={`flex-1 px-3 py-2 rounded-xl border-2 transition-all flex items-center justify-between group ${hasInfo
                        ? 'border-tecno-purple bg-tecno-purple/5 text-tecno-purple'
                        : 'border-white/5 bg-[#13121F] text-[#6B7280]'
                        }`}
                >
                    <div className="flex items-center gap-2">
                        <FileCheck size={14} className={hasInfo ? 'text-tecno-purple' : 'text-gray-300'} />
                        <span className="font-bold text-[10px] md:text-xs uppercase tracking-tight">Ya tengo la info</span>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${hasInfo ? 'border-tecno-purple' : 'border-white/10'}`}>
                        {hasInfo && <div className="w-2 h-2 rounded-full bg-tecno-purple animate-in zoom-in-50 duration-300" />}
                    </div>
                </button>
            </div>

            {hasInfo && (
                <div className="mt-3 animate-in fade-in slide-in-from-top-1 duration-300 flex items-center gap-2 bg-green-500/10 text-green-600 px-3 py-1.5 rounded-lg border border-green-500/20">
                    <Check size={14} className="stroke-[3]" />
                    <span className="font-bold text-[10px] uppercase tracking-wider">Información existente - Se solicitará al final</span>
                </div>
            )}
        </div>
    );
};

export default StepSkipToggle;
