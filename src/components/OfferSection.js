import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const OfferSection = ({ onCtaClick }) => {
  const features = [
    "Acceso ilimitado a la plataforma",
    "Módulos de entrenamiento avanzados",
    "Plantillas y recursos descargables",
    "Sesiones de coaching en vivo (mensual)",
    "Comunidad exclusiva de miembros",
    "Actualizaciones de por vida sin costo adicional"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Esto es lo que obtendrás
        </motion.h2>
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
          <motion.div
            className="lg:w-1/2 flex flex-col items-center"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://via.placeholder.com/600x400?text=Mockup+del+Producto"
              alt="Mockup del Producto"
              className="rounded-xl shadow-2xl mb-8 w-full max-w-md lg:max-w-full"
            />
            <img
              src="https://via.placeholder.com/600x200?text=Ejemplo+de+Plataforma"
              alt="Ejemplo de Plataforma"
              className="rounded-xl shadow-xl w-full max-w-md lg:max-w-full"
            />
          </motion.div>
          <motion.div
            className="lg:w-1/2"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-lg mb-8 leading-relaxed">
              Al unirte hoy, desbloquearás un sistema completo diseñado para transformar tu negocio. No solo te daremos las herramientas, sino también el conocimiento y el soporte para que las uses de manera efectiva.
            </p>
            <ul className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-center text-lg"
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                >
                  <CheckCircle2 className="w-6 h-6 text-green-300 mr-3 flex-shrink-0" />
                  {feature}
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="bg-white text-gray-900 p-6 rounded-xl shadow-lg text-center"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-3">¡Garantía de Satisfacción del 100%!</h3>
              <p className="text-gray-700">
                Estamos tan seguros de que amarás los resultados, que te ofrecemos una garantía de devolución de dinero de 30 días. Si no estás satisfecho, te devolvemos tu inversión, sin preguntas.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;