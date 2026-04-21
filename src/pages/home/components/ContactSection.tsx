const ContactSection = () => {
  return (
    <section id="contato" className="bg-[#0B0B0B] py-20 md:py-28 relative overflow-hidden">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C1121F]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#C1121F]" />
            <span className="text-[#C1121F] text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
              Onde Estamos
            </span>
            <div className="w-8 h-px bg-[#C1121F]" />
          </div>
          <h2
            className="text-white text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
          >
            Venha nos <span className="text-[#C1121F]">visitar</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <div className="rounded-xl overflow-hidden border border-white/10" style={{ height: '400px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197588632468!2d-46.6523!3d-23.5642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzUxLjEiUyA0NsKwMzknMDguMyJX!5e0!3m2!1spt-BR!2sbr!4v1600000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Cortes Americanos"
            />
          </div>

          {/* Info cards */}
          <div className="flex flex-col gap-4">
            {/* Address */}
            <div className="bg-[#1A1A1A] rounded-lg p-6 flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center bg-[#C1121F]/15 rounded-lg flex-shrink-0">
                <i className="ri-map-pin-line text-[#C1121F] text-xl" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Endereço
                </h3>
                <p className="text-white/60 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Rua Exemplo, 123 – Centro<br />
                  São Paulo, SP
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#1A1A1A] rounded-lg p-6 flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center bg-[#C1121F]/15 rounded-lg flex-shrink-0">
                <i className="ri-time-line text-[#C1121F] text-xl" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Horário de Funcionamento
                </h3>
                <p className="text-white/60 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Segunda a Sábado: 9h às 20h<br />
                  <span className="text-[#C1121F]">Domingo: Fechado</span>
                </p>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/5575999999999?text=Olá!%20Gostaria%20de%20agendar%20um%20horário%20na%20Cortes%20Americanos."
              target="_blank"
              rel="nofollow noreferrer"
              className="bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 rounded-lg p-6 flex items-center gap-4 transition-all duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[#25D366]/20 rounded-lg flex-shrink-0 group-hover:bg-[#25D366]/30 transition-colors">
                <i className="ri-whatsapp-line text-[#25D366] text-xl" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold text-base mb-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                  WhatsApp
                </h3>
                <p className="text-[#25D366] text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  (75) 99999-9999
                </p>
              </div>
              <i className="ri-arrow-right-line text-white/30 group-hover:text-[#25D366] transition-colors" />
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/cortesamericanos"
              target="_blank"
              rel="nofollow noreferrer"
              className="bg-gradient-to-r from-[#833AB4]/10 via-[#FD1D1D]/10 to-[#F77737]/10 hover:from-[#833AB4]/20 hover:via-[#FD1D1D]/20 hover:to-[#F77737]/20 border border-white/10 rounded-lg p-6 flex items-center gap-4 transition-all duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-tr from-[#833AB4]/20 via-[#FD1D1D]/20 to-[#F77737]/20 rounded-lg flex-shrink-0">
                <i className="ri-instagram-line text-white text-xl" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold text-base mb-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Instagram
                </h3>
                <p className="text-white/60 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  @cortesamericanos
                </p>
              </div>
              <i className="ri-arrow-right-line text-white/30 group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
