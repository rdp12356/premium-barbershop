import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80"
          alt="Barbershop Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 dark:bg-black/80" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="text-gold font-medium tracking-widest uppercase mb-4 block">
            Experience the Art of Grooming
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
            Refine Your Style, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold to-gold-dark">
              Define Your Look.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Step into Premium Barbers for a masterclass in men's grooming. Where classic techniques meet modern styles in a luxurious atmosphere.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#booking"
              className="w-full sm:w-auto bg-gold hover:bg-gold-dark text-white px-8 py-4 rounded-full font-medium transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto glass-card text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2 group"
            >
              View Services
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Floating Stats / Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:grid grid-cols-3 gap-6 absolute bottom-10 w-full max-w-4xl glass-card rounded-2xl p-6 text-white"
        >
          <div className="text-center border-r border-white/20">
            <div className="text-3xl font-display font-bold text-gold mb-1">4.9/5</div>
            <div className="text-sm text-gray-300">Customer Rating</div>
          </div>
          <div className="text-center border-r border-white/20">
            <div className="text-3xl font-display font-bold text-gold mb-1">10+</div>
            <div className="text-sm text-gray-300">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-display font-bold text-gold mb-1">Top</div>
            <div className="text-sm text-gray-300">Rated Barbers</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
