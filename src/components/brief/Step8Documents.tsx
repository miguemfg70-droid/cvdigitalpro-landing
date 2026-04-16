'use client';

import { useState } from 'react';
import { useBriefStore } from '@/store/useBriefStore';
import { supabase } from '@/lib/supabase';
import { ArrowLeft, CheckCircle, FileText, Image as ImageIcon, Loader2, UploadCloud } from 'lucide-react';
import { FullBriefData } from '@/lib/validations/brief';

export default function Step8Documents({ clienteId }: { clienteId: string }) {
  const { data, prevStep, reset } = useBriefStore();
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const uploadFileToSupabase = async (file: File, folder: 'cvs' | 'photos') => {
    const timestamp = new Date().getTime();
    const fileExt = file.name.split('.').pop();
    const fileName = `${clienteId}_${timestamp}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    const { data, error } = await supabase.storage
      .from('brief_documents')
      .upload(filePath, file);

    if (error) {
      console.error('Upload Error:', error);
      throw new Error(`Error subiendo archivo: ${error.message}`);
    }

    const { data: { publicUrl } } = supabase.storage
      .from('brief_documents')
      .getPublicUrl(filePath);

    return publicUrl;
  };

  const submitFinalBrief = async () => {
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      let finalOldCvUrl = data.oldCvUrl || null;
      let finalAdditionalPhotoUrl = data.additionalPhotoUrl || null;

      if (cvFile) {
        finalOldCvUrl = await uploadFileToSupabase(cvFile, 'cvs');
      }
      
      if (photoFile) {
        finalAdditionalPhotoUrl = await uploadFileToSupabase(photoFile, 'photos');
      }

      const finalPayload: Partial<FullBriefData> = {
        ...data,
        oldCvUrl: finalOldCvUrl,
        additionalPhotoUrl: finalAdditionalPhotoUrl,
      };

      const { error: dbError } = await supabase
        .from('briefs')
        .insert({
          client_id: clienteId,
          data: finalPayload, // Storing all fields as JSONB
        });

      if (dbError) {
        throw new Error(`Error guardando datos: ${dbError.message}`);
      }

      setIsSuccess(true);
      reset(); // Limpia el localStorage porque ya terminamos
    } catch (err: any) {
      setErrorMsg(err.message || 'Error desconocido al enviar los datos.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center text-center h-[500px] animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">¡Listo! Recibimos tu información.</h2>
        <p className="text-neutral-400 text-lg max-w-md">
          Nos pondremos en contacto contigo en menos de 24 horas para comenzar a trabajar en tu nuevo CV de alto impacto.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 space-y-8 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Sube tus Documentos Base (Opcional)</h2>
          <p className="text-neutral-400 text-sm">Sube tu CV actual para que podamos extraer la información más rápido.</p>
        </div>

        <div className="space-y-6">
          {/* CV Upload */}
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl relative">
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-400" /> CV Actual (PDF, DOCX)
            </h3>
            
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-neutral-700 hover:border-indigo-500 hover:bg-neutral-800/50 rounded-xl cursor-pointer transition-all">
              <UploadCloud className="w-8 h-8 text-neutral-500 mb-2" />
              <span className="text-sm text-neutral-400 font-medium">Haz clic o arrastra tu archivo aquí</span>
              <input 
                type="file" 
                accept=".pdf,.doc,.docx" 
                className="hidden" 
                onChange={(e) => setCvFile(e.target.files?.[0] || null)}
              />
            </label>
            {cvFile && (
              <div className="mt-4 flex items-center justify-between bg-indigo-500/10 border border-indigo-500/30 p-3 rounded-xl">
                <span className="text-indigo-300 text-sm font-medium truncate">{cvFile.name}</span>
                <span className="text-indigo-400 text-xs shadow-none">{(cvFile.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
            )}
          </div>

          {/* Photo Upload */}
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl relative">
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-indigo-400" /> Fotos Adicionales (PNG, JPG)
            </h3>
            
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-neutral-700 hover:border-indigo-500 hover:bg-neutral-800/50 rounded-xl cursor-pointer transition-all">
              <UploadCloud className="w-8 h-8 text-neutral-500 mb-2" />
              <span className="text-sm text-neutral-400 font-medium">Haz clic o arrastra tu imagen aquí</span>
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
              />
            </label>
            {photoFile && (
              <div className="mt-4 flex items-center justify-between bg-indigo-500/10 border border-indigo-500/30 p-3 rounded-xl">
                <span className="text-indigo-300 text-sm font-medium truncate">{photoFile.name}</span>
                <span className="text-indigo-400 text-xs shadow-none">{(photoFile.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
              <p className="text-red-400 text-sm font-medium">{errorMsg}</p>
            </div>
          )}
        </div>
      </div>
      
      <div className="flex justify-between pt-5 border-t border-neutral-800/50 mt-auto">
        <button 
          type="button" 
          onClick={prevStep}
          disabled={isSubmitting}
          className="flex items-center gap-2 text-neutral-400 hover:text-white px-6 py-3 rounded-xl font-medium transition-colors disabled:opacity-50"
        >
          <ArrowLeft className="w-4 h-4" /> Anterior
        </button>
        <button 
          type="button" 
          onClick={submitFinalBrief}
          disabled={isSubmitting}
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-8 py-3 rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)] disabled:opacity-70"
        >
          {isSubmitting ? (
            <><Loader2 className="w-5 h-5 animate-spin" /> Enviando...</>
          ) : (
            <>Enviar Brief <CheckCircle className="w-5 h-5" /></>
          )}
        </button>
      </div>
    </div>
  )
}
