'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const phoneNumber = "523411501739";
  const defaultMessage = "Hola, me interesa conocer más sobre los planes de CV Digital Pro.";

  return (
    <motion.a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-lg shadow-[#25D366]/30 flex items-center justify-center transition-colors group"
    >
      <MessageCircle className="w-7 h-7" />
      {/* Optional: Add a small pulsing effect behind */}
      <span className="absolute w-full h-full rounded-full bg-[#25D366]/40 animate-ping -z-10"></span>
    </motion.a>
  );
}
