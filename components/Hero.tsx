'use client';

import React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { PlayCircle, MessageCircle, ShieldCheck } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="home" className="relative pt-24 pb-12 sm:pt-32 sm:pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-brand-purple/10 via-transparent to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 md:space-y-8"
        >
          <span className="inline-block bg-brand-tiffany/10 text-brand-tiffany px-4 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider font-montserrat">
            Excelência em Pedagogia
          </span>
          <h1 className="font-poppins text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-brand-purple font-bold leading-tight">
            Somos um Espaço Pedagógico Especializado
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-xl font-montserrat leading-relaxed">
            Com metodologia própria, oferecemos aulas de reforço escolar e atendimento especializado, planejadas de forma estratégica para proporcionar um ensino mais eficiente, acolhedor e direcionado aos melhores resultados.
          </p>
          
          <div className="flex flex-col xs:flex-row gap-4 pt-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full xs:w-auto bg-brand-purple text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider shadow-xl shadow-brand-purple/20 hover:bg-brand-purple/90 transition-all font-montserrat text-sm sm:text-base"
            >
              Matricule-se Já
            </motion.button>
            <motion.a 
              href="https://wa.me/5522992757358"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full xs:w-auto flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider shadow-xl shadow-green-500/20 hover:bg-[#20ba5a] transition-all font-montserrat text-sm sm:text-base"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white" />
              WhatsApp
            </motion.a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative group"
        >
          {/* Decorative elements to "valorizar" the photo */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-brand-purple/20 to-brand-tiffany/20 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
          <div className="absolute -inset-1 bg-gradient-to-tr from-brand-purple/40 to-brand-tiffany/40 rounded-[2.6rem] opacity-20 blur-sm"></div>
          
          <div className="relative z-10 w-full aspect-video md:aspect-[16/10] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
            <Image 
              src="https://lh3.googleusercontent.com/d/1PiiPRAFGc2puSSCCuXnBL-J6qThzzirE"
              alt="Sala de estudos Espaço Professora Descomplica"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              priority
              referrerPolicy="no-referrer"
            />
            {/* Elegant overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-purple/40 via-transparent to-transparent opacity-60"></div>
          </div>

          {/* Floating badge for extra "value" */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl z-20 hidden sm:block border border-slate-100"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-tiffany/10 flex items-center justify-center text-brand-tiffany">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Ambiente</p>
                <p className="text-sm font-bold text-slate-800 font-poppins">100% Seguro</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
