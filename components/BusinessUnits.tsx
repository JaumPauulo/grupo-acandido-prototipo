
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

interface BusinessUnit {
  id: string;
  name: string;
  category: string;
  bgText: string;
  description: string;
  image: string;
  themeColor: string;
  isLight?: boolean;
}

const units: BusinessUnit[] = [
  {
    id: 'unitrans',
    name: 'Unitrans',
    category: 'MOBILIDADE URBANA',
    bgText: 'UNI',
    description: 'Pioneirismo em sistemas BRT e gestão de frotas urbanas com foco em tecnologia e sustentabilidade.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200',
    themeColor: '#FFFFFF',
    isLight: true
  },
  {
    id: 'transnacional',
    name: 'Transnacional',
    category: 'MOBILIDADE URBANA',
    bgText: 'TRANS',
    description: 'Referência em transporte metropolitano, conectando pessoas com segurança e eficiência operacional.',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=1200',
    themeColor: '#FFD100',
    isLight: true
  },
  {
    id: 'santa-maria',
    name: 'Santa\nMaria',
    category: 'MOBILIDADE URBANA',
    bgText: 'SANTA',
    description: 'Qualidade superior no atendimento ao passageiro e manutenção rigorosa de frota na capital paraibana.',
    image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&q=80&w=1200',
    themeColor: '#003876',
  },
  {
    id: 'transnacional-fret',
    name: 'Transnacional\nFretamento',
    category: 'TRANSPORTE RODOVIÁRIO',
    bgText: 'FRET',
    description: 'Serviços de fretamento empresarial e turismo rodoviário com veículos de alto padrão e conforto.',
    image: 'https://images.unsplash.com/photo-1621293954908-d3146c6be6d3?auto=format&fit=crop&q=80&w=1200',
    themeColor: '#004A99',
  },
  {
    id: 'unimobin',
    name: 'Unimobin',
    category: 'TECNOLOGIA & INOVAÇÃO',
    bgText: 'MOBIN',
    description: 'A inteligência tecnológica do grupo, desenvolvendo soluções de gestão e dados para o transporte moderno.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200',
    themeColor: '#28A745',
  },
  {
    id: 'sta-caminhoes',
    name: 'STA\nCaminhões',
    category: 'CONCESSIONÁRIA & MICHELIN',
    bgText: 'STA',
    description: 'Líder em vendas de pesados e revenda exclusiva Michelin com serviços de recapagem de alta precisão.',
    image: 'https://images.unsplash.com/photo-1586191582151-f746123f0430?auto=format&fit=crop&q=80&w=1200',
    themeColor: '#1A1A1A',
  },
  {
    id: 'gac',
    name: 'GAC',
    category: 'CONCESSIONÁRIA ELÉTRICOS',
    bgText: 'GAC',
    description: 'Vanguarda em mobilidade elétrica, oferecendo o que há de mais moderno em veículos sustentáveis.',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1200',
    themeColor: '#E50914',
  },
  {
    id: 'sta-motors',
    name: 'STA\nMotors',
    category: 'MERCEDES-BENZ NATAL',
    bgText: 'MOTORS',
    description: 'Concessionária autorizada Mercedes-Benz com serviços especializados e showroom de luxo em Natal.',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1200',
    themeColor: '#000000',
  },
  {
    id: 'nacional-vw',
    name: 'Nacional\nVW',
    category: 'VOLKSWAGEN',
    bgText: 'NAC',
    description: 'Tradição e confiança Volkswagen com atendimento premium e pós-venda especializado do Grupo A. Cândido.',
    image: 'https://images.unsplash.com/photo-1621111832014-61c0f06ec82d?auto=format&fit=crop&q=80&w=1200',
    themeColor: '#6C757D',
  }
];

