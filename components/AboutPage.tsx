
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { History, Target, Users, Landmark, Quote, Play, X, ArrowRight, Trophy, Truck, Building2, Zap, Globe, Eye, Heart, Sparkles, Film, ChevronLeft, ChevronRight } from 'lucide-react';

// Dados das empresas por categoria
const companiesBySector = {
  concessionarias: [
    { name: 'Nacional VW', logo: 'https://acandido.com.br/wp-content/uploads/2021/12/logo-nacional.png' },
    { name: 'STA Motors', logo: 'https://acandido.com.br/wp-content/uploads/2021/12/logo-sta-motors.png' },
    { name: 'GAC BYD', logo: 'https://acandido.com.br/wp-content/uploads/2021/12/logo-gac.png' },
  ],
  mobilidade: [
    { name: 'Nacional', logo: 'https://acandido.com.br/wp-content/uploads/2021/12/logo-transnacional.png' },
    { name: 'Santa Maria', logo: 'https://acandido.com.br/wp-content/uploads/2021/12/logo-santa-maria.png' },
    { name: 'Unitrans', logo: 'https://acandido.com.br/wp-content/uploads/2021/12/logo-unitrans.png' },
    { name: 'Reunidas', logo: 'https://acandido.com.br/wp-content/uploads/2021/12/logo-reunidas.png' },
  ],
  servicos: [
    { name: 'Transporte Rodoviário Nordestino', logo: 'https://acandido.com.br/wp-content/uploads/2021/12/logo-rodoviario.png' },
    { name: 'Atar Locações', logo: 'https://acandido.com.br/wp-content/uploads/2021/12/logo-atar.png' },
    { name: 'MobInLife', logo: 'https://acandido.com.br/wp-content/uploads/2021/12/logo-mobinlife.png' },
    { name: 'Sigame', logo: 'https://acandido.com.br/wp-content/uploads/2021/12/logo-sigame.png' },
  ]
};

// Componente de carrossel de logos para a vitrine
const LogoShowcaseCarousel: React.FC<{ items: any[] }> = ({ items }) => {
  const [curr, setCurr] = useState(0);
  const next = () => setCurr((prev) => (prev + 1) % items.length);
  const prev = () => setCurr((prev) => (prev - 1 + items.length) % items.length);

  return (
    <div className="flex items-center justify-between w-full max-w-[320px] lg:max-w-[400px]">
      <button 
        onClick={prev} 
        className="p-3 text-[#E50914] hover:scale-125 transition-transform active:scale-95"
      >
        <ChevronLeft size={24} strokeWidth={3} />
      </button>
      
      <div className="relative flex-grow h-32 flex items-center justify-center px-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={curr}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            <img 
              src={items[curr].logo} 
              alt={items[curr].name} 
              className="max-h-20 w-auto object-contain select-none"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <button 
        onClick={next} 
        className="p-3 text-[#E50914] hover:scale-125 transition-transform active:scale-95"
      >
        <ChevronRight size={24} strokeWidth={3} />
      </button>
    </div>
  );
};

