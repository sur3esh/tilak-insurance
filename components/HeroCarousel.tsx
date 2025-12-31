import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    image: '/images/image14.jpg',
    title: "Legacy That Lasts Generations",
    subtitle: "Sophisticated protection for the moments that matter most.",
    cta: "Explore Whole Life Plans"
  },
  {
    image: 'https://images.unsplash.com/photo-1454165833767-027ffea9e778?q=80&w=2000&auto=format&fit=crop',
    title: "Secure Your Family's Future",
    subtitle: "Customized insurance that provides financial security and peace of mind.",
    cta: "View Term Insurance"
  },
  {
    image: 'https://images.unsplash.com/photo-1512351735133-568fbee40467?q=80&w=2000&auto=format&fit=crop',
    title: "Intelligent Wealth Creation",
    subtitle: "Merge protection with growth through our premium ULIP solutions.",
    cta: "Learn About SIIP"
  }
];

const HeroCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));

  useEffect(() => {
    // Slide duration 6 seconds
    const timer = setInterval(nextSlide, 6000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {SLIDES.map((slide, idx) => (
        <div 
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1128]/90 via-[#0A1128]/50 to-transparent z-20"></div>
          
          {/* 👇 ANIMATION LOGIC: */}
          {/* 1. object-cover: Taaki poori screen bhare */}
          {/* 2. object-center: Taaki beech ka hissa dikhe */}
          {/* 3. transition-transform: Zoom ko smooth banata hai */}
          {/* 4. scale-100 se scale-110: Dheere dheere zoom hoga */}
          <img 
            src={slide.image} 
            alt={slide.title}
            className={`h-full w-full object-cover object-center transition-transform duration-[6000ms] ease-out 
              ${idx === current ? 'scale-110' : 'scale-100'}`} 
          />

          <div className="absolute inset-0 z-30 flex items-center">
            <div className="container mx-auto px-6 md:px-12">
              <div className="max-w-2xl text-white">
                <h4 className="text-amber-400 uppercase tracking-[0.3em] font-semibold text-sm mb-4 animate-in slide-in-from-bottom duration-500">
                  Premium Life Protection
                </h4>
                <h2 className="text-5xl md:text-7xl font-bold font-serif leading-tight mb-6 animate-in slide-in-from-bottom duration-700 delay-150">
                  {slide.title}
                </h2>
                <p className="text-xl text-slate-200 mb-10 leading-relaxed animate-in slide-in-from-bottom duration-700 delay-300">
                  {slide.subtitle}
                </p>
                <div className="flex flex-wrap gap-4 animate-in slide-in-from-bottom duration-700 delay-500">
                  <button className="gold-gradient text-[#0A1128] px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition-all">
                    {slide.cta}
                  </button>
                  <button className="border border-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
                    Consult Our Experts
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex gap-3">
        {SLIDES.map((_, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 transition-all duration-300 rounded-full ${idx === current ? 'w-8 bg-amber-400' : 'w-4 bg-white/40'}`}
          />
        ))}
      </div>

      <button onClick={prevSlide} className="absolute left-6 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all hidden md:block">
        <ChevronLeft size={24} />
      </button>
      <button onClick={nextSlide} className="absolute right-6 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-all hidden md:block">
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export default HeroCarousel;