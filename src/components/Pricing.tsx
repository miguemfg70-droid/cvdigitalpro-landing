'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const phoneNumber = "523411501739";

const tiers = [
  {
    name: 'Estudiante',
    href: `https://wa.me/${phoneNumber}?text=Hola,%20me%20interesa%20el%20plan%20Estudiante%20para%20mi%20CV%20Digital.`,
    priceMonthly: 500,
    description: 'Perfecto para recién egresados o estudiantes buscando sus primeras prácticas.',
    features: [
      'Diseño Responsivo',
      'Hosting Incluido (1 año)',
      'Sección de Educación',
      'Galería de Proyectos Escolares',
      'Botón de Contacto Directo'
    ],
    featured: false,
  },
  {
    name: 'Profesionista',
    href: `https://wa.me/${phoneNumber}?text=Hola,%20me%20interesa%20el%20plan%20Profesionista%20para%20mi%20CV%20Digital.`,
    priceMonthly: 600,
    description: 'La opción ideal para destacar tu experiencia laboral en el mercado.',
    features: [
      'Todo lo del plan Estudiante',
      'Optimización de textos con IA',
      'Sección de Experiencia Laboral',
      'Gráfica de Habilidades',
      'Analíticas Básicas (Vistas)',
      'Soporte Prioritario'
    ],
    featured: true,
  },
  {
    name: 'Premium',
    href: `https://wa.me/${phoneNumber}?text=Hola,%20me%20interesa%20el%20plan%20Premium%20para%20mi%20CV%20Digital.`,
    priceMonthly: 900,
    description: 'Para perfiles directivos o creativos que necesitan el máximo impacto.',
    features: [
      'Todo lo del plan Profesionista',
      'Dominio Personalizado (.com)',
      'Animaciones Avanzadas',
      'Múltiples Idiomas',
      'Modo Oscuro/Claro',
      'Descarga a PDF PDF automatizada'
    ],
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Inversión justa, impacto masivo
          </h2>
          <p className="mt-4 text-xl text-gray-400">
            Elige el plan que mejor se adapte a la etapa de tu carrera.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 ${
                tier.featured 
                ? 'bg-neutral-800 border-2 border-brand shadow-2xl shadow-brand/20 lg:scale-105 z-10' 
                : 'bg-neutral-900 border border-white/10'
              }`}
            >
              {tier.featured && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-brand text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Más popular
                  </span>
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-white mb-2">{tier.name}</h3>
                <p className="text-gray-400 text-sm h-12">{tier.description}</p>
              </div>
              
              <div className="mb-8">
                <span className="text-5xl font-extrabold text-white">${tier.priceMonthly}</span>
                <span className="text-gray-400 font-medium"> MXN</span>
                <p className="text-sm text-brand-light mt-1 text-center bg-brand/10 p-1.5 rounded-lg border border-brand/20">Pago único (1 año de servicio)</p>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="h-5 w-5 text-brand shrink-0 mr-3" />
                    <span className="text-sm text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={tier.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full block text-center py-4 rounded-xl font-bold transition-all ${
                  tier.featured
                    ? 'bg-brand text-white hover:bg-brand-light hover:shadow-lg hover:shadow-brand/30'
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                Contratar por WhatsApp
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
