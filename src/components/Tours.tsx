const tours = [
  {
    id: 1,
    title: "Lima Gourmet Experience",
    description:
      "Descubre los secretos de la alta cocina peruana visitando restaurantes premiados en Miraflores y San Isidro.",
    image:
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    duration: "5 horas",
    groupSize: "Máx. 8 personas",
    price: "S/. 350",
    highlights: ["4 restaurantes", "Maridaje con pisco", "Guía bilingüe"],
  },
  {
    id: 2,
    title: "Mercados y Sabores Locales",
    description:
      "Un recorrido por los mercados más tradicionales de Lima, probando ingredientes únicos y platos caseros.",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    duration: "4 horas",
    groupSize: "Máx. 10 personas",
    price: "S/. 220",
    highlights: ["3 mercados", "Clases de cocina", "Degustaciones"],
  },
  {
    id: 3,
    title: "Ruta del Ceviche",
    description:
      "El tour definitivo para los amantes del ceviche. Visitamos desde huariques hasta cebicherías famosas.",
    image:
      "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    duration: "4 horas",
    groupSize: "Máx. 8 personas",
    price: "S/. 280",
    highlights: ["5 cebicherías", "Historia del ceviche", "Tips de preparación"],
  },
  {
    id: 4,
    title: "Lima Nocturna y Criolla",
    description:
      "Vive la noche limeña con música criolla, picarones, anticuchos y los mejores bares de pisco.",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    duration: "6 horas",
    groupSize: "Máx. 12 personas",
    price: "S/. 320",
    highlights: ["Show en vivo", "3 bares", "Comida callejera"],
  },
];

export default function Tours() {
  return (
    <section id="tours" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-divider mx-auto mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Nuestros <span className="text-primary">Tours</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experiencias diseñadas para todos los paladares. Desde aventuras
            gourmet hasta exploraciones de comida callejera.
          </p>
        </div>

        {/* Tours Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="font-bold text-primary">{tour.price}</span>
                  <span className="text-gray-600 text-sm"> / persona</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-2xl font-bold text-secondary mb-2">
                  {tour.title}
                </h3>
                <p className="text-gray-600 mb-4">{tour.description}</p>

                {/* Details */}
                <div className="flex gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {tour.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    {tour.groupSize}
                  </div>
                </div>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {tour.highlights.map((highlight, index) => (
                    <span
                      key={index}
                      className="bg-warm-gray px-3 py-1 rounded-full text-sm text-secondary"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#contacto"
                  className="block w-full bg-primary hover:bg-primary-dark text-white text-center py-3 rounded-full font-medium transition-colors"
                >
                  Reservar Tour
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Tours CTA */}
        <div className="mt-16 bg-secondary rounded-2xl p-8 sm:p-12 text-center text-white">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
            ¿Buscas algo especial?
          </h3>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Creamos tours personalizados para grupos corporativos, celebraciones
            especiales o experiencias únicas adaptadas a tus preferencias.
          </p>
          <a
            href="#contacto"
            className="inline-block bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-medium transition-colors"
          >
            Solicitar Tour Personalizado
          </a>
        </div>
      </div>
    </section>
  );
}
