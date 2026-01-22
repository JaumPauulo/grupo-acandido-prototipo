
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, X, Menu } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: 'home' | 'about' | 'memory') => void;
  currentPage: 'home' | 'about' | 'memory';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLightMode = isHovered || isScrolled || currentPage !== 'home';
  const navBackground = isLightMode ? 'bg-white shadow-[0_4px_30px_rgba(0,0,0,0.05)]' : 'bg-[#001F3F]';
  const textColor = isLightMode ? 'text-[#001F3F]' : 'text-white';
  const borderColor = isLightMode ? 'border-gray-100' : 'border-white/10';

  const navItems = [
    { 
      label: 'Quem Somos', 
      href: '#', 
      dropdown: [
        { label: 'O Grupo', action: () => onNavigate('about') },
        { label: 'Nossa História', action: () => onNavigate('about') },
        { label: 'Áreas de Atuação', action: () => onNavigate('home') }
      ] 
    },
    { label: 'Empresas', action: () => onNavigate('home') },
    { label: 'Memória', action: () => onNavigate('memory') }
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] px-8 lg:px-16 py-6 border-b ${navBackground} ${borderColor}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setActiveDropdown(null);
      }}
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between h-12">
        {/* Navegação Principal */}
        <div className="hidden lg:flex items-center space-x-12">
          {navItems.map((item) => (
            <div 
              key={item.label}
              className="relative group py-4"
              onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
            >
              <button 
                onClick={() => item.action && item.action()}
                className={`flex items-center space-x-2 font-bold text-[11px] tracking-[0.25em] uppercase transition-all duration-300 ${textColor} hover:text-[#E50914]`}
              >
                <span>{item.label}</span>
                {item.dropdown && <ChevronDown size={12} className={`transition-transform duration-300 ${activeDropdown === item.label ? 'rotate-180' : ''}`} />}
              </button>

              <AnimatePresence>
                {activeDropdown === item.label && item.dropdown && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute top-full left-0 mt-2 w-72 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-xl p-8 flex flex-col space-y-5 border border-gray-100 overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-full h-1 bg-[#E50914]" />
                    {item.dropdown.map((subItem) => (
                      <button 
                        key={subItem.label} 
                        onClick={() => {
                          subItem.action();
                          setActiveDropdown(null);
                        }}
                        className="text-[#001F3F] text-left text-[11px] font-bold uppercase tracking-widest hover:text-[#E50914] hover:translate-x-2 transition-all duration-300 flex items-center"
                      >
                        <span className="w-0 h-[1px] bg-[#E50914] transition-all duration-300 mr-0 group-hover:w-4 group-hover:mr-2"></span>
                        {subItem.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Logo Centralizada */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
          <button 
            onClick={() => onNavigate('home')}
            className="block h-10 lg:h-12 hover:scale-105 transition-transform duration-400"
          >
            <AnimatePresence mode="wait">
              {isLightMode ? (
                <motion.img 
                  key="logo-dark"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src="https://acandido.com.br/wp-content/uploads/2021/12/LOGO-ACANDIDO.png" 
                  alt="Grupo A. Cândido" 
                  className="h-full w-auto object-contain"
                />
              ) : (
                <motion.img 
                  key="logo-light"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src="https://acandido.com.br/wp-content/uploads/2021/12/logo-white-1024x219.png" 
                  alt="Grupo A. Cândido" 
                  className="h-full w-auto object-contain"
                />
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Direita: Contato e Busca */}
        <div className="flex items-center space-x-10">
          <a 
            href="#contact" 
            className={`hidden lg:block font-bold text-[11px] tracking-[0.25em] uppercase transition-all duration-300 ${textColor} hover:text-[#E50914]`}
          >
            Contato
          </a>
          
          <div className="flex items-center">
            <AnimatePresence>
              {isSearchOpen && (
                <motion.div 
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 280, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden mr-4"
                >
                  <div className="relative border-b-2 border-current">
                    <input 
                      type="text"
                      placeholder="PESQUISAR NO GRUPO..."
                      className={`w-full bg-transparent py-2 text-[11px] font-bold tracking-widest focus:outline-none placeholder:text-current placeholder:opacity-40 uppercase ${textColor}`}
                      autoFocus
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`p-2 rounded-full transition-all duration-300 ${isLightMode ? 'hover:bg-gray-100' : 'hover:bg-white/10'} ${textColor}`}
              aria-label="Buscar"
            >
              {isSearchOpen ? <X size={20} /> : <Search size={20} />}
            </button>
            
            <button className="lg:hidden ml-4 p-2 rounded-full transition-all duration-300 text-white">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
