
import React from 'react';
import { WizardData } from '../../types';
import { Trash2 } from 'lucide-react';


interface Props {
  data: WizardData;
  update: (updates: Partial<WizardData>) => void;
  onNext: () => void;
  onPrev: () => void;
  errors?: { [key: string]: string };
}

const Step7Contact: React.FC<Props> = ({ data, update, onNext, onPrev, errors }) => {
  const addExtra = () => {
    update({ contact: { ...data.contact, extras: [...data.contact.extras, { type: 'Email', value: '' }] } });
  };

  // Auto-format phone number: +56 9 1234 5678
  const formatPhoneNumber = (value: string) => {
    // Keep only numbers and + 
    let cleaned = value.replace(/[^0-9+]/g, '');

    // If empty or just +, return strictly that
    if (!cleaned) return '';
    if (cleaned === '+') return '+';

    // If it doesn't start with +, just handle numbers
    // But user asked for "+56 9", so we can be helpful.
    // If they type "9", maybe assume +56 9? Let's stick to simple formatting first.

    // Simple formatting:
    // +56 9 1234 5678 (Total 11 digits ignoring spaces)
    // Regex logic to insert spaces

    // If starts with +569...
    if (cleaned.startsWith('+569')) {
      // +56 9 XXXX XXXX
      return cleaned.replace(/(\+56)(9)(\d{0,4})(\d{0,4}).*/, (match, p1, p2, p3, p4) => {
        let res = `${p1} ${p2}`;
        if (p3) res += ` ${p3}`;
        if (p4) res += ` ${p4}`;
        return res;
      });
    }

    // Attempt generic spacing if not +569 match specifically or incomplete
    // Just allow typing for now with simple cleaner if they deviate, 
    // but the user requirement is "el espacio debe colocare automaticamente"

    return cleaned;
  };

  const handlePhoneChange = (field: 'phone' | 'whatsapp', value: string) => {
    // Determine if we should enforce +56 start? User said "solo numero y signo +"
    // Let's just enforce cleaner char set and try to add specific spacing if matches chilean pattern

    const validChars = value.replace(/[^0-9+]/g, '');
    let formatted = validChars;

    // Auto-prepend + if starts with 56
    if (formatted.startsWith('56')) formatted = '+' + formatted;

    // Formatting logic for +56 9 (Mobile)
    if (formatted.startsWith('+569')) {
      const part1 = '+56 9';
      const rest = formatted.substring(4);
      const part2 = rest.substring(0, 4);
      const part3 = rest.substring(4, 8);

      formatted = part1;
      if (part2) formatted += ' ' + part2;
      if (part3) formatted += ' ' + part3;
    }
    // Formatting logic for +56 2 (Santiago Landline)
    else if (formatted.startsWith('+562')) {
      const part1 = '+56 2';
      const rest = formatted.substring(4);
      // Santiago numbers are 7 digits long after the 2. 
      // Typical grouping might be 3 4 or just the block. 
      // User requirement: "es +56 2 luego los 7 numeros"

      formatted = part1;
      if (rest) formatted += ' ' + rest;
    }
    // Generic +56 (Other regions)
    else if (formatted.startsWith('+56')) {
      const rest = formatted.substring(3);
      formatted = '+56' + (rest ? ' ' + rest : '');
    }

    update({ contact: { ...data.contact, [field]: formatted } });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center">
        <h2 className="text-2xl md:text-3xl font-black text-white">
          Medios de contacto de la empresa o emprendimiento
        </h2>
      </div>

      <div className="space-y-5 animate-in fade-in duration-500">
        <div className="group">
          <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-2 group-focus-within:text-tecno-purple transition-colors">
            Teléfono principal <span className="text-tecno-purple ml-1">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]">📞</span>
            <input
              type="tel"
              value={data.contact.phone}
              onChange={(e) => handlePhoneChange('phone', e.target.value)}
              className={`w-full pl-12 pr-4 py-4 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.phone ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'
                }`}
              placeholder="+56 9 1234 5678"
            />
          </div>
          {errors?.phone && <p className="text-red-500 text-xs mt-2 font-bold ml-1 text-center">⚠️ {errors.phone}</p>}
        </div>

        <div className="group">
          <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-2 group-focus-within:text-tecno-purple transition-colors">
            WhatsApp Business <span className="text-tecno-purple ml-1">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]">💬</span>
            <input
              type="tel"
              value={data.contact.whatsapp}
              onChange={(e) => handlePhoneChange('whatsapp', e.target.value)}
              className={`w-full pl-12 pr-4 py-4 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.whatsapp ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'
                }`}
              placeholder="+56 9 1234 5678"
            />
          </div>
          {errors?.whatsapp && <p className="text-red-500 text-xs mt-2 font-bold ml-1 text-center">⚠️ {errors.whatsapp}</p>}
        </div>

        <div className="group">
          <label className="block text-xs font-black text-[#6B7280] uppercase tracking-widest mb-2 group-focus-within:text-tecno-purple transition-colors">
            Email <span className="text-tecno-purple ml-1">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]">✉️</span>
            <input
              type="email"
              value={data.contact.email}
              onChange={(e) => update({ contact: { ...data.contact, email: e.target.value } })}
              className={`w-full pl-12 pr-4 py-4 rounded-xl border-2 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 ${errors?.email ? 'border-red-300 ring-4 ring-red-50' : 'border-white/5'
                }`}
              placeholder="contacto@miempresa.com"
            />
          </div>
          {errors?.email && <p className="text-red-500 text-xs mt-2 font-bold ml-1 text-center">⚠️ {errors.email}</p>}
        </div>

        {data.contact.extras.map((extra, idx) => (
          <div key={idx} className="flex flex-col sm:flex-row gap-1.5 animate-in fade-in slide-in-from-left-2">
            <div className="relative w-full sm:w-1/3 h-12">
              <select
                value={extra.type}
                onChange={(e) => {
                  const newExtras = [...data.contact.extras];
                  newExtras[idx].type = e.target.value;
                  update({ contact: { ...data.contact, extras: newExtras } });
                }}
                className="w-full h-full px-4 pr-10 rounded-xl border border-white/10 bg-[#1D1B2E] appearance-none outline-none focus:border-tecno-purple transition-colors font-medium text-[#D1D5DB] text-sm"
              >
                <option>Email</option>
                <option>Teléfono</option>
                <option>WhatsApp Business</option>
                <option>Telegram</option>
              </select>
              <Trash2 className="hidden" /> {/* Dummy logic to keep imports if needed */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#8A8F9C]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>

            <div className="flex gap-1.5 flex-grow h-12">
              <input
                type="text"
                value={extra.value}
                onChange={(e) => {
                  const newExtras = [...data.contact.extras];
                  newExtras[idx].value = e.target.value;
                  update({ contact: { ...data.contact, extras: newExtras } });
                }}
                className="flex-grow h-full px-4 rounded-xl border-2 border-white/10 bg-[#1D1B2E] focus:bg-[#13121F] transition-all outline-none focus:border-tecno-purple focus:ring-4 focus:ring-tecno-purple/10 text-sm"
                placeholder={
                  extra.type === 'Email' ? 'ejemplo@correo.com' :
                    extra.type === 'Teléfono' ? '+56 9 1234 5678' :
                      extra.type === 'WhatsApp Business' ? '+56 9 1234 5678' :
                        extra.type === 'Telegram' ? '@usuario' :
                          'Ingresa el valor'
                }
              />
              <button
                onClick={() => {
                  const newExtras = data.contact.extras.filter((_, i) => i !== idx);
                  update({ contact: { ...data.contact, extras: newExtras } });
                }}
                className="h-full w-12 flex items-center justify-center rounded-xl border border-red-100 bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-700 transition-colors shrink-0"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}

        <button
          onClick={addExtra}
          className="w-full py-3 rounded-xl border-2 border-dashed border-white/10 text-[#6B7280] font-bold hover:border-tecno-purple hover:text-tecno-purple transition-all"
        >
          + Agregar medio extra
        </button>
      </div>
    </div >
  );
};

export default Step7Contact;
