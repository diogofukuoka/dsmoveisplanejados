import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Gradient Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-[#070707]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="mb-6 flex justify-center"
        >
          <span className="px-4 py-1.5 rounded-full border border-brand-gold/30 text-brand-gold text-xs font-semibold tracking-widest uppercase bg-black/40 backdrop-blur-sm">
            Fabricação Própria de Alto Padrão
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-medium text-white leading-tight mb-8"
        >
          A Arte de Viver <br className="hidden md:block" />
          <span className="text-brand-gold italic">Sob Medida</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light mb-12"
        >
          Há mais de 10 anos transformando ambientes com a exclusividade e a segurança que apenas uma marcenaria com produção 100% própria pode oferecer.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
        >
          <button className="group relative inline-flex items-center justify-center px-8 py-4 bg-brand-gold text-black rounded-full text-sm font-semibold tracking-wide overflow-hidden transition-all hover:scale-105 shadow-[0_0_40px_rgba(200,169,126,0.3)] hover:shadow-[0_0_60px_rgba(200,169,126,0.5)]">
            <span className="relative z-10 flex items-center gap-2">
              Solicitar Orçamento Exclusivo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 h-full w-full bg-brand-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-gray-500">Descubra</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
