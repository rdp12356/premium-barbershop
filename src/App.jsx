import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Contact from './components/Contact';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen bg-primary-50 dark:bg-primary-950 transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="bg-primary-900 dark:bg-primary-950 py-8 border-t border-white/10 text-center text-primary-400">
        <p>&copy; {new Date().getFullYear()} Premium Barbers. All rights reserved.</p>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}

export default App;
