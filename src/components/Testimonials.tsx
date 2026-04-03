const testimonials = [
  {
    id: 1,
    name: "María García",
    location: "Barcelona, España",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    text: "Una experiencia inolvidable. El tour del ceviche fue espectacular, y nuestro guía Luis nos hizo sentir como locales. Definitivamente el mejor tour gastronómico que he hecho.",
    rating: 5,
    tour: "Ruta del Ceviche",
  },
  {
    id: 2,
    name: "John Williams",
    location: "New York, USA",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    text: "I've done food tours all over the world, and Mesa & Mapa is truly exceptional. The attention to detail and the passion for Peruvian cuisine is evident in every stop.",
    rating: 5,
    tour: "Lima Gourmet Experience",
  },
  {
    id: 3,
    name: "Ana Rodríguez",
    location: "Ciudad de México",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    text: "El tour de mercados fue increíble. Probé frutas que nunca había visto y aprendí a preparar un ceviche auténtico. Una experiencia que todo viajero debe vivir en Lima.",
    rating: 5,
    tour: "Mercados y Sabores Locales",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-divider mx-auto mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Lo Que Dicen <span className="text-primary">Nuestros Viajeros</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Miles de viajeros han descubierto los sabores del Perú con nosotros.
            Estas son algunas de sus experiencias.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-primary"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Tour Badge */}
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-6">
                {testimonial.tour}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-secondary">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 bg-white rounded-2xl p-8 sm:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 shadow-lg">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">4.9</div>
            <div className="text-gray-600">Calificación Promedio</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">2,500+</div>
            <div className="text-gray-600">Viajeros Felices</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">35+</div>
            <div className="text-gray-600">Países</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">98%</div>
            <div className="text-gray-600">Nos Recomiendan</div>
          </div>
        </div>
      </div>
    </section>
  );
}
