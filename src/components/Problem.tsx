'use client';

import { motion } from 'framer-motion';
import { Clock, EyeOff, LayoutTemplate } from 'lucide-react';

const stats = [
  {
    id: 1,
    name: 'El tiempo promedio que un reclutador mira tu CV.',
    value: '6 Segundos',
    icon: Clock,
  },
  {
    id: 2,
    name: 'De los CVs se descartan por formatos genéricos o aburridos.',
    value: '75%',
    icon: EyeOff,
  },
  {
    id: 3,
    name: 'De los reclutadores prefieren un CV interactivo y moderno.',
    value: '80%',
    icon: LayoutTemplate,
  },
]

export default function Problem() {
  return (
    <section id="problem" className="py-24 bg-neutral-900 border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-brand tracking-wide uppercase">El Problema</h2>
          <p className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            Un PDF estático ya no es suficiente
          </p>
          <p className="mt-4 text-xl text-gray-400">
            En un mercado tan competitivo, enviar el mismo formato de Word/PDF que envían otros 100 candidatos garantiza que pases desapercibido.
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-neutral-800/50 p-8 rounded-2xl border border-white/5 hover:border-brand/50 transition-colors"
            >
              <div className="w-14 h-14 rounded-full bg-brand/10 flex items-center justify-center mb-6">
                <stat.icon className="h-7 w-7 text-brand" aria-hidden="true" />
              </div>
              <div className="text-4xl font-extrabold tracking-tight text-white mb-2">
                {stat.value}
              </div>
              <div className="text-base text-gray-400">
                {stat.name}
              </div>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
