
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Calendar, History, ArrowRight } from 'lucide-react';

const MemoryPage: React.FC = () => {
  return (
    <div className="bg-[#f8f9fa] overflow-hidden">
      {/* Hero Section - Memory */}
      <section className="relative h-screen w-full flex items-center overflow-hidden bg-[#001F3F]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://acandido.com.br/wp-content/uploads/2023/06/g2.jpg" 
            alt="Memória Grupo A. Cândido" 
            className="w-full h-full object-cover opacity-60 grayscale brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F]/80 via-[#001F3F]/40 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-8 lg:px-24">
          <div className="max-w-2xl text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-6xl md:text-8xl font-montserrat font-black tracking-tighter mb-4">
                Memória
              </h1>
              <p className="text-[#E50914] font-black text-xl lg:text-2xl uppercase tracking-[0.2em] mb-10">
                Grupo A. Cândido
              </p>
              
              <p className="text-white/80 text-lg md:text-xl font-medium leading-relaxed mb-12 border-l-2 border-[#E50914] pl-6">
                De 1955 até o presente: conheça a jornada do Grupo A. Cândido por meio de fotografias históricas, depoimentos exclusivos e marcos que moldaram a nossa trajetória de sucesso no Nordeste.
              </p>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-[#001F3F] font-black text-[11px] uppercase tracking-[0.3em] rounded-md shadow-2xl hover:bg-[#E50914] hover:text-white transition-all duration-300"
              >
                Conheça o Grupo A. Cândido
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Recorte de Ondulação (Wave Shape Divider) */}
        <div className="absolute bottom-0 left-0 w-full z-20 pointer-events-none translate-y-[1px]">
          <svg 
            viewBox="0 0 1440 120" 
            className="w-full h-24 lg:h-40" 
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              fill="#f8f9fa" 
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            />
          </svg>
        </div>
      </section>

      {/* Grid de Conteúdo Histórico */}
      <section className="py-24 lg:py-40 px-8 lg:px-24">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            
            {/* Card de Época 1 */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-xl group border border-gray-100"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://acandido.com.br/wp-content/uploads/2022/12/argemiro.jpg" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
                  alt="Raízes"
                />
              </div>
              <div className="p-10">
                <div className="flex items-center space-x-3 text-[#E50914] mb-4">
                  <Calendar size={18} />
                  <span className="font-black text-[10px] uppercase tracking-widest">Anos 50</span>
                </div>
                <h3 className="text-[#001F3F] font-black text-2xl uppercase tracking-tighter mb-4">As Primeiras Rodas</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  A fundação da primeira empresa pelo Sr. Argemiro Cândido em Campina Grande, marcando o início de um império de transporte.
                </p>
                <button className="flex items-center space-x-3 text-[#E50914] font-black text-[10px] uppercase tracking-widest group">
                  <span>Ver galeria</span>
                  <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>

            {/* Card de Época 2 */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-xl group border border-gray-100"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
                  alt="Expansão"
                />
              </div>
              <div className="p-10">
                <div className="flex items-center space-x-3 text-[#E50914] mb-4">
                  <History size={18} />
                  <span className="font-black text-[10px] uppercase tracking-widest">Anos 70/80</span>
                </div>
                <h3 className="text-[#001F3F] font-black text-2xl uppercase tracking-tighter mb-4">Conquistando o Estado</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  A expansão para João Pessoa e a consolidação das marcas Unitrans e Transnacional como líderes do setor.
                </p>
                <button className="flex items-center space-x-3 text-[#E50914] font-black text-[10px] uppercase tracking-widest group">
                  <span>Explorar história</span>
                  <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>

            {/* Card de Época 3 */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-xl group border border-gray-100"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1200" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
                  alt="Futuro"
                />
              </div>
              <div className="p-10">
                <div className="flex items-center space-x-3 text-[#E50914] mb-4">
                  <Camera size={18} />
                  <span className="font-black text-[10px] uppercase tracking-widest">Atualidade</span>
                </div>
                <h3 className="text-[#001F3F] font-black text-2xl uppercase tracking-tighter mb-4">Olhar no Amanhã</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  A transição para frotas elétricas e sustentáveis, honrando o passado com a inovação tecnológica atual.
                </p>
                <button className="flex items-center space-x-3 text-[#E50914] font-black text-[10px] uppercase tracking-widest group">
                  <span>Linha do tempo</span>
                  <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Quote Histórico */}
      <section className="py-24 bg-[#001F3F] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none">
          <History size={400} />
        </div>
        <div className="max-w-4xl mx-auto text-center px-8 relative z-10">
          <h2 className="text-3xl md:text-5xl font-montserrat font-black leading-tight mb-12 italic">
            "Para saber para onde vamos, nunca podemos esquecer de onde viemos."
          </h2>
          <div className="w-16 h-1 bg-[#E50914] mx-auto mb-6" />
          <p className="text-[10px] font-black uppercase tracking-[0.5em] opacity-60">Conselho de Administração • Grupo A. Cândido</p>
        </div>
      </section>
    </div>
  );
};

export default MemoryPage;
