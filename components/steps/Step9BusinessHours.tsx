import React from 'react';
import { WizardData } from '../../types';
import { Sun, Moon, Copy } from 'lucide-react';


interface Props {
    data: WizardData;
    update: (updates: Partial<WizardData>) => void;
    onNext: () => void;
    onPrev: () => void;
    error?: string;
}

const Step9BusinessHours: React.FC<Props> = ({ data, update, onNext, onPrev, error }) => {
    const toggleDay = (index: number) => {
        const newHours = [...data.businessHours];
        newHours[index].isOpen = !newHours[index].isOpen;
        update({ businessHours: newHours });
    };

    const toggle24Hours = (index: number) => {
        const newHours = [...data.businessHours];
        newHours[index].is24Hours = !newHours[index].is24Hours;
        update({ businessHours: newHours });
    };

    const updateTime = (index: number, field: 'openTime' | 'closeTime' | 'breakStart' | 'breakEnd', value: string) => {
        const newHours = [...data.businessHours];
        newHours[index][field] = value;
        update({ businessHours: newHours });
    };

    const copyToAll = (index: number) => {
        const template = data.businessHours[index];
        const newHours = data.businessHours.map(d => ({
            ...d,
            isOpen: template.isOpen,
            is24Hours: template.is24Hours,
            openTime: template.openTime,
            closeTime: template.closeTime,
            breakStart: template.breakStart,
            breakEnd: template.breakEnd
        }));
        update({ businessHours: newHours });
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-10">
            <div className="flex items-center gap-3">
                <h2 className="text-2xl md:text-3xl font-black text-white">
                    Horarios de Atención
                </h2>
            </div>

            <p className="text-[#8A8F9C] leading-relaxed text-sm">
                Define tus horarios para que tus clientes sepan cuándo visitarte, o cuándo te encuentras disponible o atendiendo.
            </p>

            <div className="bg-[#13121F] p-4 md:p-6 rounded-3xl border border-white/5 shadow-sm space-y-4 animate-in fade-in duration-500">
                {data.businessHours.map((day, index) => (
                    <div key={day.day} className={`group p-4 rounded-xl border transition-all duration-300 ${day.isOpen ? 'border-white/10 bg-[#13121F] shadow-sm hover:border-white/20' : 'border-dashed border-white/10 bg-[#1D1B2E]/50 opacity-60'}`}>

                        {/* Container: Flex on Desktop, Column on Mobile */}
                        <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-3">

                            {/* Group 1: Toggle, Day, 24h - Always First */}
                            <div className="flex items-center justify-between lg:justify-start w-full lg:w-[280px] lg:shrink-0 gap-4">
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => toggleDay(index)}
                                        className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${day.isOpen ? 'bg-green-500' : 'bg-gray-300'}`}
                                    >
                                        <span className={`absolute top-1 left-1 w-4 h-4 bg-[#13121F] rounded-full shadow-sm transition-transform ${day.isOpen ? 'translate-x-5' : 'translate-x-0'}`} />
                                    </button>
                                    <span className={`font-bold font-heading text-lg ${day.isOpen ? 'text-[#F3F4F6]' : 'text-[#6B7280]'}`}>{day.day}</span>
                                </div>

                                {day.isOpen && (
                                    <label className="flex items-center gap-2 cursor-pointer lg:ml-auto">
                                        <input
                                            type="checkbox"
                                            checked={day.is24Hours}
                                            onChange={() => toggle24Hours(index)}
                                            className="w-4 h-4 rounded text-tecno-purple focus:ring-tecno-purple border-white/20"
                                        />
                                        <span className="text-xs font-medium text-[#8A8F9C] whitespace-nowrap group-hover:text-[#D1D5DB] transition-colors">24 Hrs</span>
                                    </label>
                                )}
                            </div>

                            {/* Group 2: Hours & Break - Flexible Middle */}
                            {day.isOpen && !day.is24Hours && (
                                <div className="flex-1 flex flex-col md:flex-row items-center gap-2 animate-in fade-in w-full">

                                    {/* Main Hours Pill */}
                                    <div className="flex items-center justify-between gap-1 bg-[#13121F] px-3 py-2.5 rounded-xl border border-white/5 shadow-sm w-full md:w-auto flex-1 hover:border-tecno-purple/30 transition-all">
                                        <div className="flex items-center gap-2 flex-1 justify-center">
                                            <Sun size={14} className="text-orange-400 shrink-0" />
                                            <input
                                                type="time"
                                                value={day.openTime}
                                                onChange={(e) => updateTime(index, 'openTime', e.target.value)}
                                                className="bg-transparent text-sm font-bold outline-none w-14 text-center text-[#F3F4F6] border-none p-0 focus:ring-0"
                                            />
                                        </div>

                                        <div className="w-px h-6 bg-[#27253D] shrink-0" />

                                        <div className="flex items-center gap-2 flex-1 justify-center">
                                            <Moon size={14} className="text-indigo-400 shrink-0" />
                                            <input
                                                type="time"
                                                value={day.closeTime}
                                                onChange={(e) => updateTime(index, 'closeTime', e.target.value)}
                                                className="bg-transparent text-sm font-bold outline-none w-14 text-center text-[#F3F4F6] border-none p-0 focus:ring-0"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}


                        </div>

                        {/* Apply to All Button - Dedicated Bottom Row */}
                        {index === 0 && day.isOpen && (
                            <div className="mt-3 pt-3 border-t border-dashed border-white/10 flex justify-end w-full animate-in fade-in">
                                <button
                                    onClick={() => copyToAll(index)}
                                    className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors"
                                >
                                    <Copy size={14} />
                                    <span>Aplicar a todos los días</span>
                                </button>
                            </div>
                        )}
                    </div>
                ))}

                {error && (
                    <p className="text-red-500 text-xs mt-2 font-bold ml-1 animate-in fade-in slide-in-from-top-1 text-center">
                        ⚠️ {error}
                    </p>
                )}
            </div>
        </div>
    );
};

export default Step9BusinessHours;
