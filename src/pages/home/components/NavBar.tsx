import { useState, useEffect } from 'react';

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const links = [
    { label: 'Sobre', id: 'sobre' },
    { label: 'Serviços', id: 'servicos' },
    { label: 'Galeria', id: 'galeria' },
    { label: 'Depoimentos', id: 'depoimentos' },
    { label: 'Contato', id: 'contato' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0B0B0B]/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <button onClick={() => scrollTo('hero')} className="cursor-pointer">
          <span
            className="text-white font-bold text-xl md:text-2xl tracking-widest uppercase"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em' }}
          >
            Cortes <span className="text-[#C1121F]">Americanos</span>
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="cursor-pointer text-white/70 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => scrollTo('agendamento')}
            className="whitespace-nowrap bg-[#C1121F] hover:bg-[#a00e18] text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-all duration-200 cursor-pointer"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Agendar Agora
          </button>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden text-white text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={menuOpen ? 'ri-close-line' : 'ri-menu-line'} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0B0B0B] border-t border-white/10 px-4 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="cursor-pointer text-white/80 hover:text-white text-base font-medium text-left py-2 border-b border-white/5 whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('agendamento')}
            className="whitespace-nowrap bg-[#C1121F] text-white text-sm font-semibold px-6 py-3 rounded-lg mt-2 cursor-pointer"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Agendar Agora
          </button>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
