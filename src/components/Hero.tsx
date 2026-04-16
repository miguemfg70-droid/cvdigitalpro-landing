'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-neutral-950">
      {/* Background elements */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
        <div className="w-[600px] h-[600px] rounded-full bg-brand/20 blur-[120px] pointer-events-none" />
      </div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3">
        <div className="w-[500px] h-[500px] rounded-full bg-purple-500/20 blur-[120px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-light text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>El estándar para profesionistas modernos</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              Tu CV como <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-purple-400">
                nunca lo habías visto
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
              Transformamos tu currículum en una experiencia web interactiva, optimizada para destacar y diseñada para que los reclutadores no puedan ignorarte.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#contact" className="group flex items-center justify-center gap-2 bg-brand hover:bg-brand-light text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                Crear mi CV Digital
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="#gallery" className="flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white/90 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
                Ver ejemplos
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border-2 border-neutral-950" />
                ))}
              </div>
              <p>+500 profesionales ya tienen el suyo</p>
            </div>
          </motion.div>

          {/* Visual Content / Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative lg:h-[600px] flex justify-center items-center perspective-1000"
          >
            {/* Main Mockup Window */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-full max-w-md bg-neutral-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden shadow-brand/20 z-20"
            >
              {/* Browser Header */}
              <div className="h-8 bg-neutral-800/80 border-b border-white/10 flex items-center px-4 gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              
              {/* Mockup Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-neutral-700 animate-pulse" />
                  <div>
                    <div className="w-32 h-4 bg-neutral-700 rounded mb-2 animate-pulse" />
                    <div className="w-24 h-3 bg-brand/30 rounded animate-pulse" />
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="w-full h-3 bg-neutral-800 rounded" />
                  <div className="w-5/6 h-3 bg-neutral-800 rounded" />
                  <div className="w-4/6 h-3 bg-neutral-800 rounded" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-neutral-800 rounded-xl border border-white/5" />
                  <div className="h-24 bg-neutral-800 rounded-xl border border-white/5" />
                </div>
              </div>
            </motion.div>

            {/* Floating Element 1 */}
            <motion.div 
              animate={{ y: [0, 15, 0], x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
              className="absolute -right-8 top-1/4 bg-neutral-800/80 backdrop-blur border border-white/10 p-4 rounded-xl shadow-xl z-30 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="bg-brand/20 p-2 rounded-lg text-brand-light">
                  <span className="font-bold text-lg">98%</span>
                </div>
                <div className="text-sm">
                  <p className="text-white font-medium">Lectura</p>
                  <p className="text-gray-400 text-xs">por reclutadores</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Element 2 */}
            <motion.div 
              animate={{ y: [0, -15, 0], x: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
              className="absolute -left-8 bottom-1/3 bg-neutral-800/80 backdrop-blur border border-white/10 p-4 rounded-xl shadow-xl z-30 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                </div>
                <div className="text-sm">
                  <p className="text-white font-medium">Diseño Único</p>
                  <p className="text-gray-400 text-xs">Totalmente responsivo</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
