'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

const NavLink = ({ href, children, active = false, onClick }: { href: string, children: React.ReactNode, active?: boolean, onClick?: () => void }) => (
  <Link 
    href={href} 
    onClick={onClick}
    className={`text-sm md:text-base font-medium transition-colors hover:text-brand-purple ${active ? 'text-brand-purple font-bold md:border-b-2 border-brand-purple pb-1' : 'text-slate-600'}`}
  >
    {children}
  </Link>
);

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#sobre", label: "Sobre Nós" },
    { href: "#servicos", label: "Serviços" },
    { href: "#galeria", label: "Espaço" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#contato", label: "Contato" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-sm">
      <nav className="flex justify-between items-center px-4 sm:px-8 md:px-12 py-3 md:py-4 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 sm:gap-4 group shrink-0">
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 overflow-hidden transition-transform group-hover:scale-105">
            <Image 
              src="https://lh3.googleusercontent.com/d/1PBQdSo6PojTpZHkvHJ4YpSS5QcwK0R1m"
              alt="Logo Professora Descomplica"
              fill
              className="object-contain"
              priority
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-lg sm:text-xl md:text-2xl font-black text-brand-purple tracking-tighter font-poppins hidden xs:block">
            Professora Descomplica
          </span>
        </Link>
        
        <ul className="hidden lg:flex gap-6 xl:gap-10 items-center font-montserrat mx-4 xl:mx-12">
          {navItems.map((item) => (
            <li key={item.href}><NavLink href={item.href}>{item.label}</NavLink></li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-4 md:gap-8">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const message = encodeURIComponent(
                "Olá! Gostaria de agendar uma avaliação diagnóstica.\n\n" +
                "Checklist:\n" +
                "- Nome do aluno: \n" +
                "- Responsável: \n" +
                "- Escola que estuda: \n" +
                "- Turma: \n" +
                "- Turno: \n" +
                "- O que procura de ajuda: "
              );
              window.open(`https://wa.me/5522992757358?text=${message}`, '_blank');
            }}
            className="bg-brand-purple text-white px-3 sm:px-5 md:px-8 py-2 md:py-3 rounded-full text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-wider hover:bg-brand-purple/90 transition-all shadow-md font-montserrat whitespace-nowrap"
          >
            Avaliação <span className="hidden sm:inline">diagnóstica</span>
          </motion.button>

          <button 
            className="lg:hidden p-1.5 sm:p-2 text-brand-purple"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} className="sm:w-7 sm:h-7" /> : <Menu size={24} className="sm:w-7 sm:h-7" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden shadow-xl"
          >
            <ul className="flex flex-col py-8 px-6 gap-6 font-montserrat text-center">
              {navItems.map((item) => (
                <li key={item.href}>
                  <NavLink 
                    href={item.href} 
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="text-lg">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
