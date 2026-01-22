
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#001F3F]">
      {/* Background Layer - Vídeo Institucional */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-50 select-none pointer-events-none"
        >
          <source src="https://onibus.marcopolo.com.br//storage/banners/video-homemp4-2131352022081462f993e7e1527.mp4" type="video/mp4" />
          Seu navegador não suporta vídeos.
        </video>
        {/* Overlays de profundidade e controle de contraste para legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#001F3F]/70 via-transparent to-[#001F3F]/90" />
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_200px_rgba(0,31,63,1)]" />
      </div>

      {/* Conteúdo Central Principal - Fixo e Proporcional */}
      <div className="relative z-10 text-center px-6 max-w-screen-xl w-full flex flex-col items-center justify-center">
        {/* Sub-título Superior - Discreto */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center mb-6 lg:mb-10"
        >
          <div className="w-6 h-[1.5px] bg-[#E50914] mb-4" />
          <p className="text-white text-[8px] lg:text-[10px] tracking-[0.5em] uppercase font-black opacity-50">
            Grupo A. Cândido apresenta
          </p>
        </motion.div>

        {/* Bloco de Título - Escala Elegante */}
        <h1 className="flex flex-col items-center select-none cursor-default">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-white font-montserrat font-black text-4xl md:text-6xl lg:text-[7.5rem] leading-[0.85] tracking-tighter"
          >
            O FUTURO
          </motion.span>
          
          <motion.span 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative font-montserrat font-black text-4xl md:text-6xl lg:text-[7.5rem] leading-[1] tracking-tighter mt-1 lg:mt-3"
          >
            <span 
              className={`transition-all duration-700 ease-out ${isHovered ? 'text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.6)]' : 'text-outline'}`}
              style={{ 
                WebkitTextStroke: isHovered ? '1.5px white' : '1.5px rgba(255,255,255,0.3)',
                color: isHovered ? 'white' : 'transparent'
              }}
            >
              EM MOVIMENTO
            </span>
            
            {/* Brilho volumétrico suave no hover */}
            <motion.div 
              className="absolute inset-0 bg-white blur-[100px] rounded-full opacity-0 pointer-events-none"
              animate={isHovered ? { opacity: [0, 0.1, 0.05, 0.1, 0] } : { opacity: 0 }}
              transition={{ repeat: Infinity, duration: 4 }}
            />
          </motion.span>
        </h1>
      </div>

      {/* Indicador de Scroll Estático */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-14 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
