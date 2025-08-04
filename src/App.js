import React from 'react';
import HeroSection from './components/HeroSection';
import BenefitsSection from './components/BenefitsSection';
import TestimonialsSection from './components/TestimonialsSection';
import OfferSection from './components/OfferSection';
import { motion } from 'framer-motion';

const App = () => {
  const handleCtaClick = () => {
    // Aquí puedes añadir lógica para el botón CTA, como un scroll a la sección de oferta o un pop-up.
    // Por ahora, solo haremos un scroll suave a la sección final.
    document.getElementById('final-cta-section').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans antialiased text-gray-900">
      <HeroSection
        videoSrc="https://www.w3schools.com/html/mov_bbb.mp4" // Reemplaza con tu URL de video VSL
        title="Desbloquea el Secreto de las Ventas Online Masivas"
        subtitle="Descubre cómo escalar tu negocio y generar ingresos pasivos con nuestro sistema probado."
        ctaText="¡Quiero Acceder Ahora!"
        onCtaClick={handleCtaClick}
      />
      <BenefitsSection />
      <TestimonialsSection />
      <OfferSection onCtaClick={handleCtaClick} />

      <section id="final-cta-section" className="py-20 bg-gradient-to-br from-green-500 to-emerald-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight"
            initial={{ y: -30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            ¡No dejes pasar esta oportunidad única!
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl mb-10"
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Esta oferta es por tiempo limitado. Asegura tu acceso hoy y comienza a transformar tu futuro.
          </motion.p>
          <motion.button
            onClick={handleCtaClick}
            className="px-16 py-6 bg-yellow-400 text-gray-900 text-3xl font-bold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-yellow-400 focus:ring-opacity-70"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.4, duration: 0.7, type: "spring", stiffness: 100 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Sí, ¡Quiero Empezar Ahora!
          </motion.button>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        <div className="container mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} Tu Empresa. Todos los derechos reservados.</p>
          <p className="mt-2">
            <a href="#" className="hover:text-white mx-2">Política de Privacidad</a> | 
            <a href="#" className="hover:text-white mx-2">Términos y Condiciones</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;