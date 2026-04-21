const services = [
  { icon: 'ri-scissors-line', name: 'Corte Tradicional', desc: 'Corte clássico com acabamento impecável', price: 'R$ 30,00', highlight: false },
  { icon: 'ri-magic-line', name: 'Degradê / Fade', desc: 'Fade moderno com transição perfeita', price: 'R$ 35,00', highlight: true },
  { icon: 'ri-user-line', name: 'Barba', desc: 'Modelagem e acabamento de barba', price: 'R$ 20,00', highlight: false },
  { icon: 'ri-vip-crown-line', name: 'Corte + Barba', desc: 'Combo completo com desconto especial', price: 'R$ 50,00', highlight: true },
  { icon: 'ri-eye-line', name: 'Sobrancelha', desc: 'Design e alinhamento de sobrancelha', price: 'R$ 10,00', highlight: false },
  { icon: 'ri-palette-line', name: 'Pigmentação', desc: 'Pigmentação capilar profissional', price: 'R$ 25,00', highlight: false },
  { icon: 'ri-star-line', name: 'Platinado / Design Especial', desc: 'Tratamentos e designs exclusivos', price: 'A consultar', highlight: false },
];

const ServicesSection = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="servicos" className="bg-[#111111] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#C1121F]" />
            <span className="text-[#C1121F] text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
              Tabela de Preços
            </span>
            <div className="w-8 h-px bg-[#C1121F]" />
          </div>
          <h2
            className="text-white text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
          >
            Nossos <span className="text-[#C1121F]">Serviços</span>
          </h2>
          <p className="text-white/50 text-sm mt-3 max-w-md mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Preços justos, qualidade premium. Escolha o serviço ideal para você.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map((s) => (
            <div
              key={s.name}
              className={`relative rounded-lg p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 cursor-default ${
                s.highlight
                  ? 'bg-[#C1121F] text-white'
                  : 'bg-[#1A1A1A] text-white hover:bg-[#222222]'
              }`}
            >
              {s.highlight && (
                <div className="absolute top-3 right-3 bg-white/20 text-white text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded-full">
                  Popular
                </div>
              )}
              <div className={`w-10 h-10 flex items-center justify-center rounded-lg ${s.highlight ? 'bg-white/20' : 'bg-[#C1121F]/15'}`}>
                <i className={`${s.icon} text-xl ${s.highlight ? 'text-white' : 'text-[#C1121F]'}`} />
              </div>
              <div>
                <h3 className="font-semibold text-base mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {s.name}
                </h3>
                <p className={`text-xs leading-relaxed ${s.highlight ? 'text-white/80' : 'text-white/50'}`} style={{ fontFamily: "'Inter', sans-serif" }}>
                  {s.desc}
                </p>
              </div>
              <div className={`text-2xl font-bold mt-auto ${s.highlight ? 'text-white' : 'text-[#C1121F]'}`} style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}>
                {s.price}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => scrollTo('agendamento')}
            className="whitespace-nowrap bg-[#C1121F] hover:bg-[#a00e18] text-white font-semibold text-base px-10 py-4 rounded-lg transition-all duration-300 hover:scale-105 cursor-pointer"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Agendar Meu Horário
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
