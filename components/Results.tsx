'use client'

import React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  GraduationCap, 
  Star, 
  ArrowRight,
  BookOpen,
  Target,
  Sparkles
} from 'lucide-react';

const successStories = [
  {
    name: "Maria Eduarda",
    subject: "Matemática",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    challenge: "Sentia um nó no estômago só de abrir o livro. Acreditava piamente que 'não tinha nascido para exatas' e evitava participar das aulas por medo de errar.",
    evolution: "Começamos resgatando a base com paciência e acolhimento. Cada pequeno acerto foi celebrado, transformando o bloqueio em curiosidade e segurança.",
    result: "Média saltou de 3.5 para 8.2. O maior resultado não foi a nota, mas vê-la levantar a mão na escola para explicar a matéria aos colegas.",
    progress: 85,
    badge: "Confiança Restaurada",
    color: "from-blue-500/20 to-blue-600/20",
    icon: TrendingUp
  },
  {
    name: "João Pedro",
    subject: "Física & Química",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    challenge: "O risco de reprovação tirava o sono da família. João se sentia invisível nas aulas regulares e já tinha desistido de tentar entender as fórmulas.",
    evolution: "Relacionamos a ciência com o cotidiano e hobbies dele. O aprendizado deixou de ser uma obrigação abstrata e virou uma descoberta prática e lógica.",
    result: "Aprovação direta com média 7.8. João recuperou o brilho nos olhos e a certeza de que é capaz de aprender qualquer conteúdo complexo.",
    progress: 92,
    badge: "Evolução Real",
    color: "from-emerald-500/20 to-emerald-600/20",
    icon: Sparkles
  },
  {
    name: "Ana Clara",
    subject: "Redação & ENEM",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    challenge: "Travava diante da folha em branco. Sentia que suas ideias eram confusas e nunca seriam 'boas o suficiente' para uma banca avaliadora.",
    evolution: "Trabalhamos a estrutura como um quebra-cabeça e demos voz à sua personalidade. Escrever passou a ser um processo de organização e poder.",
    result: "Evolução impressionante de 540 para 920 pontos na redação final. Vaga garantida na universidade com a segurança de quem domina as palavras.",
    progress: 96,
    badge: "Voz Encontrada",
    color: "from-purple-500/20 to-purple-600/20",
    icon: GraduationCap
  },
  {
    name: "Lucas Henrique",
    subject: "Preparatório IF",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    challenge: "A pressão da prova parecia uma montanha intransponível. A ansiedade o fazia esquecer conteúdos que ele já sabia durante os simulados.",
    evolution: "Criamos um cronograma estratégico de estudos e técnicas de gestão emocional. Ensinamos não apenas a matéria, mas como ler a prova com calma.",
    result: "Aprovado em 5º lugar no Instituto Federal. O medo do 'impossível' se transformou na satisfação de ver o esforço planejado render frutos.",
    progress: 88,
    badge: "Conquista Estratégica",
    color: "from-orange-500/20 to-orange-600/20",
    icon: Target
  }
];

export const Results = () => {
  return (
    <section id="resultados" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Premium Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-20 left-0 w-72 h-72 bg-brand-purple/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-0 w-72 h-72 bg-brand-tiffany/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <div className="text-center mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-purple/5 text-brand-purple text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] font-montserrat">
              <Star className="w-3 h-3 fill-brand-purple" />
              Histórias de Transformação
            </span>
            <h2 className="font-poppins text-3xl sm:text-4xl lg:text-5xl text-slate-900 font-bold tracking-tight">
              Resultados que Transformam Vidas
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto font-montserrat text-base sm:text-lg leading-relaxed">
              Mais do que notas, construímos confiança. Confira como o acolhimento e a metodologia certa mudaram a trajetória acadêmica de nossos alunos.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {successStories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.21, 0.45, 0.32, 0.9] }}
              className="group"
            >
              <div className="h-full bg-white rounded-[2.5rem] p-8 sm:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_20px_50px_rgba(110,0,193,0.08)] transition-all duration-500 relative flex flex-col">
                
                {/* Profile Header */}
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-5">
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-3xl overflow-hidden shadow-inner ring-4 ring-slate-50 group-hover:ring-brand-purple/10 transition-all duration-500">
                      <Image 
                        src={story.avatar} 
                        alt={story.name} 
                        fill 
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h3 className="font-poppins text-xl font-bold text-slate-900 tracking-tight">
                        {story.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`w-2 h-2 rounded-full bg-gradient-to-tr ${story.color}`} />
                        <span className="text-xs font-montserrat font-bold text-slate-400 uppercase tracking-widest">
                          {story.subject}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`hidden sm:flex w-14 h-14 rounded-2xl bg-gradient-to-br ${story.color} items-center justify-center text-slate-700/80 shadow-sm transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-500`}>
                    <story.icon className="w-7 h-7" />
                  </div>
                </div>

                {/* Content Journey */}
                <div className="space-y-8 flex-grow">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-montserrat">
                      <div className="w-8 h-[1px] bg-slate-200" />
                      O Desafio
                    </div>
                    <p className="text-slate-600 font-montserrat italic leading-relaxed text-sm sm:text-base">
                      &quot;{story.challenge}&quot;
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-brand-purple uppercase tracking-widest font-montserrat">
                      <div className="w-8 h-[1px] bg-brand-purple/30" />
                      A Jornada
                    </div>
                    <p className="text-slate-700 font-montserrat leading-relaxed text-sm sm:text-base">
                      {story.evolution}
                    </p>
                  </div>

                  <div className="bg-brand-tiffany/5 rounded-3xl p-6 border border-brand-tiffany/10 group-hover:bg-brand-tiffany/10 transition-colors duration-500">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-7 h-7 rounded-full bg-brand-tiffany flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-[10px] font-bold text-brand-tiffany uppercase tracking-[0.2em] font-montserrat leading-none">A Vitória</span>
                    </div>
                    <p className="text-brand-purple font-poppins font-bold text-base sm:text-lg leading-snug">
                      {story.result}
                    </p>
                  </div>
                </div>

                {/* Visual Progress Footer */}
                <div className="mt-10 pt-8 border-t border-slate-50">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-montserrat">Progresso de Confiança</span>
                    <span className="text-sm font-bold text-brand-purple font-montserrat">{story.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-6">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${story.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                      className={`h-full bg-gradient-to-r ${story.color}`}
                    />
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="px-4 py-2 rounded-full border border-slate-100 bg-slate-50/50 flex items-center gap-2">
                      <Award className="w-4 h-4 text-yellow-500" />
                      <span className="text-[10px] font-bold text-slate-600 font-montserrat uppercase tracking-tight">{story.badge}</span>
                    </div>
                    <motion.div 
                      whileHover={{ x: 5 }}
                      className="ml-auto flex items-center gap-1 text-[11px] font-bold text-brand-purple uppercase tracking-widest cursor-pointer group/link"
                    >
                      Ver detalhes
                      <ArrowRight className="w-3 h-3 transition-transform group-hover/link:translate-x-1" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global CTA for Social Proof */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-slate-400 font-montserrat text-sm mb-6">
            Junte-se a centenas de alunos que voltaram a brilhar nos estudos.
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 bg-brand-purple text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-widest shadow-2xl shadow-brand-purple/20 hover:bg-brand-purple/90 transition-all font-montserrat"
          >
            Quero que meu filho evolua assim
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

