export default function Marquee() {
  const words = [
    "Mais de 10 Anos de Tradição",
    "•",
    "Fabricação Própria",
    "•",
    "Garantia de Qualidade",
    "•",
    "Design Sob Medida",
    "•",
    "Acabamento Premium",
    "•",
    "Atendimento Exclusivo",
    "•"
  ];

  return (
    <div className="w-full bg-brand-gold py-4 overflow-hidden -rotate-1 origin-left border-y border-brand-gold-light mt-12 z-20 relative">
      <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite]">
        {/* Double the array for seamless looping */}
        {[...words, ...words, ...words, ...words].map((word, index) => (
          <span 
            key={index} 
            className={`mx-6 text-sm font-semibold tracking-widest uppercase text-black ${word === '•' ? 'text-black/40' : ''}`}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}