// Componente para itens da linha do tempo
const TimelineItem: React.FC<{ item: any, index: number }> = ({ item, index }) => {
  return (
    <motion.div 
      initial="inactive"
      whileInView="active"
      viewport={{ once: false, margin: "-50% 0px -50% 0px" }}
      className={`flex flex-col md:flex-row items-center gap-16 lg:gap-32 relative z-10 ${index % 2 !== 0 ? 'md:flex-row-reverse text-right' : 'text-left'}`}
    >
      <div className="absolute left-8 md:left-1/2 top-0 md:top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <motion.div 
          variants={{
            inactive: { scale: 0.8, borderColor: '#e2e8f0', backgroundColor: '#ffffff' },
            active: { scale: 1.15, borderColor: '#B30710', backgroundColor: '#ffffff', boxShadow: '0 10px 30px rgba(179, 7, 16, 0.25)' }
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="w-14 h-14 rounded-full border-[6px] flex items-center justify-center relative bg-white transition-colors duration-200"
        >
          <motion.div 
            variants={{ inactive: { scale: 0, opacity: 0 }, active: { scale: 1, opacity: 1 } }}
            className="w-5 h-5 rounded-full bg-[#B30710]" 
          />
        </motion.div>
      </div>

      <div className="w-full md:w-1/2 space-y-10 pl-24 md:pl-0">
        <div className={`flex items-center space-x-8 ${index % 2 !== 0 ? 'flex-row-reverse space-x-reverse' : ''}`}>
          <div className="w-28 h-28 rounded-[2.5rem] flex items-center justify-center border border-gray-100 bg-white text-[#B30710] shadow-sm">
            {item.icon}
          </div>
          <div>
            <span className="font-black text-3xl tracking-tighter block text-[#B30710]">
              {item.period}
            </span>
            <h3 className="text-[#001F3F] font-montserrat font-black text-4xl lg:text-5xl uppercase tracking-tighter leading-none mt-3">
              {item.title}
            </h3>
          </div>
        </div>
        
        <p className="text-gray-500 text-xl lg:text-2xl leading-relaxed max-w-xl font-medium opacity-80">
          {item.description}
        </p>
      </div>

      <div className="w-full md:w-1/2 relative group px-4 md:px-0">
        <motion.div 
          variants={{
            inactive: { filter: 'grayscale(100%)', scale: 0.98, opacity: 0.8 },
            active: { filter: 'grayscale(0%)', scale: 1, opacity: 1 }
          }}
          className="relative aspect-[16/10] overflow-hidden rounded-[5rem] border border-gray-100 z-10 shadow-sm"
        >
          <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001F3F]/40 via-transparent to-transparent opacity-50" />
        </motion.div>
      </div>
    </motion.div>
  );
};

const AboutPage: React.FC = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const itemsContainerRef = useRef(null);
  const timelineSectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: itemsContainerRef,
    offset: ["start center", "end center"]
  });

  const scrollLineHeight = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 40,
    restDelta: 0.001
  });

  const timelineData = [
    { period: '1952 - 1962', title: 'A Gênese da Ambição', description: 'Fundação da firma individual Argemiro Cândido do Nascimento no Pernambuco. Início do transporte de pessoas em caminhões Pau-de-Arara para o Sudeste.', image: 'https://acandido.com.br/wp-content/uploads/2022/12/argemiro.jpg', icon: <Users size={24} /> },
    { period: '1962 - 1972', title: 'Expresso Nacional', description: 'Mudança para Campina Grande, PB. A firma Argemiro Cândido transforma-se na firma A.Cândido e Cia. LTDA, estabelecendo as bases do grupo.', image: 'https://acandido.com.br/wp-content/uploads/2023/06/g2.jpg', icon: <History size={24} /> },
    { period: '1972 - 1982', title: 'Diversificação Energética', description: 'Fundação do Rodoviário Nordestino, marcando a entrada no transporte de combustíveis. Criação da Empresa Nacional de Passageiros.', image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800', icon: <Truck size={24} /> },
    { period: '1982 - 1992', title: 'Conquista da Capital', description: 'Expansão da Transnacional para João Pessoa, PB. Fundação da Construtora Transnacional, diversificando os investimentos do grupo.', image: 'https://acandido.com.br/wp-content/uploads/2022/12/banner_quem_somos.jpg', icon: <Building2 size={24} /> },
    { period: '1992 - 2002', title: 'Expansão Interestadual', description: 'Início da Reunidas e expansão para o RN. Inauguração das concessionárias Mercedes-Benz e fundação da Nacional Veículos (VW).', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800', icon: <Landmark size={24} /> },
    { period: '2002 - 2012', title: 'Ecossistema Multisetorial', description: 'Início da Via Costeira e TBS. Fundação da Atar Locações, Construtora Santa Maria e Sigame. Expansão para Sergipe.', image: 'https://images.unsplash.com/photo-1580674271209-40da493b589d?auto=format&fit=crop&q=80&w=800', icon: <Zap size={24} /> },
    { period: '2012 - 2022', title: 'Inovação e 70 Anos', description: 'Inauguração da STA Motors e expansão da Nacional para Fortaleza. Criação da MobInLife. Celebração dos 70 anos de história.', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800', icon: <Trophy size={24} /> }
  ];

  const mvvData = [
    {
      title: 'Missão',
      icon: <Target size={36} />,
      content: 'Contribuir com o crescimento do país e dos negócios através da rentabilidade e do desenvolvimento do ser humano com ética profissional e responsabilidade socioambiental.',
      delay: 0.1,
      bgPos: '0% center'
    },
    {
      title: 'Visão',
      icon: <Eye size={36} />,
      content: 'Continuar sendo referência e se destacando no cenário nacional de mobilidade urbana, através da inovação constante e excelência operacional.',
      delay: 0.2,
      bgPos: '50% center'
    },
    {
      title: 'Valores',
      icon: <Heart size={36} />,
      content: 'União • Relacionamento • Eficiência • Compromisso • Humildade • Dedicação.',
      delay: 0.3,
      bgPos: '100% center'
    }
  ];

  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center overflow-hidden bg-[#001F3F]">
        <div className="absolute inset-0 z-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-60 grayscale brightness-[0.4]">
            <source src="https://onibus.marcopolo.com.br//storage/banners/video-homemp4-2131352022081462f993e7e1527.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F]/90 via-[#001F3F]/40 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-8 lg:px-24">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
            <h1 className="text-6xl md:text-8xl font-montserrat font-black tracking-tighter mb-4 leading-none text-white uppercase">
              Quem Somos
            </h1>
            <div className="mb-8 mt-2">
              <img 
                src="https://acandido.com.br/wp-content/uploads/2021/12/logo-white-1024x219.png" 
                alt="Grupo A. Cândido" 
                className="h-6 md:h-8 lg:h-10 w-auto object-contain"
                style={{ 
                   filter: 'brightness(0) saturate(100%) invert(11%) sepia(98%) saturate(7456%) hue-rotate(358deg) brightness(91%) contrast(114%)'
                }}
              />
            </div>
            <div className="w-12 h-1 bg-white/20 mb-8" />
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-white/70 text-lg md:text-xl font-medium leading-relaxed mb-12 max-w-xl italic"
            >
              "Transformando o transporte brasileiro com determinação e inovação desde a década de 50."
            </motion.p>
            <button 
              onClick={() => document.getElementById('video-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-12 py-5 bg-white text-[#001F3F] font-black text-[11px] uppercase tracking-[0.3em] rounded-full hover:bg-[#B30710] hover:text-white transition-all duration-300 shadow-2xl"
            >
              CONHECER O LEGADO
            </button>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full z-20 pointer-events-none translate-y-[1px]">
          <svg viewBox="0 0 1440 120" className="w-full h-24 lg:h-40" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path fill="white" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
          </svg>
        </div>
      </section>

      {/* SEÇÃO RE-ADICIONADA: Vídeo Institucional ("História em Movimento") */}
      <section id="video-section" className="relative py-32 lg:py-64 bg-white overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.02]">
          <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 select-none whitespace-nowrap">
            <motion.div 
              animate={{ x: [-1000, 0] }} 
              transition={{ repeat: Infinity, duration: 35, ease: "linear" }} 
              className="text-[20vw] font-montserrat font-black text-[#001F3F]"
            >
              LEGADO • MOVIMENTO • HISTÓRIA • LEGADO • MOVIMENTO • HISTÓRIA
            </motion.div>
          </div>
        </div>

        <div className="max-w-screen-2xl mx-auto px-8 lg:px-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-12">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Film className="text-[#B30710]" size={24} />
                  <span className="text-[#B30710] font-black text-[11px] uppercase tracking-[0.6em]">Documentário Institucional</span>
                </div>
                <h2 className="text-[#001F3F] font-montserrat font-black text-5xl lg:text-8xl tracking-tighter uppercase leading-[0.85]">
                  História em <br /> <span className="text-[#B30710]">Movimento</span>
                </h2>
              </div>
              <div className="max-w-xl space-y-8">
                <p className="text-gray-600 text-xl lg:text-2xl font-serif italic leading-relaxed">
                  "Nascemos da estrada e para a estrada, conectando o Brasil através de gerações de compromisso e fé."
                </p>
                <p className="text-gray-400 text-base leading-relaxed font-medium">
                  Assista ao vídeo que narra a evolução do Grupo A. Cândido, desde as primeiras rotas no Nordeste até a consolidação como uma das holdings de transporte mais respeitadas do país.
                </p>
              </div>
              <div className="pt-6">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsVideoOpen(true)}
                  className="px-14 py-6 bg-[#001F3F] text-white font-black text-[11px] uppercase tracking-[0.4em] rounded-full hover:bg-[#B30710] transition-all duration-500 shadow-2xl flex items-center space-x-6 group"
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white transition-colors">
                    <Play size={12} fill="currentColor" className="text-white group-hover:text-[#B30710] ml-0.5" />
                  </div>
                  <span>Iniciar Exibição</span>
                </motion.button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9, x: 50 }} whileInView={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1.2 }} className="relative group">
              <div className="absolute -inset-10 bg-gradient-to-br from-[#B30710]/10 to-transparent blur-[120px] opacity-40 rounded-full" />
              <div className="absolute -inset-6 border border-gray-100 rounded-[4rem] group-hover:-inset-8 transition-all duration-1000 pointer-events-none" />
              <div className="relative aspect-video rounded-[3rem] lg:rounded-[4.5rem] overflow-hidden shadow-3xl bg-white p-3 border border-gray-100 group-hover:shadow-[0_100px_180px_-40px_rgba(179, 7, 16, 0.25)] transition-all duration-1000">
                <div className="relative w-full h-full rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden">
                  <img src="https://acandido.com.br/wp-content/uploads/2023/06/g2.jpg" alt="Video" className="w-full h-full object-cover brightness-75 transition-transform duration-[5s] group-hover:scale-105" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.button whileHover={{ scale: 1.1 }} onClick={() => setIsVideoOpen(true)} className="w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-white/20 backdrop-blur-2xl border border-white/40 flex items-center justify-center text-white">
                      <Play size={40} fill="white" className="ml-2" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BLOCO UNIFICADO: O Ciclo do Legado */}
      <div className="relative bg-gradient-to-b from-[#001F3F] via-[#001326] to-[#010c1c]">
        {/* Nova Geração */}
        <section className="pt-32 pb-32 lg:pb-64 relative overflow-hidden">
          <div className="max-w-screen-2xl mx-auto px-8 lg:px-24 relative z-10">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-12">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Sparkles className="text-[#B30710]" size={24} />
                    <span className="text-[#B30710] font-black text-[11px] uppercase tracking-[0.6em]">Próximos Passos</span>
                  </div>
                  <h2 className="text-white font-montserrat font-black text-5xl lg:text-[6.5rem] tracking-tighter uppercase leading-[0.9]">
                    A Nova <br /> <span className="text-[#B30710]">Geração</span>
                  </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="w-10 h-1 bg-[#B30710]/40" />
                    <p className="text-white/90 text-lg leading-relaxed font-semibold italic">
                      "Mantendo o legado da família, concentrando-se no trabalho árduo e na inovação."
                    </p>
                  </div>
                  <p className="text-white/60 text-base leading-relaxed">
                    Nossos novos líderes estão entusiasmados com as possibilidades e prontos para escrever um capítulo inédito na história de sucesso.
                  </p>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} className="relative group">
                <div className="relative rounded-[3.5rem] overflow-hidden shadow-[0_80px_160px_-40px_rgba(0,0,0,0.8)] z-10 bg-[#001F3F]/40 backdrop-blur-sm p-3">
                  <img src="https://acandido.com.br/wp-content/uploads/2023/07/familia.jpg" alt="Família" className="w-full h-auto rounded-[2.8rem]" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Bloco de Transição: Slogan */}
        <section className="relative py-24 flex flex-col items-center justify-center text-center px-8 border-t border-white/5">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="space-y-12 max-w-5xl">
            <img 
              src="https://acandido.com.br/wp-content/uploads/2021/12/logo-white-1024x219.png" 
              alt="Grupo A. Cândido" 
              className="h-20 lg:h-32 w-auto mx-auto object-contain"
            />
            <h2 className="text-white text-3xl md:text-5xl lg:text-6xl font-serif italic font-medium leading-tight">
              Há mais de 70 anos desbravando caminhos,<br /> mantendo a vida em movimento.
            </h2>
          </motion.div>
        </section>
      </div>

      {/* MVV Section - Versão Premium com Logo de Fundo */}
      <section className="py-32 lg:py-64 bg-white relative overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-24 relative z-10">
          <div className="grid lg:grid-cols-3 gap-8">
            {mvvData.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item.delay, duration: 0.8 }}
                whileHover={{ y: -20, scale: 1.02 }}
                className="group relative p-12 lg:p-16 rounded-[4rem] overflow-hidden bg-white border border-gray-100 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] transition-all duration-500 min-h-[500px] flex flex-col"
              >
                {/* Textura de Fundo do Logo Personalizado conforme solicitado */}
                <div 
                  className="absolute inset-0 opacity-[0.03] grayscale transition-all duration-700 group-hover:opacity-10 group-hover:scale-110 pointer-events-none"
                  style={{ 
                    backgroundImage: 'url(https://acandido.com.br/wp-content/uploads/2021/12/LOGO-ACANDIDO.png)',
                    backgroundSize: '250% auto', 
                    backgroundPosition: item.bgPos,
                    backgroundRepeat: 'no-repeat'
                  }}
                />
                <div className="absolute inset-0 bg-[#001F3F] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center text-[#B30710] group-hover:bg-white group-hover:text-[#001F3F] transition-all duration-500 mb-10 shadow-sm">
                    {item.icon}
                  </div>
                  <h3 className="text-4xl lg:text-5xl font-montserrat font-black text-[#001F3F] group-hover:text-white mb-8 uppercase tracking-tighter transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 group-hover:text-white/80 text-lg leading-relaxed transition-colors flex-grow">
                    {item.content}
                  </p>
                  <div className="mt-8 flex justify-end opacity-0 group-hover:opacity-100 transition-all">
                    <ArrowRight className="text-white" size={32} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section ref={timelineSectionRef} className="py-32 lg:py-64 bg-white relative overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-24 relative z-10">
          <div className="text-center mb-48">
            <h2 className="text-[#001F3F] font-montserrat font-black text-6xl lg:text-[8rem] tracking-tighter uppercase leading-none">
              MARCOS DO <br /> 
              <span className="text-outline" style={{ WebkitTextStroke: '2px rgba(0,31,63,0.1)' }}>GRUPO A.CÂNDIDO</span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[8px] -translate-x-1/2 z-0 hidden md:block">
               <div className="absolute inset-0 bg-slate-50 rounded-full border border-slate-100/50" />
               <motion.div style={{ height: useTransform(scrollLineHeight, [0, 1], ["0%", "100%"]) }} className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#B30710] via-[#001F3F] to-[#B30710] rounded-full shadow-lg" />
            </div>
            <div ref={itemsContainerRef} className="relative space-y-48 lg:space-y-72">
              {timelineData.map((item, i) => (
                <TimelineItem key={item.period} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-80 text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="inline-block p-20 lg:p-32 bg-[#001F3F] text-white rounded-full relative shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#B30710]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <Trophy size={100} className="text-[#B30710] mx-auto mb-12 relative z-10" />
            <h3 className="text-white font-montserrat font-black text-5xl lg:text-[6rem] uppercase tracking-tighter relative z-10">
              70 ANOS DE <br /> <span className="text-[#B30710]">LEGADO</span>
            </h3>
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO: Vitrine de Empresas (Showcase) */}
      <section className="py-32 bg-white relative overflow-hidden border-t border-gray-100">
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-24">
          <div className="text-center mb-24 space-y-6">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-[#001F3F] font-montserrat font-black text-4xl lg:text-6xl tracking-tighter uppercase leading-none">
              Conheça nossas empresas!
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-gray-400 text-lg lg:text-xl font-medium max-w-2xl mx-auto">
              Temos um ecossistema completo de mobilidade urbana e tecnologia esperando por você
            </motion.p>
          </div>
          <div className="grid lg:grid-cols-3 gap-16 lg:gap-12 items-start mb-24">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} className="flex flex-col items-center space-y-12">
              <div className="bg-[#001F3F] text-white px-10 py-3 rounded-md font-black uppercase text-xs tracking-[0.3em] shadow-lg">Concessionárias</div>
              <LogoShowcaseCarousel items={companiesBySector.concessionarias} />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col items-center space-y-12">
              <div className="bg-[#001F3F] text-white px-10 py-3 rounded-md font-black uppercase text-xs tracking-[0.3em] shadow-lg">Mobilidade Urbana</div>
              <LogoShowcaseCarousel items={companiesBySector.mobilidade} />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col items-center space-y-12">
              <div className="bg-[#001F3F] text-white px-10 py-3 rounded-md font-black uppercase text-xs tracking-[0.3em] shadow-lg">Serviços E Comércios</div>
              <LogoShowcaseCarousel items={companiesBySector.servicos} />
            </motion.div>
          </div>
          <div className="flex justify-center">
            <motion.button whileHover={{ scale: 1.05, backgroundColor: "#B30710" }} className="flex items-center space-x-4 bg-[#001F3F] text-white px-12 py-6 rounded-md font-black text-xs uppercase tracking-[0.4em] transition-all shadow-2xl">
              <span>CLIQUE AQUI PARA CONHECER A FUNDO</span>
              <ArrowRight size={20} strokeWidth={3} />
            </motion.button>
          </div>
        </div>
      </section>

      {/* Modal de Vídeo */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-8 backdrop-blur-md">
            <button onClick={() => setIsVideoOpen(false)} className="absolute top-10 right-10 text-white hover:text-[#B30710] transition-colors"><X size={48} /></button>
            <div className="w-full max-w-6xl aspect-video rounded-3xl overflow-hidden shadow-2xl">
              <iframe className="w-full h-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" frameBorder="0" allowFullScreen></iframe>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AboutPage;
