'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';

const examples = [
  {
    name: 'Daniela Ramírez',
    role: 'Senior Graphic Designer',
    url: 'https://cv-daniela-ramirez.vercel.app',
    bg: 'bg-gradient-to-br from-purple-600/20 to-pink-600/20',
  },
  {
    name: 'Carlos Mendoza',
    role: 'Software Engineer',
    url: '#',
    bg: 'bg-gradient-to-br from-blue-600/20 to-cyan-600/20',
  },
  {
    name: 'Ana García',
    role: 'Marketing Manager',
    url: '#',
    bg: 'bg-gradient-to-br from-emerald-600/20 to-teal-600/20',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">
            Destaca en tu industria
          </h2>
          <p className="text-xl text-gray-400">
            Explora cómo se ven nuestros CVs en diferentes perfiles profesionales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {examples.map((example, index) => (
            <motion.div
              key={example.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-2xl border border-white/10 group ${example.bg}`}
            >
              <div className="aspect-[4/3] p-8 flex flex-col justify-end">
                <div className="absolute inset-0 bg-neutral-900/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-medium flex items-center gap-2">
                    Ver en vivo <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:translate-y-[-10px] transition-transform duration-300">
                    {example.name}
                  </h3>
                  <p className="text-brand-light font-medium group-hover:translate-y-[-10px] transition-transform duration-300 delay-75">
                    {example.role}
                  </p>
                </div>
              </div>
              <Link href={example.url} target="_blank" className="absolute inset-0 z-20">
                <span className="sr-only">Ver CV de {example.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
