import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Zap, Shield } from 'lucide-react'; // Importa iconos de Lucide React

const benefits = [
  {
    icon: CheckCircle,
    phrase: "Aumenta tus ventas en 30 días",
    description: "Implementa estrategias probadas para ver un crecimiento significativo en tus ingresos en menos de un mes."
  },
  {
    icon: Zap,
    phrase: "Automatiza tu negocio sin esfuerzo",
    description: "Libera tu tiempo y energía con sistemas automatizados que trabajan para ti 24/7."
  },
  {
    icon: Shield,
    phrase: "Soporte 24/7 para que no pierdas clientes",
    description: "Nuestro equipo de expertos está siempre disponible para asegurar que tu negocio nunca se detenga."
  },
  {
    icon: Zap,
    phrase: "Optimiza tus campañas de marketing",
    description: "Llega a tu audiencia ideal con mensajes que realmente resuenan y convierten."
  },
  {
    icon: CheckCircle,
    phrase: "Escala tu operación con confianza",
    description: "Herramientas y estrategias para crecer sin los dolores de cabeza habituales de la expansión."
  }
];

const BenefitsSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.h2
          className="text-4xl font-bold text-center text-gray-800 mb-12"
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          ¿Por qué necesitas esto?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center border border-gray-200"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
            >
              <div className="p-4 bg-blue-100 rounded-full mb-6">
                <benefit.icon className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.phrase}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;