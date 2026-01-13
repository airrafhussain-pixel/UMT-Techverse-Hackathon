'use client';
import React, { useState, useEffect, useRef } from 'react';
import { QrCode, Smartphone, History, MapPin, Globe } from 'lucide-react';

const DigitalIdentityShowcase = () => {
  const [counts, setCounts] = useState({ cities: 0, journey: 0, swaps: 0, id: 0 });
  const sectionRef = useRef(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateNumbers();
        } else {
          setCounts({ cities: 0, journey: 0, swaps: 0, id: 0 });
          if (timerRef.current) clearInterval(timerRef.current);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    
    return () => {
      observer.disconnect();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const animateNumbers = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    const duration = 1000; 
    const steps = 40; 
    const interval = duration / steps;

    let currentStep = 0;
    timerRef.current = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setCounts({
        cities: Math.floor(progress * 14),
        journey: parseFloat((progress * 2.4).toFixed(1)),
        swaps: Math.floor(progress * 100),
        id: Math.floor(progress * 1),
      });

      if (currentStep === steps && timerRef.current) {
        clearInterval(timerRef.current);
      }
    }, interval);
  };

  return (
    <section ref={sectionRef} className="relative bg-white py-24 overflow-hidden rounded-b-[40px] md:rounded-b-[80px]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-red-100">
            <Smartphone className="w-3.5 h-3.5" />
            Instant Scan Reveal
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter mb-6 leading-none">
            Unfold the Story <br /> <span className="text-red-600">Behind the Page</span>
          </h2>
        </div>

        <div className="relative rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.15)] bg-[#0a0a0a] border-[8px] md:border-[16px] border-zinc-950">
          <div className="absolute top-4 left-4 md:top-10 md:left-10 z-20 flex flex-col md:flex-row gap-3">
            <div className="bg-white/10 backdrop-blur-xl p-3 md:p-5 rounded-2xl border border-white/10 flex items-center justify-center">
              <QrCode className="w-6 h-6 md:w-10 md:h-10 text-white" />
            </div>
            <div className="bg-black/60 backdrop-blur-xl p-4 md:p-5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-2 text-white font-black text-xs md:text-sm mb-1 uppercase tracking-tighter">
                <History className="w-4 h-4 text-red-500" />
                Live Timeline
              </div>
              <p className="text-zinc-400 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em]">Asset Verified: #BX-9942</p>
            </div>
          </div>

          <div className="aspect-video w-full pointer-events-none scale-110">
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/S2UAnQOf76Y?autoplay=1&mute=1&controls=0&loop=1&playlist=S2UAnQOf76Y&showinfo=0&modestbranding=1&rel=0" 
              title="Book Cinematic"
              allow="autoplay; encrypted-media"
            ></iframe>
          </div>
          
          <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 z-20">
            <div className="bg-red-600 text-white p-5 md:p-7 rounded-[2rem] shadow-2xl flex items-center gap-4 animate-bounce-slow border-4 border-white/10">
              <MapPin className="w-5 h-5 md:w-7 md:h-7" />
              <div className="text-left">
                <p className="text-[8px] md:text-[10px] font-black uppercase opacity-70 tracking-widest">Currently At</p>
                <p className="text-xs md:text-base font-black tracking-tight">London Exchange Stall #04</p>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none"></div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12 mt-16 md:mt-24">
            <div className="bg-zinc-50 p-8 rounded-[2rem] border border-zinc-100 text-center flex flex-col items-center gap-2 transition-transform hover:scale-105 duration-300">
                <Globe className="w-5 h-5 text-red-600 mb-2" />
                <p className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter">{counts.cities}</p>
                <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em]">Cities Traveled</p>
            </div>
            <div className="bg-zinc-50 p-8 rounded-[2rem] border border-zinc-100 text-center flex flex-col items-center gap-2 transition-transform hover:scale-105 duration-300">
                <History className="w-5 h-5 text-red-600 mb-2" />
                <p className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter">{counts.journey}y</p>
                <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em]">Total Journey</p>
            </div>
            <div className="bg-zinc-50 p-8 rounded-[2rem] border border-zinc-100 text-center flex flex-col items-center gap-2 transition-transform hover:scale-105 duration-300">
                <Smartphone className="w-5 h-5 text-red-600 mb-2" />
                <p className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter">{counts.swaps}%</p>
                <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em]">Verified Swaps</p>
            </div>
            <div className="bg-zinc-50 p-8 rounded-[2rem] border border-zinc-100 text-center flex flex-col items-center gap-2 transition-transform hover:scale-105 duration-300">
                <QrCode className="w-5 h-5 text-red-600 mb-2" />
                <p className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter">{counts.id}</p>
                <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em]">Unique ID</p>
            </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default DigitalIdentityShowcase;