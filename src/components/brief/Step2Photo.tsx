'use client';

import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step2Schema, Step2Data } from '@/lib/validations/brief';
import { useBriefStore } from '@/store/useBriefStore';
import { ArrowLeft, ArrowRight, Camera, Upload, Loader2, X, SlidersHorizontal } from 'lucide-react';

export default function Step2Photo() {
  const { data, updateData, nextStep, prevStep } = useBriefStore();
  const [photoPreview, setPhotoPreview] = useState<string | null>(data.photoUrl || null);
  const [processedPreview, setProcessedPreview] = useState<string | null>(data.processedPhotoUrl || null);
  const [isUploading, setIsUploading] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const { handleSubmit, formState: { errors }, setValue, setError, clearErrors } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      photoUrl: data.photoUrl || '',
      processedPhotoUrl: data.processedPhotoUrl || '',
    }
  });

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const uploadToCloudinary = async (file: File | Blob) => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      setError('photoUrl', { message: 'Faltan credenciales de Cloudinary en el servidor.' });
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST',
        body: formData,
      });
      const uploadData = await res.json();
      if (uploadData.secure_url) {
        const originalUrl = uploadData.secure_url;
        // Transformaciones: Eliminar fondo + fondo automático predominante + mejora iluminación + nitidez + recorte cara circular 400x400
        const transformations = 'e_background_removal/b_auto:predominant/e_improve:outdoor:50/e_sharpen:80/c_fill,g_face,h_400,w_400,r_max';
        const processedUrl = originalUrl.replace('/upload/', `/upload/${transformations}/`);

        setValue('photoUrl', originalUrl, { shouldValidate: true });
        setValue('processedPhotoUrl', processedUrl, { shouldValidate: true });
        
        setPhotoPreview(originalUrl);
        setProcessedPreview(processedUrl);
        clearErrors('photoUrl');
      } else {
        throw new Error('Fallo la subida a Cloudinary');
      }
    } catch (err) {
      console.error(err);
      setError('photoUrl', { message: 'Hubo un error subiendo la foto. Intenta de nuevo.' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Clear previous local preview before true processed loads
      setPhotoPreview(URL.createObjectURL(file));
      setProcessedPreview(null);
      uploadToCloudinary(file);
    }
  };

  const startCamera = async () => {
    setCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setError('photoUrl', { message: 'No se pudo acceder a la cámara.' });
      setCameraActive(false);
    }
  };

  const takePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            setPhotoPreview(URL.createObjectURL(blob));
            setProcessedPreview(null);
            uploadToCloudinary(blob);
            stopCamera();
          }
        }, 'image/jpeg', 0.9);
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
    setCameraActive(false);
  };

  const onSubmit = (formData: Step2Data) => {
    updateData(formData);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
      <div className="flex-1 mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Tu Foto Profesional</h2>
        <p className="text-neutral-400 text-sm mb-8">Sube una foto. Nuestra IA mejorará la iluminación, quitará el fondo y la recortará automáticamente en una versión perfecta y profesional.</p>

        <div className="flex flex-col md:flex-row items-center gap-10">
          
          {/* Enhanced Preview Area */}
          <div className="flex flex-col items-center gap-4">
            <div className={`relative w-48 h-48 rounded-full overflow-hidden border-4 border-neutral-800 bg-neutral-900 flex items-center justify-center ${isUploading ? 'opacity-50' : ''}`}>
              {!photoPreview && !processedPreview && (
                <Upload className="w-10 h-10 text-neutral-600" />
              )}
              
              {photoPreview && !processedPreview && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photoPreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
              )}

              {photoPreview && processedPreview && (
                <div className="relative w-full h-full">
                  {/* Original Image Background */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photoPreview} alt="Original" className="absolute inset-0 w-full h-full object-cover grayscale opacity-50" />
                  
                  {/* Processed overlay clipped by slider */}
                  <div 
                    className="absolute inset-0"
                    style={{ clipPath: `polygon(0 0, ${sliderValue}% 0, ${sliderValue}% 100%, 0 100%)` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={processedPreview} alt="Procesada" className="absolute top-0 left-0 max-w-none object-cover" style={{ width: '184px', height: '184px' }} />
                  </div>
                  
                  {/* Slider Divider */}
                  <div 
                    className="absolute top-0 bottom-0 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10 w-1 cursor-ew-resize flex items-center justify-center"
                    style={{ left: `calc(${sliderValue}% - 2px)` }}
                  >
                    <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                      <SlidersHorizontal className="w-3 h-3 text-indigo-600" />
                    </div>
                  </div>

                  <input 
                    type="range" 
                    min="0" max="100" 
                    value={sliderValue} 
                    onChange={(e) => setSliderValue(Number(e.target.value))} 
                    className="absolute inset-0 opacity-0 cursor-ew-resize z-20 w-full h-full m-0 p-0" 
                  />
                </div>
              )}

              {isUploading && (
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-30 backdrop-blur-sm">
                  <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-2" />
                  <span className="text-xs text-white font-medium">Mejorando foto con IA...</span>
                </div>
              )}
            </div>
            {processedPreview && (
               <div className="flex w-full justify-between px-4 text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  <span className={sliderValue > 50 ? 'text-indigo-400' : ''}>Mejorada</span>
                  <span className={sliderValue <= 50 ? 'text-white' : ''}>Original</span>
               </div>
            )}
            {errors.photoUrl && <p className="text-red-400 text-xs font-medium text-center">{errors.photoUrl.message}</p>}
          </div>

          {/* Action Area */}
          <div className="flex-1 w-full flex flex-col gap-4">
            {!cameraActive ? (
              <div className="space-y-4">
                <label className="flex items-center justify-center gap-2 w-full bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl px-6 py-4 cursor-pointer transition-colors border border-neutral-700 hover:border-indigo-500/50">
                  <Upload className="w-5 h-5" />
                  <span className="font-medium">Subir desde dispositivo</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </label>
                
                <div className="flex items-center gap-4">
                  <div className="h-px bg-neutral-800 flex-1"></div>
                  <span className="text-neutral-500 text-sm font-medium">O</span>
                  <div className="h-px bg-neutral-800 flex-1"></div>
                </div>

                <button 
                  type="button" 
                  onClick={startCamera}
                  className="flex items-center justify-center gap-2 w-full bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 rounded-xl px-6 py-4 transition-colors border border-indigo-500/30 font-medium"
                >
                  <Camera className="w-5 h-5" />
                  Tomar foto ahora
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 w-full">
                <div className="relative w-full max-w-sm rounded-xl overflow-hidden bg-black border border-neutral-800 aspect-[4/3]">
                  <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover transform scale-x-[-1]" />
                  <button type="button" onClick={stopCamera} className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-black/80 rounded-full text-white transition-colors z-10">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <button 
                  type="button" 
                  onClick={takePhoto}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-indigo-500/25 transition-all w-full max-w-sm flex justify-center items-center gap-2"
                >
                  <Camera className="w-5 h-5" />
                  Capturar y Mejorar
                </button>
              </div>
            )}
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
          disabled={isUploading}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-8 py-3 rounded-xl font-medium transition-colors shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]"
        >
          Siguiente <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  )
}
