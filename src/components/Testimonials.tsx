import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Helena Ferraz",
    role: "Proprietária, Cobertura Jardins",
    text: "Absolutamente indescritível o nível de detalhes. A equipe entendeu perfeitamente a sobriedade que eu buscava para o meu apartamento. O closet é uma verdadeira vitrine de grife."
  },
  {
    name: "Ricardo & Mariana",
    role: "Empresários",
    text: "A segurança de saber que a fabricação é 100% deles nos deu muita tranquilidade. Entregaram a cozinha e o living 10 dias antes do prazo, com a casa impecavelmente limpa."
  },
  {
    name: "Dr. Arthur Vilela",
    role: "Advogado",
    text: "O escritório corporativo que desenvolveram para nossa banca superou todas as expectativas. Madeira nobre, ferragens invisíveis e um atendimento de primeira linha. Recomendação máxima."
  }
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-32 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h2 className="font-display text-4xl md:text-5xl text-white mb-6">O Peso do Nosso <span className="text-brand-gold italic">Legado</span></h2>
        <p className="text-gray-400 font-light max-w-2xl mx-auto">
          A maior prova da nossa excelência são os ambientes que deixamos e os relacionamentos que construímos.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 + (index * 0.1) }}
            className="glass-panel p-10 rounded-3xl relative"
          >
            <Quote className="w-12 h-12 text-brand-gold/20 absolute top-8 right-8" />
            <p className="text-gray-300 font-light text-lg mb-8 relative z-10">"{testimonial.text}"</p>
            <div>
              <p className="text-white font-medium">{testimonial.name}</p>
              <p className="text-brand-gold text-sm font-light mt-1">{testimonial.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
