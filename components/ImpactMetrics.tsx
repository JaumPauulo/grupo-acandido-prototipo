
import React, { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface CounterProps {
  value: number;
  label: string;
  description: string;
  suffix?: string;
  decimals?: number;
  delay?: number;
}

const Counter: React.FC<CounterProps> = ({ value, label, description, suffix = "", decimals = 0, delay = 0 }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => 
    latest.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  );

  useEffect(() => {
    if (inView) {
      const animation = animate(count, value, { 
        duration: 2.5, 
        ease: [0.16, 1, 0.3, 1],
        delay: delay 
      });
      return animation.stop;
    }
  }, [inView, value, count, delay]);

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      className="relative p-12 lg:p-16 border-r border-b border-gray-100 last:border-r-0 last:border-b-0 md:even:border-r-0 lg:even:border-r lg:nth-3:border-r-0 flex flex-col justify-start group overflow-hidden transition-all duration-700"
    >
      {/* Efeito de brilho no hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E50914]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <div className="relative z-10">
        {/* Valor Numérico e Sufixo com Glow no Hover */}
        <div className="flex items-baseline mb-4 group-hover:translate-x-2 transition-transform duration-500">
          <motion.span 
            className="text-6xl lg:text-8xl font-montserrat font-black text-[#001F3F] tracking-tighter group-hover:text-[#E50914] transition-colors duration-500"
          >
            {rounded}
          </motion.span>
          <span className="text-3xl lg:text-4xl font-black text-[#E50914] ml-1 opacity-80">{suffix}</span>
        </div>
        
        {/* Linha Vermelha Dinâmica */}
        <div className="relative h-[3px] w-8 bg-[#E50914] mb-8 overflow-hidden">
          <motion.div 
            initial={{ x: '-100%' }}
            animate={inView ? { x: '100%' } : {}}
            transition={{ duration: 1.5, delay: delay + 0.5, repeat: Infinity, repeatDelay: 3 }}
            className="absolute inset-0 bg-white/50"
          />
          <motion.div 
            className="absolute inset-0 bg-[#E50914] group-hover:w-full transition-all duration-700"
            initial={{ width: 32 }}
          />
        </div>
        
        {/* Labels e Descrição */}
        <div className="space-y-3">
          <p className="text-[12px] lg:text-[14px] font-black uppercase tracking-[0.25em] text-[#001F3F] group-hover:tracking-[0.35em] transition-all duration-500">
            {label}
          </p>
          <p className="text-[10px] lg:text-[11px] font-semibold text-gray-400 uppercase tracking-widest leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">
            {description}
          </p>
        </div>
      </div>
      
      {/* Indicador visual de canto */}
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-[#E50914]/30 transition-all duration-500" />
    </motion.div>
  );
};

const ImpactMetrics: React.FC = () => {
  return (
    <section className="relative bg-white py-32 lg:py-48 overflow-hidden">
      {/* Texto de fundo decorativo com animação horizontal (Marquee) */}
      <div className="absolute top-10 inset-x-0 pointer-events-none select-none opacity-[0.03] z-0 overflow-hidden whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
          className="flex space-x-20"
        >
          <h2 className="text-[12vw] font-montserrat font-black text-[#001F3F] leading-none uppercase tracking-tighter">
            Nossos Números
          </h2>
          <h2 className="text-[12vw] font-montserrat font-black text-[#001F3F] leading-none uppercase tracking-tighter">
            Nossos Números
          </h2>
          <h2 className="text-[12vw] font-montserrat font-black text-[#001F3F] leading-none uppercase tracking-tighter">
            Nossos Números
          </h2>
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-8 lg:px-24 relative z-10">
        <div className="flex flex-col mb-20">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            className="h-1.5 bg-[#E50914] mb-8"
          />
          <h3 className="text-[#001F3F] font-montserrat font-black text-4xl lg:text-6xl tracking-tighter uppercase leading-none">
            Impacto Real <br /> <span className="text-[#E50914]">em Escala</span>
          </h3>
        </div>

        {/* Grid de métricas aprimorado */}
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-[0_60px_120px_-20px_rgba(0,31,63,0.08)] border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <Counter 
              value={65} 
              label="Anos de Excelência" 
              description="Tradição e solidez no mercado brasileiro." 
              suffix="+" 
              delay={0.1}
            />
            <Counter 
              value={12000} 
              label="Colaboradores Diretos" 
              description="Nossa força de trabalho em constante evolução." 
              suffix="+" 
              delay={0.2}
            />
            <Counter 
              value={4500} 
              label="Frota Operacional" 
              description="Veículos de última geração em operação." 
              delay={0.3}
            />
            <Counter 
              value={2.5} 
              label="Viagens por Dia" 
              description="Logística inteligente e alta frequência." 
              suffix="K" 
              decimals={1} 
              delay={0.4}
            />
            <Counter 
              value={1} 
              label="Passageiros / Ano" 
              description="Conectando milhões de destinos anualmente." 
              suffix="B" 
              delay={0.5}
            />
            <Counter 
              value={500} 
              label="KM Rodados Mensais" 
              description="Presença estratégica em todo o território." 
              suffix="K" 
              delay={0.6}
            />
          </div>
        </div>

        {/* Disclaimer/Rodapé da sessão */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-16 flex justify-center"
        >
          <div className="flex items-center space-x-4 px-8 py-4 bg-gray-50 rounded-full border border-gray-100">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-[#001F3F]/40 uppercase tracking-[0.3em]">Dados atualizados em tempo real • Auditoria 2024</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
