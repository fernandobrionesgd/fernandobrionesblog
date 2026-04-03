export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center pt-20"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
        }}
      >
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Descubre el Sabor
          <br />
          <span className="text-primary">del Perú</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-white/90 font-light">
          Experiencias gastronómicas únicas en Lima, donde cada bocado cuenta
          una historia de tradición y pasión.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#tours"
            className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full text-lg font-medium transition-all hover:scale-105"
          >
            Explorar Tours
          </a>
          <a
            href="#nosotros"
            className="bg-white/10 hover:bg-white/20 text-white border-2 border-white/50 px-8 py-4 rounded-full text-lg font-medium transition-all backdrop-blur-sm"
          >
            Conocer Más
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-primary">500+</div>
            <div className="text-sm sm:text-base text-white/80">Tours Realizados</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-primary">50+</div>
            <div className="text-sm sm:text-base text-white/80">Restaurantes</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-primary">98%</div>
            <div className="text-sm sm:text-base text-white/80">Satisfacción</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white/70"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
