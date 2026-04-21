const AboutSection = () => {
  return (
    <section id="sobre" className="bg-[#0B0B0B] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden" style={{ height: '480px' }}>
              <img
                src="https://readdy.ai/api/search-image?query=professional%20barber%20working%20on%20client%20haircut%20dark%20barbershop%20interior%20black%20and%20red%20color%20scheme%20masculine%20premium%20grooming%20close%20up%20skilled%20craftsman%20scissors%20comb%20dramatic%20lighting%20high%20end%20salon&width=700&height=900&seq=about001&orientation=portrait"
                alt="Barbeiro profissional Cortes Americanos"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 md:right-8 bg-[#C1121F] text-white rounded-lg px-6 py-4 shadow-xl">
              <div className="text-3xl font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>8+</div>
              <div className="text-xs font-medium tracking-wide uppercase opacity-90" style={{ fontFamily: "'Inter', sans-serif" }}>Anos de Experiência</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#C1121F]" />
              <span className="text-[#C1121F] text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
                Nossa História
              </span>
            </div>

            <h2
              className="text-white text-4xl md:text-5xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
            >
              Sobre a<br />
              <span className="text-[#C1121F]">Cortes Americanos</span>
            </h2>

            <p className="text-white/60 text-base leading-relaxed mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
              A Cortes Americanos é especializada em cortes modernos, degradê, barba e acabamento premium. Nosso foco é entregar estilo, confiança e uma experiência de alto nível em cada atendimento.
            </p>

            <p className="text-white/60 text-base leading-relaxed mb-10" style={{ fontFamily: "'Inter', sans-serif" }}>
              Com uma equipe de barbeiros altamente qualificados e um ambiente pensado para o homem moderno, cada visita é uma experiência única — do atendimento ao resultado final.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: 'ri-scissors-2-line', label: 'Cortes Modernos' },
                { icon: 'ri-user-star-line', label: 'Equipe Especializada' },
                { icon: 'ri-map-pin-line', label: 'Ambiente Premium' },
                { icon: 'ri-award-line', label: 'Qualidade Garantida' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 bg-[#1A1A1A] rounded-lg px-4 py-3">
                  <div className="w-8 h-8 flex items-center justify-center text-[#C1121F]">
                    <i className={`${item.icon} text-lg`} />
                  </div>
                  <span className="text-white/80 text-sm font-medium" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
