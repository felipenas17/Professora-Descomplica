'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Facebook, Youtube } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto py-16 px-6 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="sm:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 overflow-hidden shadow-sm rounded-xl">
                <Image 
                  src="https://lh3.googleusercontent.com/d/1PBQdSo6PojTpZHkvHJ4YpSS5QcwK0R1m"
                  alt="Logo Professora Descomplica"
                  fill
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-brand-purple font-poppins">Professora Descomplica</h2>
            </div>
            <p className="font-montserrat text-sm text-slate-500 max-w-sm leading-relaxed">
              💡 Descomplicando os estudos e construindo aprendizagens! Da alfabetização ao Ensino Médio em Rio das Ostras - RJ.
            </p>
            <div className="flex gap-4 items-center pt-2">
              <Link href="https://www.instagram.com/professora_descomplica/" target="_blank" className="p-3 bg-white border border-slate-100 rounded-full text-slate-400 hover:text-brand-purple hover:shadow-lg transition-all group">
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-700">1.508 seguidores</span>
                <span className="text-[10px] text-slate-400">no Instagram</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 font-montserrat">Links Úteis</h4>
            <ul className="space-y-2 font-montserrat text-sm text-slate-500">
              <li><Link href="#sobre" className="hover:text-brand-purple transition-colors">Sobre Nós</Link></li>
              <li><Link href="#servicos" className="hover:text-brand-purple transition-colors">Nossos Serviços</Link></li>
              <li><Link href="#equipe" className="hover:text-brand-purple transition-colors">Equipe</Link></li>
              <li><Link href="#contato" className="hover:text-brand-purple transition-colors">Contato</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 font-montserrat">Legal</h4>
            <ul className="space-y-2 font-montserrat text-sm text-slate-500">
              <li><Link href="#" className="hover:text-brand-purple transition-colors">Privacidade</Link></li>
              <li><Link href="#" className="hover:text-brand-purple transition-colors">Termos de Uso</Link></li>
              <li><Link href="#" className="hover:text-brand-purple transition-colors">FAQ</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-montserrat text-xs text-slate-400">
            © 2024 Professora Descomplica - Espaço Pedagógico. Todos os direitos reservados.
          </p>
          <p className="font-montserrat text-xs text-slate-400">
            Desenvolvido com carinho para a educação.
          </p>
        </div>
      </div>
    </footer>
  );
};
