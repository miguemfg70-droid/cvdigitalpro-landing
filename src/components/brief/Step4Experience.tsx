'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step4Schema, Step4Data } from '@/lib/validations/brief';
import { useBriefStore } from '@/store/useBriefStore';
import { ArrowLeft, ArrowRight, Plus, Trash2 } from 'lucide-react';

export default function Step4Experience() {
  const { data, updateData, nextStep, prevStep } = useBriefStore();
  
  const { register, control, handleSubmit, watch, formState: { errors } } = useForm<Step4Data>({
    resolver: zodResolver(step4Schema),
    defaultValues: {
      experience: data.experience?.length ? data.experience : [
        { company: '', role: '', startDate: '', endDate: '', currentJob: false, description: '' }
      ],
    }
  });

  const { fields, append, remove } = useFieldArray({
    name: "experience",
    control,
  });

  const onSubmit = (formData: Step4Data) => {
    updateData(formData);
    nextStep();
  };

  const watchFieldArray = watch('experience');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
      <div className="flex-1 space-y-8 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Experiencia Laboral</h2>
          <p className="text-neutral-400 text-sm">Agrega hasta 5 experiencias relevantes en orden cronológico inverso (lo más reciente arriba).</p>
        </div>

        <div className="space-y-8">
          {fields.map((field, index) => {
            const isCurrentJob = watchFieldArray?.[index]?.currentJob;
            
            return (
              <div key={field.id} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-5 relative">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-bold text-indigo-400">Experiencia {index + 1}</h3>
                  {fields.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => remove(index)}
                      className="text-red-400 hover:text-red-300 transition-colors p-2 bg-red-400/10 rounded-lg hover:bg-red-400/20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-neutral-300">Empresa *</label>
                    <input 
                      {...register(`experience.${index}.company`)} 
                      className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      placeholder="Ej. Google"
                    />
                    {errors.experience?.[index]?.company && <p className="text-red-400 text-xs mt-1">{errors.experience[index]?.company?.message}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-medium text-neutral-300">Cargo *</label>
                    <input 
                      {...register(`experience.${index}.role`)} 
                      className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      placeholder="Ej. Senior Frontend Developer"
                    />
                    {errors.experience?.[index]?.role && <p className="text-red-400 text-xs mt-1">{errors.experience[index]?.role?.message}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-medium text-neutral-300">Fecha de Inicio *</label>
                    <input 
                      {...register(`experience.${index}.startDate`)} 
                      type="month"
                      className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 [color-scheme:dark]"
                    />
                    {errors.experience?.[index]?.startDate && <p className="text-red-400 text-xs mt-1">{errors.experience[index]?.startDate?.message}</p>}
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-sm font-medium text-neutral-300">Fecha de Fin *</label>
                      <label className="flex items-center gap-2 text-xs text-neutral-400 cursor-pointer">
                        <input 
                          type="checkbox" 
                          {...register(`experience.${index}.currentJob`)}
                          className="rounded border-neutral-700 bg-neutral-900 text-indigo-500 focus:ring-indigo-500/50"
                        />
                        Trabajo actual
                      </label>
                    </div>
                    <input 
                      {...register(`experience.${index}.endDate`)} 
                      type="month"
                      disabled={isCurrentJob}
                      className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50 disabled:cursor-not-allowed [color-scheme:dark]"
                    />
                    {errors.experience?.[index]?.endDate && <p className="text-red-400 text-xs mt-1">{errors.experience[index]?.endDate?.message}</p>}
                  </div>

                  <div className="space-y-1 md:col-span-2">
                    <label className="text-sm font-medium text-neutral-300">Descripción / Responsabilidades *</label>
                    <textarea 
                      {...register(`experience.${index}.description`)} 
                      rows={4}
                      className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none leading-relaxed"
                      placeholder="- Lideré el desarrollo de la arquitectura frontend...&#10;- Reduje el tiempo de carga en un 40%...&#10;- Gestioné un equipo de..."
                    />
                    {errors.experience?.[index]?.description && <p className="text-red-400 text-xs mt-1">{errors.experience[index]?.description?.message}</p>}
                  </div>
                </div>
              </div>
            );
          })}
          
          {errors.experience?.message && <p className="text-red-400 text-sm mt-2">{errors.experience.message}</p>}

          {fields.length < 5 && (
            <button
              type="button"
              onClick={() => append({ company: '', role: '', startDate: '', endDate: '', currentJob: false, description: '' })}
              className="w-full py-4 border-2 border-dashed border-neutral-700 hover:border-indigo-500 hover:bg-indigo-500/5 rounded-2xl text-neutral-400 hover:text-indigo-400 flex items-center justify-center gap-2 transition-all font-medium"
            >
              <Plus className="w-5 h-5" /> Agregar otra experiencia
            </button>
          )}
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
