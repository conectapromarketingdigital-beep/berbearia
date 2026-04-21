const benefits = [
  { icon: 'ri-user-star-line', title: 'Atendimento Profissional', desc: 'Barbeiros treinados e especializados em cada técnica.' },
  { icon: 'ri-scissors-2-line', title: 'Cortes Modernos e Atualizados', desc: 'Sempre antenados nas últimas tendências do mercado.' },
  { icon: 'ri-home-heart-line', title: 'Ambiente Confortável', desc: 'Espaço pensado para o seu conforto e bem-estar.' },
  { icon: 'ri-calendar-check-line', title: 'Agendamento Rápido', desc: 'Marque seu horário em segundos, sem complicação.' },
  { icon: 'ri-award-line', title: 'Acabamento de Qualidade', desc: 'Cada detalhe é tratado com precisão e cuidado.' },
  { icon: 'ri-vip-diamond-line', title: 'Experiência Premium', desc: 'Do atendimento ao resultado, tudo no mais alto nível.' },
];

const BenefitsSection = () => {
  return (
    <section className="bg-[#0B0B0B] py-20 md:py-28 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C1121F]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C1121F]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#C1121F]" />
            <span className="text-[#C1121F] text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
              Por que nos escolher
            </span>
            <div className="w-8 h-px bg-[#C1121F]" />
          </div>
          <h2
            className="text-white text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
          >
            Diferenciais que fazem<br />
            <span className="text-[#C1121F]">a diferença</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className="group bg-[#1A1A1A] rounded-lg p-7 flex flex-col gap-4 hover:bg-[#1f1f1f] transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Number */}
              <div
                className="absolute top-4 right-5 text-6xl font-bold text-white/[0.03] select-none"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>

              <div className="w-12 h-12 flex items-center justify-center bg-[#C1121F]/10 rounded-lg group-hover:bg-[#C1121F]/20 transition-colors duration-300">
                <i className={`${b.icon} text-2xl text-[#C1121F]`} />
              </div>

              <div>
                <h3 className="text-white font-semibold text-base mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {b.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {b.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
