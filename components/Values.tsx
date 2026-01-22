import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Users, Zap } from 'lucide-react';

const valueItems = [
  {
    icon: <Award size={32} />,
    title: 'Excelência',
    desc: 'Buscamos o padrão ouro em cada operação e atendimento realizado pelo grupo.'
  },
  {
    icon: <Shield size={32} />,
    title: 'Confiança',
    desc: 'Construímos relacionamentos sólidos baseados na transparência e integridade total.'
  },
  {
    icon: <Users size={32} />,
    title: 'Pessoas',
    desc: 'Valorizamos o capital humano como nosso motor de todas as transformações.'
  },
  {
    icon: <Zap size={32} />,
    title: 'Inovação',
    desc: 'Antecipamos o futuro através da tecnologia e novos modelos de gestão disruptivos.'
  }
];

const Values: React.FC = () => {
  return (
    <section className="py-40 bg-white overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-32 gap-10">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              className="h-2 bg-[#E50914] mb-10"
            />
            <h2 className="text-5xl lg:text-7xl font-montserrat font-black text-[#001F3F] leading-none tracking-tighter uppercase">
              O que nos <span className="text-[#E50914]">move</span> diariamente
            </h2>
          </div>
          <p className="text-gray-400 text-lg font-bold uppercase tracking-[0.2em] lg:max-w-xs leading-loose">
            Cultura corporativa baseada em resultados e ética.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {valueItems.map((val, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-12 bg-gray-50 hover:bg-[#001F3F] transition-all duration-700 rounded-3xl overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-10 text-[#E50914] group-hover:scale-110 group-hover:bg-[#E50914] group-hover:text-white transition-all duration-700 shadow-xl">
                  {val.icon}
                </div>
                <h3 className="text-2xl font-black text-[#001F3F] group-hover:text-white mb-6 uppercase tracking-tight transition-colors">
                  {val.title}
                </h3>
                <p className="text-gray-500 group-hover:text-white/60 text-base leading-relaxed transition-colors">
                  {val.desc}
                </p>
              </div>
              
              {/* Decorative Circle */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gray-100 group-hover:bg-white/5 rounded-full transition-colors duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;