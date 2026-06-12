import { motion } from 'motion/react';

export default function Map() {
  return (
    <section id="localizacao" className="py-32 px-6 bg-[#040404] border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold tracking-widest text-sm font-semibold uppercase mb-4 block">
            Endereço & Ateliê
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
            Visite nossa <span className="text-brand-gold italic">Fábrica</span>
          </h2>
          <p className="text-gray-400 font-light max-w-2xl mx-auto">
            Venha conhecer pontualmente o nosso maquinário de alta precisão e atestar de perto o rigor e a nobreza 
            dos materiais que comporão cada detalhe do seu projeto.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full h-[500px] glass-panel rounded-3xl overflow-hidden relative"
        >
          {/* Iframe flexível e responsivo conforme as melhores práticas de UI */}
          <iframe 
            src="https://maps.google.com/maps?q=Rua%20Paulo%20J.%20Buso,%20579%20-%20Santa%20Felicidade,%20Curitiba%20-%20PR,%2082410-220&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%" 
            height="100%" 
            style={{ border: 0 }}
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0"
            title="Localização D&S Móveis Planejados"
          />
        </motion.div>
      </div>
    </section>
  );
}
