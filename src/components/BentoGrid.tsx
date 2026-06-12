import { motion } from 'motion/react';
import { Shield, Hammer, Crown, HeartHandshake } from 'lucide-react';

export default function BentoGrid() {
  return (
    <section id="diferenciais" className="py-32 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h2 className="font-display text-4xl md:text-5xl text-white mb-6">A Assinatura da <span className="text-brand-gold italic">Excelência</span></h2>
        <p className="text-gray-400 font-light max-w-2xl mx-auto">
          Nosso processo é guiado pelo perfeccionismo. Desde a seleção da matéria-prima até a montagem final, cada detalhe é orquestrado para superar expectativas.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        {/* Card 1: Fabricação Própria (Large) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-2 md:row-span-2 glass-panel rounded-3xl p-10 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative z-10 h-full flex flex-col justify-end">
            <div className="w-16 h-16 bg-brand-gold/10 rounded-2xl flex items-center justify-center mb-8 border border-brand-gold/20">
              <Hammer className="w-8 h-8 text-brand-gold" />
            </div>
            <h3 className="text-3xl font-display text-white mb-4">Fabricação Própria</h3>
            <p className="text-gray-400 font-light text-lg">
              Nosso parque fabril próprio nos garante controle absoluto sobre cada milímetro do seu projeto. 
              Sem intermediários, garantimos o mais alto padrão de acabamento e pontualidade na entrega.
            </p>
          </div>
          {/* Decorative background image */}
          <img 
            src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&q=80" 
            alt="Marcenaria background" 
            className="absolute right-0 top-0 w-2/3 h-full object-cover opacity-50 mask-image-gradient"
            style={{ maskImage: 'linear-gradient(to right, transparent, black)' }}
          />
        </motion.div>

        {/* Card 2: 10 Anos */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-panel rounded-3xl p-8 flex flex-col justify-between group hover:-translate-y-2 transition-transform duration-500"
        >
          <Crown className="w-10 h-10 text-brand-gold" />
          <div>
            <h3 className="text-xl font-display text-white mb-3">10 Anos de Legado</h3>
            <p className="text-sm font-light text-gray-400">
              Mais de uma década materializando a alta decoração para os clientes mais exigentes do mercado.
            </p>
          </div>
        </motion.div>

        {/* Card 3: Garantia */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-panel rounded-3xl p-8 flex flex-col justify-between group hover:-translate-y-2 transition-transform duration-500"
        >
          <Shield className="w-10 h-10 text-brand-gold" />
          <div>
            <h3 className="text-xl font-display text-white mb-3">Confiança Inabalável</h3>
            <p className="text-sm font-light text-gray-400">
              Sustentabilidade e materiais nobres que garantem durabilidade vitalícia para o seu investimento.
            </p>
          </div>
        </motion.div>

        {/* Card 4: Atendimento */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="md:col-span-3 glass-panel rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between group overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30 group-hover:scale-105 transition-transform duration-1000" />
          <div className="absolute inset-0 bg-black/50" /> {/* Overlay for text readability */}
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="w-20 h-20 bg-brand-gold/10 rounded-full flex items-center justify-center border border-brand-gold/20 shrink-0">
              <HeartHandshake className="w-10 h-10 text-brand-gold" />
            </div>
            <div>
              <h3 className="text-2xl font-display text-white mb-2">Atendimento de Elite</h3>
              <p className="text-gray-400 font-light max-w-3xl">
                Um arquiteto dedicado para acompanhar cada etapa do seu sonho. Do primeiro esboço em 3D à última flanela no dia da montagem, você no centro de tudo.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
