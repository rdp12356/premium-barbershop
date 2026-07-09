import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Scissors } from 'lucide-react';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Booking request received! We will contact you to confirm.');
    setFormData({ name: '', phone: '', service: '', date: '', time: '' });
  };

  return (
    <section id="booking" className="py-24 bg-primary-50 dark:bg-primary-950">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white dark:bg-primary-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          {/* Left info side */}
          <div className="md:w-5/12 bg-primary-900 dark:bg-primary-950 p-10 text-white flex flex-col justify-between">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-gold font-medium tracking-widest uppercase mb-2 block"
              >
                Reservation
              </motion.span>
              <h2 className="text-4xl font-display font-bold mb-6">Book Your Visit</h2>
              <p className="text-gray-400 mb-8">
                Secure your spot with our master barbers. Walk-ins are welcome, but appointments are prioritized.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-gold mb-2">Working Hours</h4>
                  <p className="text-gray-300">Mon - Fri: 9:00 AM - 8:00 PM</p>
                  <p className="text-gray-300">Sat - Sun: 10:00 AM - 6:00 PM</p>
                </div>
                <div>
                  <h4 className="font-bold text-gold mb-2">Location</h4>
                  <p className="text-gray-300">123 Premium Style Ave,<br/>Barber District, NY 10001</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right form side */}
          <div className="md:w-7/12 p-10 bg-white dark:bg-primary-900">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-primary-700 dark:text-primary-300 flex items-center gap-2">
                    <User className="w-4 h-4" /> Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-primary-200 dark:border-primary-700 bg-primary-50 dark:bg-primary-950 text-primary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-primary-700 dark:text-primary-300 flex items-center gap-2">
                    <User className="w-4 h-4" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-primary-200 dark:border-primary-700 bg-primary-50 dark:bg-primary-950 text-primary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-primary-700 dark:text-primary-300 flex items-center gap-2">
                  <Scissors className="w-4 h-4" /> Select Service
                </label>
                <select
                  required
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-primary-200 dark:border-primary-700 bg-primary-50 dark:bg-primary-950 text-primary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold appearance-none"
                >
                  <option value="" disabled>Choose a service</option>
                  <option value="classic">Classic Haircut</option>
                  <option value="beard">Premium Beard Trim</option>
                  <option value="shave">The Royal Shave</option>
                  <option value="combo">Hair & Beard Combo</option>
                  <option value="executive">Executive Grooming</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-primary-700 dark:text-primary-300 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-primary-200 dark:border-primary-700 bg-primary-50 dark:bg-primary-950 text-primary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-primary-700 dark:text-primary-300 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Time
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-primary-200 dark:border-primary-700 bg-primary-50 dark:bg-primary-950 text-primary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gold hover:bg-gold-dark text-white font-bold py-4 rounded-xl transition-colors mt-4"
              >
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
