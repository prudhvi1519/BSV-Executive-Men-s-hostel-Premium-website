import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Train } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Location: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = pathRef.current;
      if (!path) return;

      const length = path.getTotalLength();
      
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1,
        }
      });

      // Fade in locaiton points
      gsap.from(".loc-point", {
        opacity: 0,
        y: 20,
        stagger: 0.3,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top 60%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-24 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight">
            Strategic Access
          </h2>
          <p className="mt-6 text-lg text-slate-500 max-w-2xl mx-auto">
            Located in the quiet lane beside Reliance Fresh. The center of the city, yet away from the noise.
          </p>
        </div>

        {/* Visual Map Representation */}
        <div ref={triggerRef} className="relative w-full max-w-4xl mx-auto h-[300px] md:h-[400px]">
          {/* SVG Line */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" overflow="visible">
            <path
              ref={pathRef}
              d="M 50,200 Q 250,50 450,200 T 850,200"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
          </svg>

          {/* Points */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col items-center loc-point group">
            <div className="w-16 h-16 bg-white border border-slate-100 shadow-xl rounded-full flex items-center justify-center mb-4 relative z-10 group-hover:scale-110 transition-transform">
              <Train className="w-6 h-6 text-brand-blue" />
            </div>
            <div className="text-center">
              <h3 className="font-bold text-slate-900">Ameerpet Metro</h3>
              <p className="text-sm text-slate-500">05 Mins Walk</p>
            </div>
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center loc-point z-20">
            <div className="relative">
              <div className="w-24 h-24 bg-slate-900 shadow-2xl rounded-full flex items-center justify-center mb-4 relative z-10 border-4 border-white">
                <span className="font-display font-bold text-white text-xl">BSV</span>
              </div>
              <div className="absolute -inset-4 bg-brand-blue/10 rounded-full animate-pulse z-0"></div>
            </div>
            <div className="text-center mt-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl">
              <h3 className="font-bold text-slate-900">BSV Executive</h3>
              <p className="text-sm text-slate-500">Quiet Lane</p>
            </div>
          </div>

          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center loc-point group">
             <div className="w-16 h-16 bg-white border border-slate-100 shadow-xl rounded-full flex items-center justify-center mb-4 relative z-10 group-hover:scale-110 transition-transform">
              <Train className="w-6 h-6 text-brand-blue" />
            </div>
             <div className="text-center">
              <h3 className="font-bold text-slate-900">SR Nagar Metro</h3>
              <p className="text-sm text-slate-500">05 Mins Walk</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};