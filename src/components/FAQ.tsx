'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "¿Qué es exactamente un CV interactivo?",
    answer: "Es una página web diseñada profesionalmente que reemplaza al tradicional PDF. Incluye animaciones, botones de contacto directo y está optimizado para verse perfecto tanto en celulares como en computadoras."
  },
  {
    question: "¿Cuánto tiempo tardan en entregarme mi CV?",
    answer: "Una vez que nos envías tu información y completas el pago, nuestro equipo de diseño y curaduría te entregará tu enlace personalizado en un plazo de 2 a 4 días hábiles."
  },
  {
    question: "¿Puedo actualizar mi información después?",
    answer: "¡Sí! Siempre puedes solicitar actualizaciones a tu CV. Dependiendo del plan que elijas, algunas actualizaciones menores están incluidas, o puedes adquirir paquetes de actualización a un bajo costo."
  },
  {
    question: "¿Aplica para cualquier profesión?",
    answer: "Totalmente. Hemos diseñado formatos específicos para ingenieros, diseñadores, mercadólogos, médicos, abogados y más. Adaptamos la estética a las necesidades de tu industria."
  },
  {
    question: "¿Dónde y cómo pago el servicio?",
    answer: "Aceptamos transferencias bancarias (SPEI), pago en tiendas de conveniencia (OXXO) y tarjetas de débito/crédito mediante nuestro enlace de pago seguro en línea. Todo el proceso lo inicias contactándonos."
  },
  {
    question: "¿El diseño es a la medida o es una plantilla?",
    answer: "Utilizamos estructuras base probadas en el mercado laboral, pero el diseño final (colores, tipografías, acomodo de portafolios) se personaliza especialmente para que haga match con tu perfil profesional."
  },
  {
    question: "¿Me ayudan a redactar mi experiencia laboral?",
    answer: "Sí, en los planes Profesionista y Premium utilizamos IA y curaduría manual para optimizar tus textos, haciéndolos pasar por los filtros de los reclutadores más exigentes (ATS)."
  },
  {
    question: "¿Por cuánto tiempo estará en línea mi CV?",
    answer: "Todos nuestros planes incluyen el hosting gratuito por 1 año a partir del día de entrega de tu enlace oficial. Una vez concluido el año, el costo de renovación es mínimo ($200 MXN anuales) para mantenerlo."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-neutral-900 border-y border-white/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white">
            Preguntas Frecuentes
          </h2>
          <p className="mt-4 text-gray-400">
            Todo lo que necesitas saber antes de dar el siguiente paso.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-neutral-800 rounded-2xl border border-white/5 overflow-hidden"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:bg-white/5 hover:bg-white/5 transition-colors"
                onClick={() => toggleOpen(index)}
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transform transition-transform duration-200 shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
