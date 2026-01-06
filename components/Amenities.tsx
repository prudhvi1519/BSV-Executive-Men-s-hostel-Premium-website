import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Wifi, ShieldCheck, Utensils, Briefcase } from 'lucide-react';

interface BentoCardProps {
  className?: string;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  bgImage?: string;
  accentColor?: string;
}

const BentoCard: React.FC<BentoCardProps> = ({ className, title, subtitle, icon, bgImage, accentColor = "bg-white" }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -5; // Max 5 deg rotation
      const rotateY = ((x - centerX) / centerX) * 5;

      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.5,
        ease: "power2.out",
        transformPerspective: 1000,
        transformOrigin: "center"
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "power2.out"
      });
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`relative rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-500 group ${className} ${accentColor}`}
    >
      {bgImage && (
        <div className="absolute inset-0 z-0">
           <img src={bgImage} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
        </div>
      )}
      
      <div ref={contentRef} className="relative z-10 p-8 h-full flex flex-col justify-between">
        <div className={`p-3 rounded-2xl w-fit ${bgImage ? 'bg-white/20 backdrop-blur-md text-white' : 'bg-slate-50 text-slate-900'}`}>
          {icon}
        </div>
        <div>
          <h3 className={`text-2xl font-display font-bold mb-2 ${bgImage ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
          <p className={`text-sm font-medium tracking-wide ${bgImage ? 'text-slate-200' : 'text-slate-500'}`}>{subtitle}</p>
        </div>
      </div>
    </div>
  );
};

export const Amenities: React.FC = () => {
  return (
    <section className="py-32 bg-[#F8FAFC] px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-brand-blue font-semibold tracking-widest uppercase text-xs mb-4 block">Premium Living</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900">Curated Amenities.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[800px]">
          
          {/* Large Card - Food */}
          <BentoCard 
            className="md:col-span-2 md:row-span-2 min-h-[400px]"
            title="Sunday Rituals"
            subtitle="Authentic Bagara Rice & Chicken. A taste of home."
            icon={<Utensils className="w-6 h-6" />}
            bgImage="https://picsum.photos/seed/indianfood/800/800"
          />

          {/* Tall Card - Hygiene */}
          <BentoCard 
            className="md:col-span-1 md:row-span-2 min-h-[400px]"
            title="Immaculate Hygiene"
            subtitle="Daily professional housekeeping."
            icon={<ShieldCheck className="w-6 h-6" />}
            accentColor="bg-white"
          />

          {/* Medium - Utility (Actually handled by grid flow, using custom sizes here for effect) */}
          {/* We need to fill the rest. Wait, col-span-2 row-span-2 takes 4 slots. 
              col-span-1 row-span-2 takes 2 slots. 
              Total 6 slots. 3x2 grid = 6 slots. 
              The layout is full. 
              Let's adjust:
              Food: Col-span-2, Row-span-2 (4 slots)
              Tech: Col-span-1, Row-span-1 (1 slot)
              Utility: Col-span-1, Row-span-1 (1 slot)
              Wait, that creates a hole. 
              Let's do:
              Food: Col-span-2 Row-span-2.
              The right column has 2 stacked cards.
          */}

        </div>
        
        {/* Secondary Row for Tech & Utility since the grid logic above was simplified */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
           <BentoCard 
            className="h-[300px]"
            title="High-Speed Tech"
            subtitle="Gigabit Wi-Fi & 24/7 CCTV Security."
            icon={<Wifi className="w-6 h-6" />}
            accentColor="bg-white"
          />
           <BentoCard 
            className="h-[300px] md:col-span-2"
            title="Office-Ready"
            subtitle="Complementary Lunch Carrier service for professionals."
            icon={<Briefcase className="w-6 h-6" />}
            bgImage="https://picsum.photos/seed/workspace/800/400"
          />
        </div>

      </div>
    </section>
  );
};