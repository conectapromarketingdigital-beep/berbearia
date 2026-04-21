const HeroSection = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=premium%20barbershop%20interior%20dark%20moody%20atmosphere%20black%20leather%20chairs%20vintage%20mirrors%20red%20accent%20lighting%20masculine%20elegant%20urban%20style%20professional%20grooming%20salon%20dramatic%20shadows%20high%20contrast%20photography&width=1920&height=1080&seq=hero001&orientation=landscape"
          alt="Cortes Americanos Barbearia"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />
        <div className="absolute inset-0 bg-[#0B0B0B]/40" />
      </div>

      {/* Red accent line top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#C1121F]" />

      {/* Content */}
      <div className="relative z-10 w-full text-center px-4 md:px-8 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#C1121F]/20 border border-[#C1121F]/40 text-[#C1121F] text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-8">
          <i className="ri-scissors-line text-sm" />
          Barbearia Premium
        </div>

        {/* Headline */}
        <h1
          className="text-white font-bold leading-none mb-6"
          style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(3rem, 10vw, 7rem)', letterSpacing: '0.02em' }}
        >
          Seu estilo começa<br />
          <span className="text-[#C1121F]">no corte certo</span>
        </h1>

        {/* Subtitle */}
        <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
          Na Cortes Americanos, você encontra cortes modernos, acabamento de qualidade e atendimento profissional para sair no padrão.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo('agendamento')}
            className="whitespace-nowrap bg-[#C1121F] hover:bg-[#a00e18] text-white font-semibold text-base px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Agendar Agora
          </button>
          <button
            onClick={() => scrollTo('servicos')}
            className="whitespace-nowrap bg-transparent border-2 border-white/40 hover:border-white text-white font-semibold text-base px-8 py-4 rounded-lg transition-all duration-300 hover:bg-white/10 w-full sm:w-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Ver Serviços
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
          {[
            { value: '5.000+', label: 'Clientes Atendidos' },
            { value: '8 Anos', label: 'de Experiência' },
            { value: '4.9★', label: 'Avaliação Média' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-[#C1121F] font-bold text-2xl md:text-3xl" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}>
                {stat.value}
              </div>
              <div className="text-white/50 text-xs uppercase tracking-widest mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-px h-8 bg-white/30" />
        <i className="ri-arrow-down-line text-white/40 text-lg" />
      </div>
    </section>
  );
};

export default HeroSection;
