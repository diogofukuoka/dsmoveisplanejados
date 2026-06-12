export default function Footer() {
  return (
    <footer className="border-t border-white/5 pt-20 pb-10 bg-[#020202]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:justify-center items-center mb-12 gap-8 relative">
          <div className="font-display text-xl font-semibold tracking-widest text-white uppercase text-center md:absolute md:left-0">
            <span className="text-brand-gold">D&S</span> Móveis Planejados.
          </div>
          
          <div className="flex gap-8 text-sm font-light text-gray-400">
            <a href="#" className="hover:text-brand-gold transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Pinterest</a>
            <a href="#" className="hover:text-brand-gold transition-colors">WhatsApp</a>
          </div>
        </div>
        
        <div className="text-center font-light text-xs text-gray-600">
          &copy; 2026 D&S Móveis Planejados. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
