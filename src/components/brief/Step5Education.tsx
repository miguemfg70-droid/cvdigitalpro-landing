'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step5Schema, Step5Data } from '@/lib/validations/brief';
import { useBriefStore } from '@/store/useBriefStore';
import { ArrowLeft, ArrowRight, Plus, Trash2 } from 'lucide-react';

export default function Step5Education() {
  const { data, updateData, nextStep, prevStep } = useBriefStore();
  
  const { register, control, handleSubmit, formState: { errors } } = useForm<Step5Data>({
    resolver: zodResolver(step5Schema),
    defaultValues: {
      education: data.education?.length ? data.education : [
        { institution: '', degree: '', year: '', gpa: '' }
      ],
    }
  });

  const { fields, append, remove } = useFieldArray({
    name: "education",
    control,
  });

  const onSubmit = (formData: Step5Data) => {
    updateData(formData);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
      <div className="flex-1 space-y-8 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Educación</h2>
          <p className="text-neutral-400 text-sm">Agrega tu formación académica principal (máximo 3).</p>
        </div>

        <div className="space-y-8">
          {fields.map((field, index) => (
            <div key={field.id} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-5 relative">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-indigo-400">Educación {index + 1}</h3>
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
                <div className="space-y-1 md:col-span-2">
                  <label className="text-sm font-medium text-neutral-300">Institución *</label>
                  <input 
                    {...register(`education.${index}.institution`)} 
                    className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    placeholder="Ej. Universidad Nacional Autónoma de México"
                  />
                  {errors.education?.[index]?.institution && <p className="text-red-400 text-xs mt-1">{errors.education[index]?.institution?.message}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-neutral-300">Carrera / Título *</label>
                  <input 
                    {...register(`education.${index}.degree`)} 
                    className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    placeholder="Ej. Ingeniería en Sistemas"
                  />
                  {errors.education?.[index]?.degree && <p className="text-red-400 text-xs mt-1">{errors.education[index]?.degree?.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-neutral-300">Año de Egreso *</label>
                    <input 
                      {...register(`education.${index}.year`)} 
                      className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-center"
                      placeholder="Ej. 2024"
                      maxLength={4}
                    />
                    {errors.education?.[index]?.year && <p className="text-red-400 text-xs mt-1">{errors.education[index]?.year?.message}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-medium text-neutral-300">Promedio (Opcional)</label>
                    <input 
                      {...register(`education.${index}.gpa`)} 
                      className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-center"
                      placeholder="Ej. 9.5 / 10"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {errors.education?.message && <p className="text-red-400 text-sm mt-2">{errors.education.message}</p>}

          {fields.length < 3 && (
            <button
              type="button"
              onClick={() => append({ institution: '', degree: '', year: '', gpa: '' })}
              className="w-full py-4 border-2 border-dashed border-neutral-700 hover:border-indigo-500 hover:bg-indigo-500/5 rounded-2xl text-neutral-400 hover:text-indigo-400 flex items-center justify-center gap-2 transition-all font-medium"
            >
              <Plus className="w-5 h-5" /> Agregar otra educación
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
