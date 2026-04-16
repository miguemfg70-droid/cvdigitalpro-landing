'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step6Schema, Step6Data } from '@/lib/validations/brief';
import { useBriefStore } from '@/store/useBriefStore';
import { ArrowLeft, ArrowRight, X, Plus } from 'lucide-react';
import { useState } from 'react';

export default function Step6Skills() {
  const { data, updateData, nextStep, prevStep } = useBriefStore();
  
  const { control, handleSubmit, formState: { errors } } = useForm<Step6Data>({
    resolver: zodResolver(step6Schema),
    defaultValues: {
      skills: data.skills || [],
      languages: data.languages || [],
    }
  });

  const { fields: skillFields, append: appendSkill, remove: removeSkill } = useFieldArray({
    name: "skills",
    control,
  });

  const { fields: langFields, append: appendLang, remove: removeLang } = useFieldArray({
    name: "languages",
    control,
  });

  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState<'básico' | 'intermedio' | 'avanzado'>('intermedio');

  const [newLangName, setNewLangName] = useState('');
  const [newLangLevel, setNewLangLevel] = useState<'A1'|'A2'|'B1'|'B2'|'C1'|'C2'>('B2');

  const handleAddSkill = () => {
    if (newSkillName.trim()) {
      appendSkill({ name: newSkillName.trim(), level: newSkillLevel });
      setNewSkillName('');
    }
  };

  const handleAddLang = () => {
    if (newLangName.trim()) {
      appendLang({ name: newLangName.trim(), level: newLangLevel });
      setNewLangName('');
    }
  };

  const onSubmit = (formData: Step6Data) => {
    updateData(formData);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
      <div className="flex-1 space-y-10 mb-8">
        
        {/* SKILLS SECTION */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Habilidades Profesionales</h2>
            <p className="text-neutral-400 text-sm">Agrega tus habilidades clave y nivel de dominio.</p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-5">
            <div className="flex flex-col md:flex-row gap-3">
              <input 
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                onKeyDown={(e) => { if(e.key === 'Enter') { e.preventDefault(); handleAddSkill(); }}}
                className="flex-1 bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                placeholder="Ej. React, Liderazgo, Figma..."
              />
              <select 
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(e.target.value as any)}
                className="bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              >
                <option value="básico">Básico</option>
                <option value="intermedio">Intermedio</option>
                <option value="avanzado">Avanzado</option>
              </select>
              <button 
                type="button" 
                onClick={handleAddSkill}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 md:w-auto"
              >
                <Plus className="w-4 h-4" /> Agregar
              </button>
            </div>

            {errors.skills && <p className="text-red-400 text-xs">{errors.skills.message}</p>}

            <div className="flex flex-wrap gap-3">
              {skillFields.map((field, index) => (
                <div key={field.id} className="flex items-center gap-2 bg-neutral-800/50 border border-neutral-700/50 rounded-full px-4 py-2">
                  <span className="text-white text-sm font-medium">{field.name}</span>
                  <span className="text-xs text-indigo-400 font-bold tracking-wider uppercase px-2 py-0.5 bg-indigo-500/10 rounded-full">{field.level}</span>
                  <button type="button" onClick={() => removeSkill(index)} className="text-neutral-500 hover:text-red-400 transition-colors ml-1">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              {skillFields.length === 0 && (
                <p className="text-neutral-500 text-sm italic py-2">Aún no has agregado ninguna habilidad.</p>
              )}
            </div>
          </div>
        </div>

        {/* LANGUAGES SECTION */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Idiomas</h2>
            <p className="text-neutral-400 text-sm">¿Qué idiomas dominas?</p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-5">
            <div className="flex flex-col md:flex-row gap-3">
              <input 
                value={newLangName}
                onChange={(e) => setNewLangName(e.target.value)}
                onKeyDown={(e) => { if(e.key === 'Enter') { e.preventDefault(); handleAddLang(); }}}
                className="flex-1 bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                placeholder="Ej. Inglés, Francés..."
              />
              <select 
                value={newLangLevel}
                onChange={(e) => setNewLangLevel(e.target.value as any)}
                className="bg-neutral-950 border border-neutral-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              >
                <option value="A1">A1 (Básico)</option>
                <option value="A2">A2 (Básico Superior)</option>
                <option value="B1">B1 (Intermedio)</option>
                <option value="B2">B2 (Intermedio Superior)</option>
                <option value="C1">C1 (Avanzado)</option>
                <option value="C2">C2 (Nativo / Bilingüe)</option>
              </select>
              <button 
                type="button" 
                onClick={handleAddLang}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 md:w-auto"
              >
                <Plus className="w-4 h-4" /> Agregar
              </button>
            </div>

            {errors.languages && <p className="text-red-400 text-xs">{errors.languages.message}</p>}

            <div className="flex flex-wrap gap-3">
              {langFields.map((field, index) => (
                <div key={field.id} className="flex items-center gap-2 bg-neutral-800/50 border border-neutral-700/50 rounded-full px-4 py-2">
                  <span className="text-white text-sm font-medium">{field.name}</span>
                  <span className="text-xs text-purple-400 font-bold tracking-wider uppercase px-2 py-0.5 bg-purple-500/10 rounded-full">{field.level}</span>
                  <button type="button" onClick={() => removeLang(index)} className="text-neutral-500 hover:text-red-400 transition-colors ml-1">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              {langFields.length === 0 && (
                <p className="text-neutral-500 text-sm italic py-2">Aún no has agregado ningún idioma.</p>
              )}
            </div>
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
