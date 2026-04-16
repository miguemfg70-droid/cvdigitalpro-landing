'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step7Schema, Step7Data } from '@/lib/validations/brief';
import { useBriefStore } from '@/store/useBriefStore';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

const STYLES = [
  { id: 'Dark', name: 'Futurista Oscuro', desc: 'Elegante, alto contraste, moderno.', color: 'bg-neutral-900 border-neutral-700' },
  { id: 'Minimal', name: 'Minimalista Clásico', desc: 'Limpio, prioriza el contenido blanco puro.', color: 'bg-white border-neutral-300' },
  { id: 'Creative', name: 'Creativo y Vibrante', desc: 'Degradados, colores llamativos.', color: 'bg-gradient-to-br from-indigo-500 to-purple-500 border-transparent' },
  { id: 'Tech', name: 'Tech / Terminal', desc: 'Tipografía monospace, colores saturados.', color: 'bg-[#0f172a] border-blue-500/50' },
  { id: 'Corporate', name: 'Corporativo Formal', desc: 'Estructura tradicional, fondos neutros.', color: 'bg-slate-100 border-slate-300' },
] as const;

export default function Step7Style() {
  const { data, updateData, nextStep, prevStep } = useBriefStore();
  
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<Step7Data>({
    resolver: zodResolver(step7Schema),
    defaultValues: {
      style: data.style || undefined,
      targetCompany: data.targetCompany || '',
      threeWords: data.threeWords || '',
    }
  });

  const selectedStyle = watch('style');

  const onSubmit = (formData: Step7Data) => {
    updateData(formData);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
      <div className="flex-1 space-y-8 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Diseño y Enfoque</h2>
          <p className="text-neutral-400 text-sm">Ayúdanos a perfilar el diseño y el tono de tu CV.</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-neutral-300">Selecciona un Estilo *</label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {STYLES.map((style) => {
                const isSelected = selectedStyle === style.id;
                return (
                  <div 
                    key={style.id}
                    onClick={() => setValue('style', style.id as any, { shouldValidate: true })}
                    className={`relative cursor-pointer rounded-2xl border-2 transition-all overflow-hidden group
                      ${isSelected ? 'border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.3)]' : 'border-neutral-800 hover:border-neutral-600'}
                    `}
                  >
                    <div className={`h-24 ${style.color} w-full flex items-center justify-center p-4 relative`}>
                      {isSelected && (
                        <div className="absolute top-3 right-3 bg-white text-indigo-600 rounded-full p-1 shadow-md">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                    <div className="bg-neutral-900 p-4 border-t border-neutral-800">
                      <h4 className={`font-bold text-sm ${isSelected ? 'text-indigo-400' : 'text-white'}`}>{style.name}</h4>
                      <p className="text-xs text-neutral-500 mt-1">{style.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            {errors.style && <p className="text-red-400 text-xs mt-1">{errors.style.message as string}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">¿A qué tipo de empresa quieres entrar? *</label>
            <textarea 
              {...register('targetCompany')} 
              rows={3}
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none"
              placeholder="Ej. Startups de tecnología enfocadas en IA, o agencias de marketing digital grandes..."
            />
            {errors.targetCompany && <p className="text-red-400 text-xs mt-1">{errors.targetCompany.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">3 palabras que te definen (separadas por coma) *</label>
            <input 
              {...register('threeWords')} 
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="Ej. Analítico, Proactivo, Líder"
            />
            {errors.threeWords && <p className="text-red-400 text-xs mt-1">{errors.threeWords.message}</p>}
          </div>
        </div>
      </div>
      
      <div className="flex justify-between pt-5 border-t border-neutral-800/50 mt-auto">
        <button 
          type="button" 
          onClick={prevStep}
          className="flex items-center gap-2 text-neutral-400 hover:text-white px-6 py-3 rounded-xl font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Anterior
        </button>
        <button 
          type="submit" 
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-medium transition-colors shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]"
        >
          Siguiente <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  )
}
