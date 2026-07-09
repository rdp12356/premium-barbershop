import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Sparkles, Droplets } from 'lucide-react';

const services = [
  {
    icon: <Scissors className="w-8 h-8 text-gold" />,
    title: 'Classic Haircut',
    price: '$35',
    description: 'A tailored haircut featuring a precise consultation, wash, cut, and professional styling.',
  },
  {
    icon: <Sparkles className="w-8 h-8 text-gold" />,
    title: 'Premium Beard Trim',
    price: '$25',
    description: 'Expert beard sculpting with a hot towel treatment, straight razor lineup, and beard oil finish.',
  },
  {
    icon: <Droplets className="w-8 h-8 text-gold" />,
    title: 'The Royal Shave',
    price: '$45',
    description: 'Traditional hot towel straight razor shave, featuring premium shaving creams and a soothing aftershave balm.',
  },
  {
    icon: <Scissors className="w-8 h-8 text-gold" />,
    title: 'Hair & Beard Combo',
    price: '$55',
    description: 'The ultimate grooming package. Combine our Classic Haircut with a Premium Beard Trim.',
  },
  {
    icon: <Sparkles className="w-8 h-8 text-gold" />,
    title: 'Executive Grooming',
    price: '$80',
    description: 'Haircut, royal shave, scalp massage, and a complimentary beverage of your choice.',
  },
  {
    icon: <Droplets className="w-8 h-8 text-gold" />,
    title: 'Kids Haircut',
    price: '$25',
    description: 'Professional styling for the little gentlemen (under 12 years old).',
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-primary-50 dark:bg-primary-950 relative">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-medium tracking-widest uppercase mb-4 block"
          >
            Our Menu
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold mb-6 text-primary-900 dark:text-white"
          >
            Premium Grooming Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-primary-600 dark:text-primary-300"
          >
            We offer a comprehensive range of grooming services tailored to elevate your personal style.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 bg-white/50 dark:bg-primary-900/50"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-800 rounded-lg">
                  {service.icon}
                </div>
                <span className="text-2xl font-display font-bold text-gold">{service.price}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary-900 dark:text-white">{service.title}</h3>
              <p className="text-primary-600 dark:text-primary-300 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
