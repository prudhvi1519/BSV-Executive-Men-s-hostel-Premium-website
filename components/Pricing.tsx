import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { PricingTier } from '../types';
import { MagneticButton } from './ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const tiers: PricingTier[] = [
  {
    title: "The Starter",
    price: 6300,
    sharing: 5,
    description: "Economy & Community",
    features: ["5 Sharing", "Individual Locker", "High Speed Wi-Fi", "3 Times Food"]
  },
  {
    title: "The Standard",
    price: 6600,
    sharing: 4,
    description: "Balanced Living",
    features: ["4 Sharing", "Spacious Room", "Attached Washroom", "Sunday Feast"]
  },
  {
    title: "The Executive",
    price: 7000,
    sharing: 3,
    description: "Maximum Privacy",
    features: ["3 Sharing", "Premium Bedding", "Study Table", "Daily Cleaning"]
  }
];

export const Pricing: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pricing-card", {
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1.05,
      duration: 0.8,
      ease: "elastic.out(1, 0.5)"
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  return (
    <section ref={sectionRef} className="py-32 bg-white px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900">Transparent Pricing.</h2>
          <p className="mt-4 text-slate-500">No hidden charges. Just premium living.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div 
              key={index}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className={`pricing-card relative p-8 rounded-[2rem] border transition-colors duration-300 flex flex-col justify-between
                ${index === 1 ? 'bg-slate-900 border-slate-900 text-white shadow-2xl shadow-slate-900/20' : 'bg-white border-slate-200 text-slate-900'}`}
            >
              <div>
                <div className="mb-8">
                  <h3 className="font-display font-bold text-2xl">{tier.title}</h3>
                  <p className={`text-sm mt-1 ${index === 1 ? 'text-slate-400' : 'text-slate-500'}`}>{tier.description}</p>
                </div>

                <div className="mb-8 flex items-baseline">
                  <span className="text-4xl font-bold font-display">₹{tier.price.toLocaleString()}</span>
                  <span className={`ml-2 text-sm ${index === 1 ? 'text-slate-400' : 'text-slate-500'}`}>/ month</span>
                </div>

                <ul className="space-y-4 mb-12">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className={`rounded-full p-1 ${index === 1 ? 'bg-brand-blue/20 text-brand-blue' : 'bg-slate-100 text-slate-900'}`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-sm font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <MagneticButton 
                className={`w-full ${index === 1 ? 'bg-brand-blue text-white hover:bg-blue-600' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}
                onClick={() => window.open("https://wa.me/919876543210", "_blank")}
              >
                Book This Room
              </MagneticButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};