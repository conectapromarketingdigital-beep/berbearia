const FooterSection = () => {
  return (
    <footer className="bg-[#0B0B0B] border-t border-white/10">
      {/* Red accent line */}
      <div className="h-1 bg-[#C1121F]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div
            className="text-white font-bold text-xl tracking-widest uppercase"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em' }}
          >
            Cortes <span className="text-[#C1121F]">Americanos</span>
          </div>

          {/* Copyright */}
          <p className="text-white/40 text-sm text-center" style={{ fontFamily: "'Inter', sans-serif" }}>
            © 2026 Cortes Americanos — Todos os direitos reservados.
          </p>

          {/* Social icons */}
          <div className="flex gap-3">
            <a
              href="https://instagram.com/cortesamericanos"
              target="_blank"
              rel="nofollow noreferrer"
              className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-[#C1121F] rounded-lg text-white/60 hover:text-white transition-all duration-200 cursor-pointer"
            >
              <i className="ri-instagram-line text-base" />
            </a>
            <a
              href="https://wa.me/5575999999999"
              target="_blank"
              rel="nofollow noreferrer"
              className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-[#25D366] rounded-lg text-white/60 hover:text-white transition-all duration-200 cursor-pointer"
            >
              <i className="ri-whatsapp-line text-base" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
