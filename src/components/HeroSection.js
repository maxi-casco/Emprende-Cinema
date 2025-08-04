import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = ({ videoSrc, title, subtitle, ctaText, onCtaClick }) => {
  return (
    <motion.section
      className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-90 z-0"></div>
      <div className="relative z-10 max-w-4xl w-full text-center">
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl text-gray-300 mb-8"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {subtitle}
        </motion.p>
        <motion.div
          className="relative w-full max-w-2xl mx-auto bg-black rounded-xl shadow-2xl overflow-hidden"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.7, type: "spring", stiffness: 100 }}
        >
          <video
            className="w-full h-auto"
            src={videoSrc}
            controls
            autoPlay
            loop
            muted
            playsInline
          >
            Tu navegador no soporta el elemento de video.
          </video>
        </motion.div>
        <motion.button
          onClick={onCtaClick}
          className="mt-10 px-12 py-5 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-2xl font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {ctaText}
        </motion.button>
      </div>
    </motion.section>
  );
};

export default HeroSection;