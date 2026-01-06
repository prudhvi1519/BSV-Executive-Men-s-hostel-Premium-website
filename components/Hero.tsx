import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Simple reveal for the main title words (simulating SplitText)
      // Since we can't use SplitText plugin, we animate the opacity/y of the container
      tl.fromTo(titleRef.current, 
        { y: 100, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.5, ease: "power4.out" }
      )
      .fromTo(subRef.current, 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }, 
        "-=1.0"
      )
      .fromTo(imageRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.8, ease: "expo.out" },
        "-=1.2"
      );

      // Bounce animation for scroll indicator
      gsap.to(".scroll-indicator", {
        y: 10,
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: "sine.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] px-4 md:px-8 overflow-hidden">
      
      <div className="z-10 max-w-5xl w-full text-center space-y-8 mt-20">
        <h1 ref={titleRef} className="font-display font-bold text-6xl md:text-8xl lg:text-9xl tracking-tighter text-slate-900 leading-[0.9]">
          BSV <span className="text-brand-blue">Executive.</span>
        </h1>
        <p ref={subRef} className="font-sans font-light text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto tracking-wide">
          Where Ameerpet's hustle meets executive comfort.
        </p>
      </div>

      <div 
        ref={imageRef}
        className="mt-16 w-full max-w-6xl h-[40vh] md:h-[60vh] rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 relative"
      >
         {/* Parallax Image Target - handled via CSS for simplicity in setup, but normally would use ScrollTrigger */}
        <div className="absolute inset-0 bg-slate-900/10 z-10"></div>
        <img 
          src="https://picsum.photos/seed/modernarch/1920/1080" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-20 text-white">
          <p className="text-sm font-medium uppercase tracking-widest opacity-80 mb-2">Established 2024</p>
          <p className="text-2xl md:text-3xl font-display font-semibold">Premium Men's Living</p>
        </div>
      </div>

      <div className="absolute bottom-10 flex flex-col items-center gap-2 opacity-60 scroll-indicator">
        <span className="text-xs uppercase tracking-widest font-medium text-slate-400">Scroll to Explore</span>
        <ArrowDown className="w-5 h-5 text-slate-400" />
      </div>
    </section>
  );
};