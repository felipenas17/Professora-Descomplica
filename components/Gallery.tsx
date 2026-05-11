'use client';

import React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';

const spaceImages = [
  {
    src: "https://lh3.googleusercontent.com/d/12KZUTSFqgZLbCrHzvfn1C-rdLY8sm118", 
    alt: "Espaço Pedagógico Foto 1",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1kcLyXinjqohhQ2xhuzCFS7VCoOhgWrqf",
    alt: "Espaço Pedagógico Foto 2",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1OIhXiRiVuT-WvZ8zSbyySMxssWYeuhSx",
    alt: "Espaço Pedagógico Foto 3",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1gL2J28kVsFu6-va44rwMYRkiafsQ0RxP",
    alt: "Espaço Pedagógico Foto 4",
  },
  {
    src: "https://lh3.googleusercontent.com/d/14nnimAV7RdAPQP8ZuEQ8XEyMse2EVrzq",
    alt: "Espaço Pedagógico Foto 5",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1H7cRAVd27UKFin_DD71SNMXRNJxjUSqq",
    alt: "Espaço Pedagógico Foto 6",
  },
  {
    src: "https://lh3.googleusercontent.com/d/19ubA6263H6uqE-_v0mc4DKCBCQCP9xrL",
    alt: "Espaço Pedagógico Foto 7",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1loIuxEzjngvQo_9oKKP5srw5SJ-P1Bhz",
    alt: "Espaço Pedagógico Foto 8",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1ogzJ19KUR_BwS0fNLXKQy5q3Li9SfuQD",
    alt: "Espaço Pedagógico Foto 9",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1fb5PHcFnYcZ3a55wbil8sM-fbtu7U0Vc",
    alt: "Espaço Pedagógico Foto 10",
  },
  {
    src: "https://lh3.googleusercontent.com/d/1eicK7NIKIXZVgfIm8wdjz7zxBWRl-K7n",
    alt: "Espaço Pedagógico Foto 11",
  },
];

export const Gallery = () => {
  return (
    <section id="galeria" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="font-poppins text-2xl sm:text-3xl md:text-4xl text-brand-purple font-semibold">
            Conheça Nosso Espaço
          </h2>
          <p className="text-slate-600 max-w-3xl mx-auto font-montserrat mt-2 sm:mt-4 text-sm sm:text-base leading-relaxed">
            Nosso espaço foi desenvolvido para potencializar o aprendizado em todos os aspectos. Oferecemos um ambiente climatizado, seguro, confortável e bem estruturado, com organização e tranquilidade ideais para o foco nos estudos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {spaceImages.map((image, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.02 }}
              className={`relative group rounded-2xl overflow-hidden shadow-lg border-2 border-slate-50 aspect-[4/3] ${index === 0 ? "sm:col-span-2 lg:col-span-2" : ""}`}
            >
              <Image 
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
