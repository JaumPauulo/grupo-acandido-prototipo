import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#001F3F] text-white pt-40 pb-16 relative overflow-hidden">
      {/* Brand Background Texture */}
      <div className="absolute top-0 right-0 p-20 opacity-[0.02] select-none pointer-events-none">
         <div className="text-[40rem] font-montserrat font-black leading-none">A.C</div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-20 mb-32">
          <div className="lg:col-span-5">
            <div className="font-montserrat font-black text-4xl lg:text-5xl tracking-tighter mb-10">A. CÂNDIDO</div>
            <p className="text-gray-400 text-lg lg:text-xl leading-relaxed max-w-md mb-12 font-medium">
              A holding que impulsiona a excelência operacional em mobilidade e logística através de inovação constante e compromisso social.
            </p>
            <div className="flex items-center space-x-4">
               <div className="w-12 h-1 bg-[#E50914]" />
               <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/50">Liderança Consolidada</span>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#E50914] mb-12">Ecossistema</h4>
            <ul className="space-y-6">
              {['Unitrans', 'Transnacional', 'Santa Maria', 'Auto-Bravo', 'Cândido Logística'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm font-bold uppercase tracking-widest text-white/60 hover:text-[#E50914] transition-all hover:translate-x-2 inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#E50914] mb-12">Navegação</h4>
            <ul className="space-y-6">
              {['Home', 'O Grupo', 'Inovação', 'Sustentabilidade', 'Compliance'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm font-bold uppercase tracking-widest text-white/60 hover:text-[#E50914] transition-all hover:translate-x-2 inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#E50914] mb-12">Global HQ</h4>
            <div className="space-y-6">
               <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-2">João Pessoa - Brasil</p>
                  <p className="text-sm font-bold leading-relaxed text-white/80">Av. Liberdade, 1000 - Bayeux<br />Paraíba, CEP 58306-000</p>
               </div>
               <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 mb-2">Central de Atendimento</p>
                  <p className="text-xl font-black">+55 (83) 3211-7000</p>
               </div>
            </div>
          </div>
        </div>
        
        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12">
            <p className="text-[10px] text-white/30 font-bold uppercase tracking-[0.3em]">
              © {currentYear} Grupo A. Cândido — Todos os direitos reservados.
            </p>
            <div className="flex items-center space-x-8">
               <a href="#" className="text-[10px] text-white/30 font-bold uppercase tracking-widest hover:text-white transition-colors">Privacidade</a>
               <a href="#" className="text-[10px] text-white/30 font-bold uppercase tracking-widest hover:text-white transition-colors">Termos</a>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 group">
            <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Designed & Built by</span>
            <span className="text-[11px] font-black text-[#E50914] tracking-[0.2em] group-hover:scale-110 transition-transform">JOÃO PAULO</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;