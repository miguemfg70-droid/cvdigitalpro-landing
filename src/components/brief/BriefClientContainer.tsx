'use client';

import { useState, useEffect } from 'react';
import { useBriefStore } from '@/store/useBriefStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

import Step1PersonalData from './Step1PersonalData';
import Step2Photo from './Step2Photo';
import Step3About from './Step3About';
import Step4Experience from './Step4Experience';
import Step5Education from './Step5Education';
import Step6Skills from './Step6Skills';
import Step7Style from './Step7Style';
import Step8Documents from './Step8Documents';

const STEPS = [
  { id: 1, title: 'Datos' },
  { id: 2, title: 'Foto' },
  { id: 3, title: 'Sobre Mí' },
  { id: 4, title: 'Experiencia' },
  { id: 5, title: 'Educación' },
  { id: 6, title: 'Habilidades' },
  { id: 7, title: 'Estilo' },
  { id: 8, title: 'Documentos' },
];

export default function BriefClientContainer({ clienteId }: { clienteId: string }) {
  const [mounted, setMounted] = useState(false);
  const { currentStep } = useBriefStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Retorna algo con el mismo tamaño aproximado o un skeleton para evitar saltos.
    return <div className="animate-pulse bg-neutral-900 rounded-2xl h-[500px] w-full border border-neutral-800"></div>;
  }

  const progressPercentage = ((currentStep) / STEPS.length) * 100;

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <Step1PersonalData />;
      case 2: return <Step2Photo />;
      case 3: return <Step3About />;
      case 4: return <Step4Experience />;
      case 5: return <Step5Education />;
      case 6: return <Step6Skills />;
      case 7: return <Step7Style />;
      case 8: return <Step8Documents clienteId={clienteId} />;
      default: return null;
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Barra de progreso visual */}
      <div className="bg-neutral-900/50 backdrop-blur-md rounded-2xl border border-neutral-800 p-6 flex flex-col gap-4 shadow-xl">
        <div className="flex justify-between items-end mb-2">
          <div className="text-sm font-medium text-neutral-400">
            Paso {currentStep} de {STEPS.length}
          </div>
          <div className="text-sm font-bold text-indigo-400">
            {Math.round(progressPercentage)}% Completado
          </div>
        </div>

        {/* Progress Bar Track */}
        <div className="relative w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          />
        </div>

        {/* Step Indicators */}
        <div className="hidden md:flex justify-between w-full mt-4">
          {STEPS.map((step) => {
            const isCompleted = step.id < currentStep;
            const isCurrent = step.id === currentStep;

            return (
              <div key={step.id} className="flex flex-col items-center gap-2">
                <div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300
                    ${isCompleted ? 'bg-indigo-500 text-white' : isCurrent ? 'bg-neutral-800 border-2 border-indigo-500 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'bg-neutral-800 text-neutral-500'}
                  `}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : step.id}
                </div>
                <span className={`text-xs font-medium transition-colors duration-300 ${isCurrent ? 'text-indigo-400' : isCompleted ? 'text-neutral-300' : 'text-neutral-600'}`}>
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content Area */}
      <div className="bg-neutral-900/80 backdrop-blur-md rounded-2xl border border-neutral-800 p-6 md:p-8 shadow-xl min-h-[400px] relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
