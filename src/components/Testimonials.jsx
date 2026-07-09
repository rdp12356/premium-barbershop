import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Michael R.',
    role: 'Regular Client',
    content: 'The attention to detail here is unmatched. Best haircut and beard trim I have ever had. The atmosphere is incredibly relaxing.',
    rating: 5,
  },
  {
    name: 'David S.',
    role: 'First-time Customer',
    content: 'Found my new go-to barbershop. The royal shave was an experience in itself. Highly recommend booking in advance!',
    rating: 5,
  },
  {
    name: 'James L.',
    role: 'Executive',
    content: 'Professional, punctual, and highly skilled. They know exactly how to tailor a cut to suit your face shape. Top tier service.',
    rating: 5,
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-primary-100 dark:bg-primary-900 relative overflow-hidden">
      {/* Abstract background shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-medium tracking-widest uppercase mb-4 block"
          >
            Testimonials
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold mb-6 text-primary-900 dark:text-white"
          >
            What Our Clients Say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-primary-950 p-8 rounded-2xl shadow-xl relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-gold/20" />
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-primary-700 dark:text-primary-300 mb-8 italic">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-200 dark:bg-primary-800 rounded-full flex items-center justify-center font-display font-bold text-xl text-primary-900 dark:text-white">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-primary-900 dark:text-white">{testimonial.name}</h4>
                  <span className="text-sm text-gold">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
