'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Loader2, CheckCircle2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { sendContactEmail, type ContactFormData } from '@/app/actions';

const contactSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  subject: z.string().min(5, 'Assunto deve ter pelo menos 5 caracteres'),
  message: z.string().min(10, 'Mensagem deve ter pelo menos 10 caracteres'),
});

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      // Create form data for Netlify submission
      const formData = new FormData();
      formData.append('form-name', 'contact');
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });

      // Submit to Netlify
      const response = await fetch('/', {
        method: 'POST',
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as any).toString(),
      });

      if (response.ok) {
        setIsSuccess(true);
        
        // Construct WhatsApp message
        const message = `Olá! Meu nome é ${data.name}. \nE-mail: ${data.email} \nAssunto: ${data.subject} \nMensagem: ${data.message}`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/5522992757358?text=${encodedMessage}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');
        
        reset();
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        // Fallback to WhatsApp if Netlify fails
        const message = `Olá! Meu nome é ${data.name}. \nE-mail: ${data.email} \nAssunto: ${data.subject} \nMensagem: ${data.message}`;
        window.open(`https://wa.me/5522992757358?text=${encodeURIComponent(message)}`, '_blank');
        setIsSuccess(true);
        reset();
      }
    } catch (error) {
      console.error('Submission error:', error);
      // Construct WhatsApp message as fallback
      const message = `Olá! Meu nome é ${data.name}. \nE-mail: ${data.email} \nAssunto: ${data.subject} \nMensagem: ${data.message}`;
      window.open(`https://wa.me/5522992757358?text=${encodeURIComponent(message)}`, '_blank');
      setIsSuccess(true);
      reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-12 sm:space-y-24">
      <section id="contato" className="py-20 sm:py-32 bg-brand-purple text-white relative overflow-hidden">
        {/* Decorative circle for background */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-20 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8 lg:sticky lg:top-32"
            >
              <div className="space-y-4">
                <span className="text-brand-tiffany font-bold uppercase tracking-widest text-xs font-montserrat">Contato</span>
                <h2 className="font-poppins text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  Fale Conosco e Agende Sua Aula
                </h2>
              </div>
              <p className="text-lg text-purple-100 opacity-90 font-montserrat leading-relaxed max-w-lg">
                Estamos prontos para entender os desafios do seu filho e traçar o melhor caminho para o sucesso escolar. Preencha o formulário e entraremos em contato em até 24h.
              </p>
              
              <div className="space-y-4 sm:space-y-6">
                <a 
                  href="https://wa.me/5522992757358" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-4 group hover:bg-white/5 p-3 rounded-2xl transition-all"
                >
                  <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-brand-tiffany/20 transition-all group-hover:scale-110">
                    <Phone className="w-6 h-6 text-brand-tiffany" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg sm:text-xl font-montserrat font-bold">(22) 99275-7358</span>
                    <span className="text-[10px] sm:text-xs text-brand-tiffany font-bold uppercase tracking-widest mt-1">Clique para WhatsApp</span>
                  </div>
                </a>
                <div className="flex items-center gap-4 p-3">
                  <div className="p-4 bg-white/10 rounded-2xl shrink-0">
                    <Mail className="w-6 h-6 text-brand-tiffany" />
                  </div>
                  <span className="text-sm sm:text-base md:text-lg font-montserrat break-all sm:break-normal">professoradescomplica@gmail.com</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="glass p-6 sm:p-10 lg:p-12 rounded-[2.5rem] text-slate-900 shadow-2xl relative overflow-hidden"
            >
              {isSuccess && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-20 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center text-center p-8"
                >
                  <div className="w-20 h-20 bg-brand-tiffany/10 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-12 h-12 text-brand-tiffany" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-brand-purple mb-4">Mensagem Enviada!</h3>
                  <p className="text-slate-600 font-montserrat mb-8 max-w-xs">Agradecemos o contato. Retornaremos em breve!</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="bg-brand-purple/10 text-brand-purple px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-brand-purple/20 transition-all"
                  >
                    Enviar outra mensagem
                  </button>
                </motion.div>
              )}

              <form 
                onSubmit={handleSubmit(onSubmit)} 
                className="space-y-6"
                name="contact"
                method="POST"
                data-netlify="true"
              >
                <input type="hidden" name="form-name" value="contact" />
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-montserrat ml-2">Nome Completo</label>
                  <input 
                    {...register('name')}
                    type="text" 
                    placeholder="Seu nome"
                    className={`w-full bg-slate-50 border ${errors.name ? 'border-red-500' : 'border-slate-100'} rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-tiffany transition-all font-montserrat`}
                  />
                  {errors.name && <p className="text-red-500 text-[10px] ml-2">{errors.name.message}</p>}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-montserrat ml-2">E-mail</label>
                    <input 
                      {...register('email')}
                      type="email" 
                      placeholder="seu@email.com"
                      className={`w-full bg-slate-50 border ${errors.email ? 'border-red-500' : 'border-slate-100'} rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-tiffany transition-all font-montserrat`}
                    />
                    {errors.email && <p className="text-red-500 text-[10px] ml-2">{errors.email.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-montserrat ml-2">Assunto</label>
                    <input 
                      {...register('subject')}
                      type="text" 
                      placeholder="Ex: Reforço 9º ano"
                      className={`w-full bg-slate-50 border ${errors.subject ? 'border-red-500' : 'border-slate-100'} rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-tiffany transition-all font-montserrat`}
                    />
                    {errors.subject && <p className="text-red-500 text-[10px] ml-2">{errors.subject.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-montserrat ml-2">Mensagem</label>
                  <textarea 
                    {...register('message')}
                    placeholder="Como podemos ajudar?"
                    rows={4}
                    className={`w-full bg-slate-50 border ${errors.message ? 'border-red-500' : 'border-slate-100'} rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-tiffany transition-all font-montserrat resize-none`}
                  />
                  {errors.message && <p className="text-red-500 text-[10px] ml-2">{errors.message.message}</p>}
                </div>

                <motion.button 
                  disabled={isSubmitting}
                  whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                  className="w-full bg-brand-purple text-white font-bold uppercase tracking-wider py-5 rounded-2xl shadow-xl hover:bg-brand-purple/90 transition-all font-montserrat flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed shadow-brand-purple/20"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    'Enviar Mensagem'
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32 max-w-7xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-20"
        >
          <span className="text-brand-tiffany font-bold uppercase tracking-widest text-xs font-montserrat">Localização</span>
          <h2 className="font-poppins text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-purple mt-2">
            Onde Nos Encontrar
          </h2>
        </motion.div>
        
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 bg-purple-50 rounded-[2.5rem] p-8 sm:p-10 flex flex-col justify-center space-y-10"
          >
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Professora+Descomplica+R.+Vicente+Viana+293+Rio+das+Ostras" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex gap-5 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 flex items-center justify-center shrink-0 group-hover:bg-brand-purple group-hover:scale-110 transition-all duration-300">
                <MapPin className="w-6 h-6 text-brand-purple group-hover:text-white" />
              </div>
              <div className="pt-1">
                <h4 className="font-bold font-montserrat text-lg group-hover:text-brand-purple transition-colors">Endereço</h4>
                <p className="text-sm sm:text-base text-slate-500 font-montserrat leading-relaxed">R. Vicente Viana, 293 - Novo, Rio das Ostras - RJ, 28893-467</p>
              </div>
            </a>

            <div className="flex gap-5">
              <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-brand-purple" />
              </div>
              <div className="pt-1">
                <h4 className="font-bold font-montserrat text-lg">Horário</h4>
                <p className="text-sm sm:text-base text-slate-500 font-montserrat leading-relaxed">
                  Segunda a Quinta: 08h às 18h
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-8 h-[350px] sm:h-[450px] lg:h-auto rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-100 relative group"
          >
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Rua%20Vicente%20Viana,%20293%20-%20Novo,%20Rio%20das%20Ostras%20-%20RJ&t=&z=17&ie=UTF8&iwloc=&output=embed"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
