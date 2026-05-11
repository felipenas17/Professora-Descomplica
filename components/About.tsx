'use client';

import React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { ShieldCheck, BrainCircuit } from 'lucide-react';

export const About = () => {
  return (
    <section id="sobre" className="py-20 sm:py-32 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-12 gap-12 sm:gap-16 lg:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-5 order-2 md:order-1"
          >
            <div className="relative rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl border-4 sm:border-8 border-white">
              <Image 
                src="https://lh3.googleusercontent.com/d/1j9dCKWrspkajCS7KGfKFFX6ieI31C53t"
                alt="Professora Descomplica em seu espaço pedagógico"
                width={600}
                height={800}
                className="w-full h-auto object-cover transition-transform hover:scale-105 duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
 
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="md:col-span-7 space-y-8 sm:space-y-10 order-1 md:order-2"
          >
            <div className="space-y-4">
              <span className="text-brand-tiffany font-bold uppercase tracking-widest text-xs font-montserrat">Nossa História</span>
              <h2 className="font-poppins text-3xl sm:text-4xl lg:text-5xl text-brand-purple font-bold leading-tight">
                Quem Somos e Nossa Missão
              </h2>
            </div>
            <div className="space-y-6 text-slate-600 font-montserrat text-base sm:text-lg leading-relaxed">
              <p>
                O Espaço Pedagógico Professora Descomplica nasceu da paixão por tornar o aprendizado algo leve, eficaz e verdadeiramente significativo. Acreditamos que cada aluno possui um ritmo único e potencialidades que esperam ser despertadas.
              </p>
              <p>
                Nossa missão é descomplicar a jornada acadêmica, oferecendo suporte integral que vai além do conteúdo, trabalhando a autoconfiança e a organização do estudante. Nossos valores são pautados na ética, no acolhimento e no compromisso com resultados reais.
              </p>
            </div>


          </motion.div>
        </div>
      </div>
    </section>
  );
};
