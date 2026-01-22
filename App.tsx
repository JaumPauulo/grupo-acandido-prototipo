
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImpactMetrics from './components/ImpactMetrics';
import BusinessUnits from './components/BusinessUnits';
import Institutional from './components/Institutional';
import Anniversary from './components/Anniversary';
import Values from './components/Values';
import PeopleCulture from './components/PeopleCulture';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import MemoryPage from './components/MemoryPage';

type Page = 'home' | 'about' | 'memory';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const navigateTo = (page: Page) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setCurrentPage(page), 100);
  };

  return (
    <div className="relative w-full min-h-screen bg-white">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#E50914] z-[100] origin-left"
        style={{ scaleX }}
      />

      <AnimatePresence>
        {!isLoaded && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-[#001F3F] flex flex-col items-center justify-center overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="text-white text-5xl lg:text-7xl font-montserrat font-black tracking-tighter mb-2">
                A. CÂNDIDO
              </div>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="h-1 bg-[#E50914]"
              />
              <div className="text-[#E50914] text-[10px] font-bold tracking-[0.6em] uppercase mt-4 text-center">
                O Futuro em Movimento
              </div>
            </motion.div>
            
            <div className="absolute bottom-12 text-white/20 text-[10px] uppercase tracking-widest font-medium">
              Enterprise Digital Infrastructure v3.0
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar onNavigate={navigateTo} currentPage={currentPage} />
      
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Hero />
              <ImpactMetrics />
              <BusinessUnits />
              <Institutional />
              <Anniversary />
              <Values />
              <PeopleCulture />
              <Contact />
            </motion.div>
          )}
          {currentPage === 'about' && (
            <motion.div
              key="about-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <AboutPage />
              <Contact />
            </motion.div>
          )}
          {currentPage === 'memory' && (
            <motion.div
              key="memory-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <MemoryPage />
              <Contact />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};

export default App;
