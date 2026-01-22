
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section className="py-32 lg:py-48 bg-white overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-8 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-start">
          
          {/* Left Side: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="font-montserrat font-black text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.9] tracking-tighter mb-8">
                <span className="text-[#001F3F] block">VAMOS</span>
                <span className="text-[#E50914] block">CONVERSAR?</span>
              </h2>
              <p className="text-gray-500 text-lg lg:text-xl max-w-md leading-relaxed">
                Estamos prontos para atender suas necessidades e ouvir suas sugestões. Entre em contato com nossa equipe.
              </p>
            </div>

            <div className="space-y-10 mb-16">
              {/* Phone */}
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 rounded-full border-2 border-[#E50914]/10 flex items-center justify-center text-[#E50914]">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-1">Telefone</p>
                  <p className="text-xl font-bold text-[#001F3F]">+55 83 3216-7800</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 rounded-full border-2 border-[#E50914]/10 flex items-center justify-center text-[#E50914]">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-1">E-mail</p>
                  <p className="text-xl font-bold text-[#001F3F]">contato@acandido.com.br</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 rounded-full border-2 border-[#E50914]/10 flex items-center justify-center text-[#E50914]">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-1">Endereço</p>
                  <p className="text-xl font-bold text-[#001F3F]">Distrito Industrial, João Pessoa - PB, 58082-000</p>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-4">
              {[
                { icon: <Instagram size={20} />, href: '#' },
                { icon: <Facebook size={20} />, href: '#' },
                { icon: <Linkedin size={20} />, href: '#' }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href}
                  className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#E50914] hover:border-[#E50914] transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-[#001F3F] p-10 md:p-16 lg:p-20 rounded-[1.5rem] shadow-2xl relative overflow-hidden"
          >
            <form className="space-y-10">
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Nome Completo</label>
                  <input 
                    type="text" 
                    placeholder="Seu nome"
                    className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-white transition-all text-sm font-medium" 
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">E-mail</label>
                  <input 
                    type="email" 
                    placeholder="seu@email.com"
                    className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-white transition-all text-sm font-medium" 
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Assunto</label>
                <select className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-white transition-all text-sm font-medium appearance-none">
                  <option className="bg-[#001F3F]">Institucional</option>
                  <option className="bg-[#001F3F]">Comercial & Logística</option>
                  <option className="bg-[#001F3F]">Trabalhe Conosco</option>
                  <option className="bg-[#001F3F]">Outros</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Mensagem</label>
                <textarea 
                  rows={4} 
                  placeholder="Como podemos ajudar?"
                  className="w-full bg-transparent border-b border-gray-600 py-3 text-white focus:outline-none focus:border-white transition-all text-sm font-medium resize-none"
                ></textarea>
              </div>

              <div className="pt-8">
                <button 
                  type="submit" 
                  className="w-full py-6 bg-[#FF0000] text-white text-[11px] font-black uppercase tracking-[0.4em] transition-all duration-300 hover:bg-[#CC0000] shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                >
                  Enviar Mensagem
                </button>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
