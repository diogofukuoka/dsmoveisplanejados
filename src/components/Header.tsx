import { motion } from 'motion/react';
import { Menu } from 'lucide-react';

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto glass-panel rounded-full px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="font-display text-sm md:text-xl font-semibold tracking-widest text-white uppercase mt-1">
          <span className="text-brand-gold">D&S</span> Móveis Planejados.
        </div>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
          <a href="#diferenciais" className="text-gray-300 hover:text-white transition-colors">Essência</a>
          <a href="#sobre" className="text-gray-300 hover:text-white transition-colors">Ateliê</a>
          <a href="#depoimentos" className="text-gray-300 hover:text-white transition-colors">Legado</a>
          <a href="#localizacao" className="text-gray-300 hover:text-white transition-colors">Localização</a>
        </div>

        <button className="hidden md:block bg-brand-gold hover:bg-brand-gold-light text-black px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 transform hover:scale-105">
          Solicitar Orçamento
        </button>

        <button className="md:hidden text-white mobile-menu-btn">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </motion.header>
  );
}
