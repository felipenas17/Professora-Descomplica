'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';

export const FloatingButton = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleClick = () => {
    // Open WhatsApp
    window.open('https://wa.me/5522992757358', '_blank');
    setIsOpen(!isOpen);
    
    // Clear the success/open state after a delay if it's just a toggle
    if (!isOpen) {
      setTimeout(() => setIsOpen(false), 3000);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 font-montserrat">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="bg-white p-4 rounded-2xl shadow-2xl border border-slate-100 max-w-[200px] mb-2"
          >
            <p className="text-sm font-medium text-brand-purple leading-tight">
              Olá! Como podemos ajudar seu filho hoje?
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleClick}
        className="w-14 h-14 bg-brand-tiffany text-white rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-colors hover:bg-brand-tiffany/90"
        aria-label="Falar conosco"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6 fill-current" />
        )}
      </motion.button>
    </div>
  );
};
