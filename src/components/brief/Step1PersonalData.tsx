'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step1Schema, Step1Data } from '@/lib/validations/brief';
import { useBriefStore } from '@/store/useBriefStore';
import { ArrowRight } from 'lucide-react';

export default function Step1PersonalData() {
  const { data, updateData, nextStep } = useBriefStore();
  
  const { register, handleSubmit, formState: { errors } } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      profession: data.profession || '',
      city: data.city || '',
      email: data.email || '',
      phone: data.phone || '',
      linkedin: data.linkedin || '',
    }
  });

  const onSubmit = (formData: Step1Data) => {
    updateData(formData);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
      <div className="flex-1 space-y-6 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Datos Personales</h2>
          <p className="text-neutral-400 text-sm">Comencemos con tus datos básicos para el encabezado de tu CV.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-300">Nombre *</label>
            <input 
              {...register('firstName')} 
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              placeholder="Ej. Daniela"
            />
            {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-300">Apellido *</label>
            <input 
              {...register('lastName')} 
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              placeholder="Ej. Ramírez"
            />
            {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-300">Profesión o Título *</label>
            <input 
              {...register('profession')} 
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              placeholder="Ej. Diseñadora Gráfica Senior"
            />
            {errors.profession && <p className="text-red-400 text-xs mt-1">{errors.profession.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-300">Ciudad y País *</label>
            <input 
              {...register('city')} 
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              placeholder="Ej. Monterrey, México"
            />
            {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-300">Correo Electrónico *</label>
            <input 
              {...register('email')} 
              type="email"
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              placeholder="Ej. daniela@contacto.com"
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-neutral-300">Teléfono *</label>
            <input 
              {...register('phone')} 
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              placeholder="Ej. +52 81 1234 5678"
            />
            {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-sm font-medium text-neutral-300">Perfil de LinkedIn (Opcional)</label>
            <input 
              {...register('linkedin')} 
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              placeholder="https://linkedin.com/in/tu-perfil"
            />
            {errors.linkedin && <p className="text-red-400 text-xs mt-1">{errors.linkedin.message}</p>}
          </div>
        </div>
      </div>
      
      <div className="flex justify-end pt-5 border-t border-neutral-800/50 mt-auto">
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
