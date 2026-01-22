
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Trophy } from 'lucide-react';

const Anniversary: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  // Efeitos de movimento refinados
  const imageY = useTransform(scrollYProgress, [0.3, 0.7], [0, -80]);
  const contentY = useTransform(scrollYProgress, [0.3, 0.7], [40, -40]);

  return (
    <section className="relative min-h-screen flex items-center bg-[#001F3F] py-24 lg:py-0 overflow-hidden">
      {/* Elemento de Fundo Decorativo - Linhas cinéticas */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white to-transparent" />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-8 lg:px-24">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Lado Esquerdo: Conteúdo Editorial */}
          <motion.div 
            style={{ y: contentY }}
            className="w-full lg:w-1/2 flex flex-col items-start"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4 mb-8"
            >
              <div className="w-12 h-[1px] bg-[#E50914]" />
              <span className="text-[10px] font-black text-[#E50914] uppercase tracking-[0.5em]">Legado Consolidado</span>
            </motion.div>

            <h2 className="font-montserrat font-black text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-[1.1] tracking-tighter text-white mb-8 uppercase">
              SETE DÉCADAS DE <br />
              <span className="text-outline" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.5)' }}>EXCELÊNCIA EM</span> <br />
              MOVIMENTO.
            </h2>

            <div className="w-full max-w-md h-[1px] bg-white/10 mb-10" />

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-sm md:text-base font-medium leading-relaxed mb-12"
            >
              Desde 1955, o Grupo A. Cândido transforma a paisagem do transporte brasileiro. 
              Mais do que quilômetros percorridos, celebramos milhões de histórias conectadas 
              através da determinação, fé e inovação constante.
            </motion.p>

            {/* Grid de mini-destaques */}
            <div className="grid grid-cols-2 gap-8 mb-14 w-full max-w-sm">
              <div className="space-y-2">
                <p className="text-[#E50914] font-black text-xl tracking-tighter">1955</p>
                <p className="text-white/30 text-[9px] uppercase font-bold tracking-widest">Início da Jornada</p>
              </div>
              <div className="space-y-2">
                <p className="text-[#E50914] font-black text-xl tracking-tighter">2025</p>
                <p className="text-white/30 text-[9px] uppercase font-bold tracking-widest">Liderança Nacional</p>
              </div>
            </div>

            <motion.a 
              href="#" 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center space-x-6 text-white"
            >
              <span className="text-[11px] font-black uppercase tracking-[0.4em] group-hover:text-[#E50914] transition-colors">Ver nossa história</span>
              <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#E50914] group-hover:border-[#E50914] transition-all duration-500 shadow-xl">
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>
          </motion.div>

          {/* Lado Direito: Frame de Imagem Conceitual */}
          <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end">
            <motion.div 
              style={{ y: imageY }}
              className="relative w-full max-w-[550px] aspect-[4/5] z-10"
            >
              {/* Moldura de Design */}
              <div className="absolute -inset-4 border border-white/10 rounded-[3rem] pointer-events-none" />
              
              <div className="w-full h-full rounded-[2.5rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.6)] relative group">
                <img 
                  src="https://acandido.com.br/wp-content/uploads/2023/06/g2.jpg" 
                  alt="Comemoração 70 anos" 
                  className="w-full h-full object-cover transition-transform duration-[12s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001F3F]/80 via-transparent to-transparent opacity-60" />
                
                {/* Overlay Informativo na imagem */}
                <div className="absolute bottom-10 left-10 right-10 flex items-end justify-between">
                  <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
                    <Trophy className="text-[#E50914] mb-3" size={24} />
                    <p className="text-white font-black text-lg tracking-tight leading-none">SELAR O FUTURO</p>
                    <p className="text-white/40 text-[9px] uppercase tracking-widest mt-2">Compromisso 2030</p>
                  </div>
                </div>
              </div>

              {/* Ano Flutuante */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 w-40 h-40 bg-[#E50914] rounded-full flex items-center justify-center shadow-2xl z-20"
              >
                <div className="text-center text-white">
                  <p className="text-4xl font-montserrat font-black leading-none">70</p>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] mt-1">Anos</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Elemento de profundidade */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-[#E50914] blur-[180px] opacity-10 rounded-full pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Anniversary;
