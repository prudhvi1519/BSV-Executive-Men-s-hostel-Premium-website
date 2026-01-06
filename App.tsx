import React, { useEffect } from 'react';
import { Hero } from './components/Hero';
import { Location } from './components/Location';
import { Amenities } from './components/Amenities';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import { Phone } from 'lucide-react';

const App: React.FC = () => {
  
  // Smooth scroll behavior for anchor links
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Navigation - Minimal Floating */}
      <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 py-6 pointer-events-none">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="pointer-events-auto bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-100 shadow-sm">
             <span className="font-display font-bold text-slate-900">BSV.</span>
          </div>
          <button 
            onClick={() => window.open("tel:+919876543210")}
            className="pointer-events-auto bg-slate-900 text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20"
          >
            Book Now
          </button>
        </div>
      </nav>

      <main>
        <Hero />
        <Location />
        <Amenities />
        <Pricing />
      </main>

      <Footer />

      {/* Mobile Bottom Sticky Bar */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-50">
        <div className="bg-slate-900 rounded-2xl p-4 flex justify-between items-center shadow-2xl shadow-slate-900/40">
           <div className="text-white">
             <p className="text-xs text-slate-400 uppercase tracking-wider">Starts at</p>
             <p className="font-bold">₹6,300/mo</p>
           </div>
           <a 
             href="tel:+919876543210"
             className="bg-brand-blue text-white p-3 rounded-full hover:bg-blue-600 transition-colors"
           >
             <Phone className="w-5 h-5" />
           </a>
        </div>
      </div>
    </div>
  );
};

export default App;