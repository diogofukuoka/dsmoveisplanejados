import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="sobre" className="py-32 px-6 bg-[#040404]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2"
        >
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80" 
              alt="Detalhe de marcenaria" 
              className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 flex flex-col"
        >
          <span className="text-brand-gold tracking-widest text-sm font-semibold uppercase mb-4">A Nossa Essência</span>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-8 leading-tight">
            Não Fabricamos Móveis. <br />
            <span className="text-gray-500 italic">Transformamos Sonhos.</span>
          </h2>
          <div className="space-y-6 font-light text-gray-400 text-lg">
            <p>
              Entendemos que a sua casa é o seu santuário. Uma extensão da sua personalidade e o palco das suas melhores memórias. Por isso, enxergamos a marcenaria não como uma indústria, mas como uma arte meticulosa.
            </p>
            <p>
              Temos um compromisso inegociável com a majestade e a exclusividade. Quando você escolhe a nossa assinatura, está escolhendo ambientes desenhados com alma, esculpidos em materiais de última geração e entregues com uma precisão cirúrgica.
            </p>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-4xl font-display text-brand-gold">10+</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 mt-2">Anos de História</span>
            </div>
            <div className="w-[1px] h-12 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-4xl font-display text-brand-gold">1.2k+</span>
              <span className="text-xs uppercase tracking-widest text-gray-500 mt-2">Projetos Executados</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
