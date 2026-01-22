
import React from 'react';
import { motion } from 'framer-motion';

const cultureImages = [
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800"
];

const PeopleCulture: React.FC = () => {
  // Duplicamos as imagens para criar o efeito de loop infinito suave
  const infiniteImages = [...cultureImages, ...cultureImages];

  return (
    <section className="py-32 lg:py-48 bg-[#020810] overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-6 flex flex-col items-center">
        
        {/* Cabeçalho */}
        <div className="text-center mb-20 max-w-4xl">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#E50914] font-black text-[11px] uppercase tracking-[0.5em] mb-6"
          >
            NOSSA CULTURA
          </motion.p>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-[10rem] font-montserrat font-black text-white leading-none tracking-tighter mb-10"
          >
            SOMOS FAMÍLIA
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto opacity-80"
          >
            No Grupo A. Cândido, nosso sucesso é escrito por milhares de mãos. Promovemos um ambiente colaborativo onde cada talento tem espaço para crescer e prosperar.
          </motion.p>
        </div>

        {/* Galeria de Imagens com Carrossel Automático Infinito */}
        <div className="w-full relative mb-24 cursor-grab active:cursor-grabbing">
          <div className="flex overflow-hidden">
            <motion.div 
              className="flex gap-6 pr-6"
              animate={{ x: [0, -2000] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear",
                },
              }}
            >
              {infiniteImages.map((img, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-[350px] md:w-[450px] lg:w-[550px] aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700"
                >
                  <img 
                    src={img} 
                    alt={`Cultura ${i + 1}`} 
                    className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 hover:scale-110 transition-all duration-700" 
                  />
                </div>
              ))}
            </motion.div>
          </div>
          
          {/* Sombras laterais para fade effect */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#020810] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#020810] to-transparent z-10 pointer-events-none" />
        </div>

        {/* Botão de Chamada para Ação */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <button className="px-16 py-6 bg-[#E50914] text-white text-[12px] font-black uppercase tracking-[0.3em] rounded-full hover:bg-white hover:text-[#E50914] transition-all duration-500 shadow-[0_20px_40px_rgba(229,9,20,0.4)] hover:scale-105 active:scale-95">
            Quero fazer parte desta história
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default PeopleCulture;
