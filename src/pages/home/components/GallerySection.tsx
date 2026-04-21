const galleryItems = [
  {
    src: 'https://readdy.ai/api/search-image?query=professional%20mens%20haircut%20fade%20degradee%20modern%20barbershop%20dark%20background%20black%20and%20red%20aesthetic%20close%20up%20sharp%20lines%20premium%20grooming%20result%20masculine%20style%20urban&width=600&height=700&seq=gal001&orientation=portrait',
    label: 'Degradê Clássico',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=mens%20beard%20trim%20grooming%20professional%20barbershop%20dark%20moody%20lighting%20sharp%20beard%20line%20masculine%20premium%20result%20close%20up%20black%20background%20red%20accent&width=600&height=700&seq=gal002&orientation=portrait',
    label: 'Barba Modelada',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=skin%20fade%20haircut%20modern%20barbershop%20dark%20studio%20lighting%20premium%20mens%20grooming%20sharp%20clean%20lines%20urban%20masculine%20style%20professional%20result%20black%20background&width=600&height=700&seq=gal003&orientation=portrait',
    label: 'Skin Fade',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=mens%20textured%20crop%20haircut%20modern%20barbershop%20dark%20background%20premium%20grooming%20masculine%20urban%20style%20professional%20barber%20result%20close%20up%20sharp%20clean&width=600&height=700&seq=gal004&orientation=portrait',
    label: 'Crop Texturizado',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=mens%20undercut%20hairstyle%20premium%20barbershop%20dark%20moody%20atmosphere%20professional%20grooming%20masculine%20urban%20style%20sharp%20lines%20black%20background%20red%20lighting%20accent&width=600&height=700&seq=gal005&orientation=portrait',
    label: 'Undercut Moderno',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=mens%20full%20beard%20and%20haircut%20combo%20premium%20barbershop%20dark%20studio%20professional%20grooming%20masculine%20result%20sharp%20clean%20lines%20black%20background%20dramatic%20lighting&width=600&height=700&seq=gal006&orientation=portrait',
    label: 'Corte + Barba',
  },
];

const GallerySection = () => {
  return (
    <section id="galeria" className="bg-[#111111] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#C1121F]" />
            <span className="text-[#C1121F] text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
              Portfólio
            </span>
            <div className="w-8 h-px bg-[#C1121F]" />
          </div>
          <h2
            className="text-white text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' }}
          >
            Nossos <span className="text-[#C1121F]">Trabalhos</span>
          </h2>
          <p className="text-white/50 text-sm mt-3 max-w-md mx-auto" style={{ fontFamily: "'Inter', sans-serif" }}>
            Cada corte é uma obra. Veja o que fazemos de melhor.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.label}
              className="group relative rounded-lg overflow-hidden cursor-pointer"
              style={{ height: '280px' }}
            >
              <img
                src={item.src}
                alt={item.label}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-white font-semibold text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {item.label}
                </span>
              </div>
              {/* Red corner accent */}
              <div className="absolute top-0 left-0 w-0 h-0 border-t-[40px] border-t-[#C1121F] border-r-[40px] border-r-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
