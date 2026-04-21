const testimonials = [
  {
    name: 'Lucas Ferreira',
    role: 'Cliente há 3 anos',
    text: 'Melhor barbearia da região. Atendimento top e corte sempre no padrão. Não troco por nada!',
    rating: 5,
    avatar: 'https://readdy.ai/api/search-image?query=young%20brazilian%20man%20portrait%20confident%20smile%20dark%20background%20professional%20photo%20masculine%20urban%20style%20close%20up%20face&width=100&height=100&seq=av001&orientation=squarish',
  },
  {
    name: 'Rafael Souza',
    role: 'Cliente há 1 ano',
    text: 'Ambiente muito bom e profissionais de qualidade. Recomendo demais. Cada visita é uma experiência diferente.',
    rating: 5,
    avatar: 'https://readdy.ai/api/search-image?query=young%20adult%20man%20portrait%20friendly%20smile%20dark%20background%20professional%20photo%20masculine%20casual%20style%20close%20up%20face%20brazilian&width=100&height=100&seq=av002&orientation=squarish',
  },
  {
    name: 'Matheus Costa',
    role: 'Novo cliente',
    text: 'Agendei rápido e o resultado ficou excelente. Virei cliente. O degradê ficou perfeito, superou minhas expectativas.',
    rating: 5,
    avatar: 'https://readdy.ai/api/search-image?query=young%20man%20portrait%20happy%20expression%20dark%20background%20professional%20photo%20masculine%20modern%20style%20close%20up%20face%20latin%20american&width=100&height=100&seq=av003&orientation=squarish',
  },
];

const TestimonialsSection = () => {
  return (
    <section id="depoimentos" className="bg-[#0B0B0B] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#C1121F]" />
            <span className="text-[#C1121F] text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
              Depoimentos
            </span>
            <div className="w-8 h-px bg-[#C1121F]" />
          </div>
          <h2
            className="text-white text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
          >
            O que nossos <span className="text-[#C1121F]">clientes</span> dizem
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-[#1A1A1A] rounded-lg p-7 flex flex-col gap-5 relative overflow-hidden hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Quote icon */}
              <div className="absolute top-4 right-5 text-[#C1121F]/10 text-7xl font-serif leading-none select-none">"</div>

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <i key={i} className="ri-star-fill text-[#C1121F] text-sm" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/70 text-sm leading-relaxed flex-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {t.name}
                  </div>
                  <div className="text-white/40 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
