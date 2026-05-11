'use client';

import React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: "O Espaço Pedagógico Descomplica é excelente! Professores atenciosos, ambiente acolhedor e resultados visíveis no aprendizado. Recomendo.",
    author: "Guilherme Gomes de Almeida",
    info: "Aluno/Responsável",
    color: "bg-brand-tiffany",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjVgWRB1lYa7YBnJyHSg8S05oTHUh-As20WrneDT3A9ZLLwe6F4=w45-h45-p-rp-mo-br100"
  },
  {
    text: "O espaço é super agradável e os profissionais são excelentes, a Nicolle faz a diferença na vida da minha filha! O comprometimento com a educação molda o crescimento da minha filha de maneira única e tenho certeza de que de outras crianças também.",
    author: "Fernanda Reis",
    info: "Responsável",
    color: "bg-brand-purple",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjXNCCI-CNazC1VyrpS2CFdGgYK5qK7-JoS63cw5YrI-iyX_dtzR=w90-h90-p-rp-mo-br100"
  },
  {
    text: "Tenho muita admiração por esse lugar e pela Nicole, que está sempre pensando em cada detalhe e buscando o melhor para atender os alunos. Indico de olhos fechados.",
    author: "Luana Ferreira",
    info: "Responsável",
    color: "bg-amber-400",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjUzf72zzmkAUZbC4vl6H0WhzHdukStkRTOh1cKt10IcLA90xuDK=w90-h90-p-rp-mo-br100"
  },
  {
    text: "Minha total admiração por esse espaço 💕, profissionais de excelência. Super indico 😉❤️ Tenho total gratidão. Minhas filhas foram muito bem atendidas.",
    author: "Elaine dos Santos Silva pereira",
    info: "Responsável",
    color: "bg-emerald-400",
    image: "https://lh3.googleusercontent.com/a/ACg8ocIQX_VSFLkV2lge63VGFavRUnaxtO3IjzCqDbaO985mWEU-Sw=w90-h90-p-rp-mo-br100"
  }
];

export const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-poppins text-2xl sm:text-3xl md:text-4xl text-brand-purple font-semibold text-center mb-10 sm:mb-16"
        >
          O Que Nossos Alunos e Pais Dizem
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {testimonials.map((t, index) => (
            <motion.div 
              key={t.author}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
              className="bg-white p-6 sm:p-8 rounded-[2rem] border border-slate-100 shadow-sm relative group hover:shadow-xl transition-all flex flex-col"
            >
              <Quote className="absolute top-6 right-8 w-10 h-10 sm:w-12 sm:h-12 text-slate-100 group-hover:text-brand-purple/10 transition-colors" />
              <p className="text-slate-600 font-montserrat italic mb-8 relative z-10 text-sm sm:text-base leading-relaxed flex-grow">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 sm:gap-4 mt-auto">
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                  <Image 
                    src={t.image} 
                    alt={t.author} 
                    fill
                    className="object-cover" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 font-montserrat leading-tight">{t.author}</h4>
                  <p className="text-[10px] sm:text-xs text-slate-500 font-montserrat">{t.info}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
