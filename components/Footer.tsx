import React from 'react';
import { ArrowUpRight, Phone, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
             <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">BSV Executive.</h2>
             <p className="text-slate-500 max-w-sm mb-8">
               Managed by <strong className="text-slate-900">Prudhvi Akula</strong>. 
               <br />Committed to Student Success & Executive Comfort.
             </p>
             <div className="flex gap-4">
                <a 
                  href="tel:+919876543210" 
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 hover:bg-white transition-colors text-sm font-medium"
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a 
                  href="https://wa.me/919876543210"
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 hover:bg-white transition-colors text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
             </div>
          </div>

          <div className="flex flex-col justify-end items-start md:items-end">
             <a 
               href="https://maps.google.com" 
               target="_blank" 
               rel="noopener noreferrer"
               className="group flex items-center gap-4 text-4xl md:text-6xl font-display font-bold text-slate-300 hover:text-slate-900 transition-colors duration-500"
             >
               Get Directions <ArrowUpRight className="w-8 h-8 md:w-12 md:h-12 group-hover:-translate-y-2 group-hover:translate-x-2 transition-transform duration-500" />
             </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 border-t border-slate-200 pt-8">
          <p>© 2024 BSV Executive Hostel. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span>Privacy Policy</span>
            <span>Rules & Regulations</span>
          </div>
        </div>
      </div>
    </footer>
  );
};