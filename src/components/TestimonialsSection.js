import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa'; // Importa un icono de estrella de react-icons

const testimonials = [
  {
    text: "¡Increíble! Mis ventas se dispararon un 40% en el primer mes. Nunca pensé que sería tan fácil.",
    author: "Ana G., Emprendedora",
    image: "https://randomuser.me/api/portraits/women/1.jpg"
  },
  {
    text: "La automatización que implementaron cambió mi negocio por completo. Ahora tengo más tiempo para mí.",
    author: "Carlos R., Dueño de Pyme",
    image: "https://randomuser.me/api/portraits/men/2.jpg"
  },
  {
    text: "El soporte 24/7 es una maravilla. Resolvieron un problema crítico en minutos. ¡Totalmente recomendado!",
    author: "Sofía L., Consultora",
    image: "https://randomuser.me/api/portraits/women/3.jpg"
  }
];

const brands = [
  { name: "TechCorp", logo: "https://via.placeholder.com/150x50?text=TechCorp" },
  { name: "GlobalBiz", logo: "https://via.placeholder.com/150x50?text=GlobalBiz" },
  { name: "InnovateX", logo: "https://via.placeholder.com/150x50?text=InnovateX" },
  { name: "FutureSolutions", logo: "https://via.placeholder.com/150x50?text=FutureSolutions" }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.h2
          className="text-4xl font-bold text-center text-gray-800 mb-12"
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Lo que dicen nuestros clientes
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-xl shadow-md p-8 flex flex-col items-center text-center border border-gray-100"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.03, boxShadow: "0 8px 16px rgba(0,0,0,0.1)" }}
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="w-5 h-5" />
                ))}
              </div>
              <p className="text-lg text-gray-700 italic mb-6">"{testimonial.text}"</p>
              <div className="flex items-center justify-center">
                {testimonial.image && (
                  <img
                    src={testimonial.image}
                    alt={testimonial.author}
                    className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-blue-500"
                  />
                )}
                <p className="font-semibold text-gray-800">{testimonial.author}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.h3
          className="text-3xl font-bold text-center text-gray-800 mb-10"
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Confían en nosotros
        </motion.h3>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {brands.map((brand, index) => (
            <motion.img
              key={index}
              src={brand.logo}
              alt={brand.name}
              className="h-12 md:h-16 grayscale opacity-70 hover:opacity-100 transition-opacity duration-300"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;