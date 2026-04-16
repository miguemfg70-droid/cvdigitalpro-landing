'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step3Schema, Step3Data } from '@/lib/validations/brief';
import { useBriefStore } from '@/store/useBriefStore';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function Step3About() {
  const { data, updateData, nextStep, prevStep } = useBriefStore();
  
  const { register, handleSubmit, formState: { errors } } = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      aboutMe: data.aboutMe || '',
      achievements: data.achievements || '',
    }
  });

  const onSubmit = (formData: Step3Data) => {
    updateData(formData);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
      <div className="flex-1 space-y-8 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Sobre ti y tus Logros</h2>
          <p className="text-neutral-400 text-sm">Esta es la sección donde brillas. Sé claro y directo.</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">Descríbete profesionalmente (3-5 líneas) *</label>
            <textarea 
              {...register('aboutMe')} 
              rows={5}
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none"
              placeholder="Soy un profesional con X años de experiencia especializado en..."
            />
            {errors.aboutMe && <p className="text-red-400 text-xs mt-1">{errors.aboutMe.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">Tus 3 logros más importantes (Uno por línea) *</label>
            <textarea 
              {...register('achievements')} 
              rows={4}
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none leading-relaxed"
              placeholder="- Aumenté las ventas en un 20% durante el Q1 de 2023.&#10;- Lideré un equipo de 5 personas.&#10;- Implementé un nuevo sistema de gestión."
            />
            {errors.achievements && <p className="text-red-400 text-xs mt-1">{errors.achievements.message}</p>}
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
