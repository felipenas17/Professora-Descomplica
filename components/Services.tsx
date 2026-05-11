'use client';

import React from 'react';
import { motion } from 'motion/react';
import { UserSearch, BookOpen, Users, ClipboardCheck } from 'lucide-react';

const services = [
  {
    title: 'Atendimento Especializado',
    description: 'Acompanhamento especializado voltado para alunos com transtornos e dificuldades de aprendizagem, com suporte individualizado e estratégias adaptadas.',
    icon: UserSearch,
    color: 'bg-brand-tiffany/10 text-brand-tiffany',
  },
  {
    title: 'Reforço escolar',
    description: 'Aulas voltadas para o acompanhamento escolar, com reforço de atividades, revisões e avaliações, desde a alfabetização até o ensino médio, abrangendo todas as disciplinas.',
    icon: BookOpen,
    color: 'bg-brand-purple/10 text-brand-purple',
  },
  {
    title: 'Aulas avulsas',
    description: 'Essas aulas são destinadas à contratação individual, com foco em esclarecimento de dúvidas, auxílio na realização de trabalhos, preparação para provas específicas e revisões para avaliações.',
    icon: Users,
    color: 'bg-amber-100 text-amber-600',
  },
  {
    title: 'Vestibulares e concursos',
    description: 'Turmas destinadas à preparação para exames, provas e concursos, com foco em alto desempenho e melhores resultados.',
    icon: ClipboardCheck,
    color: 'bg-emerald-100 text-emerald-600',
  }
];

export const Services = () => {
  return (
    <section id="servicos" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-16 space-y-4"
        >
          <h2 className="font-poppins text-2xl sm:text-3xl md:text-4xl text-brand-purple font-semibold">
            Nossos Serviços
          </h2>
          <p className="text-slate-600 max-w-3xl mx-auto font-montserrat text-sm sm:text-base leading-relaxed">
            Nosso trabalho é fundamentado nos princípios da Neuroaprendizagem, compreendendo como o cérebro aprende, processa informações e desenvolve habilidades ao longo do processo educacional. A partir dessa base, construímos planejamentos pedagógicos personalizados, respeitando o ritmo, as potencialidades e as necessidades individuais de cada aluno.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              whileHover={{ y: -8 }}
              className="glass p-6 sm:p-8 rounded-3xl group transition-all duration-300 hover:shadow-2xl hover:shadow-brand-purple/10"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${service.color} transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="font-poppins text-lg sm:text-xl font-semibold text-brand-purple mb-3 sm:mb-4">
                {service.title}
              </h3>
              <p className="text-sm text-slate-500 font-montserrat leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 sm:mt-16 p-8 sm:p-10 rounded-[2rem] bg-brand-purple/5 border border-brand-purple/10"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h3 className="font-poppins text-xl sm:text-2xl font-bold text-brand-purple">
                Modalidades de Ensino
              </h3>
              <p className="text-slate-600 font-montserrat text-sm sm:text-base leading-relaxed">
                O reforço escolar é oferecido em três modalidades: <strong>individual, em dupla e em grupo</strong>.
              </p>
            </div>
            <div className="space-y-4 text-slate-600 font-montserrat text-sm sm:text-base leading-relaxed">
              <p>
                Na modalidade individual, o aluno recebe acompanhamento totalmente personalizado e atenção exclusiva do professor. Já na modalidade em dupla, a mesma estratégia de ensino é aplicada de forma compartilhada entre dois alunos.
              </p>
              <p>
                As aulas em grupo são organizadas em turmas reduzidas, com no máximo seis alunos, garantindo maior aproveitamento, participação e qualidade no aprendizado.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
