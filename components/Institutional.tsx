import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Institutional: React.FC = () => {
  return (
    <section className="relative py-32 lg:py-48 bg-[#001F3F] overflow-hidden">
      {/* Letreiro de Fundo Animado (Marquee) */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden flex items-center whitespace-nowrap opacity-[0.02] z-0">
        <motion.div
          animate={{ x: [0, -2800] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 60,
              ease: "linear",
            },
          }}
          className="flex space-x-32 text-[20vw] font-montserrat font-black text-white"
        >
          <span>A. CÂNDIDO</span>
          <span>A. CÂNDIDO</span>
          <span>A. CÂNDIDO</span>
          <span>A. CÂNDIDO</span>
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-8 lg:px-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-32 items-center">
          
          {/* Lado Esquerdo: Conteúdo Textual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="mb-8">
              <p className="text-[#E50914] font-black text-[10px] uppercase tracking-[0.5em] mb-6">Nossa Essência</p>
              
              {/* Título com escala reduzida conforme solicitado anteriormente */}
              <div className="flex flex-col items-start font-montserrat font-black leading-[0.9] tracking-tighter">
                <span className="text-white text-3xl md:text-5xl lg:text-6xl xl:text-[5.5rem]">
                  GRUPO
                </span>
                <span 
                  className="text-outline text-3xl md:text-5xl lg:text-6xl xl:text-[5.5rem] whitespace-nowrap" 
                  style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.9)' }}
                >
                  A. CÂNDIDO
                </span>
              </div>
            </div>

            <div className="mt-10 space-y-6 max-w-xl">
              <h3 className="text-white font-black text-lg lg:text-xl uppercase tracking-tight">
                A união constrói um GRUPO FORTE!
              </h3>
              
              <div className="space-y-4 text-gray-300 text-base leading-relaxed font-medium opacity-70">
                <p>
                  Desde a nossa fundação, o Grupo A. Cândido tem sido sinônimo de resiliência e inovação no setor de transportes brasileiro. O que começou como um sonho familiar transformou-se em uma das maiores holdings de infraestrutura e mobilidade do país.
                </p>
                <p>
                  Hoje, operamos em múltiplas frentes, desde o transporte urbano metropolitano até logística complexa e comércio de veículos, sempre mantendo o compromisso inegociável com a segurança e o desenvolvimento das comunidades onde atuamos.
                </p>
              </div>

              <div className="pt-10">
                <a 
                  href="#" 
                  className="inline-flex items-center space-x-6 group"
                >
                  <span className="text-white text-[10px] font-black uppercase tracking-[0.4em] group-hover:text-[#E50914] transition-colors">
                    Conheça nossa jornada
                  </span>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-[#E50914] group-hover:border-[#E50914] transition-all duration-500 shadow-lg">
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Lado Direito: Foto do Fundador */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* Container da Imagem com acabamento de luxo */}
            <div className="relative rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden aspect-[4/5] lg:h-[700px] shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/5">
              <img 
                src="https://acandido.com.br/wp-content/uploads/2022/12/argemiro.jpg" 
                alt="Argemiro Cândido - Fundador" 
                className="w-full h-full object-cover transition-transform duration-[8s] hover:scale-110 brightness-110 contrast-110"
              />
              {/* Overlay de gradiente para suavizar a integração com o fundo navy */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#001F3F] via-transparent to-transparent opacity-60" />
            </div>

            {/* Badge Flutuante "65+ Anos" */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 sm:-left-12 sm:translate-x-0 bg-[#E50914] p-10 lg:p-14 rounded-[2.5rem] shadow-[0_30px_60px_rgba(229,9,20,0.6)] z-20 min-w-[220px] lg:min-w-[320px]"
            >
              <div className="text-white font-montserrat font-black text-center sm:text-left">
                <div className="text-6xl lg:text-8xl leading-none tracking-tighter">70+</div>
                <div className="text-[10px] lg:text-[12px] font-bold uppercase tracking-[0.4em] mt-3 opacity-90">Anos de Sucesso</div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Institutional;