'use client';

import { motion } from 'framer-motion';
import { Send, Cpu, Rocket } from 'lucide-react';

const steps = [
  {
    id: 1,
    name: 'Envíanos tu información',
    description: 'Sube tu CV actual en Word o PDF, junto con tu fotografía profesional. Nosotros nos encargamos de analizarlo.',
    icon: Send,
  },
  {
    id: 2,
    name: 'Curaduría y Diseño',
    description: 'Nuestro equipo estructura la información y crea un diseño personalizado adaptado a tu perfil y profesión.',
    icon: Cpu,
  },
  {
    id: 3,
    name: 'Lanzamiento Online',
    description: 'Recibes el enlace público a tu nuevo CV interactivo, listo para ser compartido con cualquier reclutador o empresa.',
    icon: Rocket,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-neutral-900 border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Cómo funciona
          </h2>
          <p className="mt-4 text-xl text-gray-400">
            Tu nuevo CV en tres sencillos pasos
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-neutral-800" aria-hidden="true" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative text-center"
              >
                <div className="w-24 h-24 mx-auto bg-neutral-900 border-4 border-neutral-800 rounded-full flex items-center justify-center relative z-10 shadow-xl mb-6">
                  <step.icon className="w-10 h-10 text-brand" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center font-bold text-sm">
                    {step.id}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