const BusinessUnits: React.FC = () => {
  const [index, setIndex] = useState(0);
  const currentUnit = units[index];

  const next = () => setIndex((prev) => (prev + 1) % units.length);
  const prev = () => setIndex((prev) => (prev - 1 + units.length) % units.length);

  const isLight = currentUnit.isLight;
  const textColor = isLight ? 'text-[#001F3F]' : 'text-white';
  const borderColor = isLight ? 'border-[#001F3F]/10' : 'border-white/10';

  return (
    <section 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden transition-colors duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] py-20 lg:py-0" 
      style={{ backgroundColor: currentUnit.themeColor }}
    >
      {/* Background Decorativo - Texto Gigante Animado */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={`bgtext-${currentUnit.id}`}
            initial={{ opacity: 0, scale: 0.9, x: -100 }}
            animate={{ 
              opacity: 0.03, 
              scale: 1, 
              x: 0,
              transition: { duration: 1.2, ease: "easeOut" }
            }}
            exit={{ opacity: 0, scale: 1.1, x: 100, transition: { duration: 0.8 } }}
            className={`font-montserrat font-black text-[25vw] leading-none whitespace-nowrap ${textColor}`}
          >
            <motion.span
              animate={{ 
                x: [-20, 20],
                y: [-10, 10],
                rotate: [-1, 1]
              }}
              transition={{ repeat: Infinity, repeatType: "mirror", duration: 10, ease: "easeInOut" }}
              className="inline-block"
            >
              {currentUnit.bgText}
            </motion.span>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-8 lg:px-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Lado Esquerdo: Conteúdo Textual */}
          <div className="w-full lg:w-[45%] flex flex-col items-start z-10 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${currentUnit.id}`}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.6 }}
                className="w-full"
              >
                {/* Categoria */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-8 h-0.5 bg-[#E50914]" />
                  <span className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.4em] text-[#E50914]">
                    {currentUnit.category}
                  </span>
                </div>

                {/* Nome da Empresa - Reduzido significativamente para evitar sobreposição */}
                <h3 className={`text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-[4.5rem] font-montserrat font-black leading-[0.9] tracking-tighter mb-10 uppercase ${textColor} whitespace-pre-line break-keep max-w-full overflow-visible`}>
                  {currentUnit.name}
                </h3>

                {/* Descrição */}
                <p className={`text-sm lg:text-base font-medium leading-relaxed max-w-sm mb-12 opacity-80 ${textColor}`}>
                  {currentUnit.description}
                </p>

                {/* Controles e CTA */}
                <div className="flex flex-wrap items-center gap-6 lg:gap-10">
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={prev}
                      className={`w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center rounded-full border transition-all ${borderColor} ${textColor} hover:bg-black/5 active:scale-90`}
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button 
                      onClick={next}
                      className={`w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center rounded-full border transition-all ${borderColor} ${textColor} hover:bg-black/5 active:scale-90`}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>

                  <a 
                    href="#" 
                    className={`flex items-center space-x-3 text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] group ${textColor}`}
                  >
                    <span className="border-b border-transparent group-hover:border-current transition-all">ACESSAR WEBSITE</span>
                    <div className={`w-8 h-8 lg:w-9 lg:h-9 rounded-full border flex items-center justify-center transition-all ${borderColor} group-hover:bg-[#E50914] group-hover:border-[#E50914] group-hover:text-white`}>
                      <ArrowUpRight size={14} />
                    </div>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Lado Direito: Card de Imagem */}
          <div className="w-full lg:w-[55%] flex justify-center lg:justify-end relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={`card-${currentUnit.id}`}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.05, y: -30 }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                className="relative w-full max-w-[650px] aspect-square rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-[0_60px_100px_-20px_rgba(0,0,0,0.4)] bg-gray-100/10"
              >
                <img 
                  src={currentUnit.image} 
                  alt={currentUnit.name.replace('\n', ' ')}
                  className="w-full h-full object-cover transition-transform duration-[10s] hover:scale-110"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                {/* Badge de Número Digital */}
                <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-10 bg-white p-6 lg:p-10 rounded-[1.5rem] lg:rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center min-w-[100px] lg:min-w-[140px] z-20">
                  <span className="text-[#001F3F] font-montserrat font-black text-4xl lg:text-6xl tracking-tighter leading-none">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <div className="w-6 lg:w-8 h-1 bg-[#E50914] mt-3 lg:mt-4 rounded-full" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Navegação de Paginação Inferior */}
      <div className="absolute bottom-0 left-0 w-full h-1 lg:h-1.5 flex gap-1 px-8 lg:px-24">
        {units.map((u, i) => (
          <div 
            key={u.id}
            onClick={() => setIndex(i)}
            className="h-full flex-grow cursor-pointer group relative overflow-hidden"
          >
            <div className={`absolute inset-0 transition-opacity duration-300 ${index === i ? 'opacity-100' : 'opacity-20'} ${isLight ? 'bg-[#001F3F]' : 'bg-white'}`} />
            {index === i && (
              <motion.div 
                layoutId="activeBar"
                className="absolute inset-0 bg-[#E50914]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </div>
        ))}
      </div>

    </section>
  );
};

export default BusinessUnits;
