'use client';
import React from 'react';
import { MapPin, Navigation, Info, Search } from 'lucide-react';

const MapDiscoverySection = () => {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 mb-12">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-red-500 font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
              Physical Touchpoints
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Find a Stall, <br /> <span className="text-zinc-500">Swap in Person.</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-xs leading-relaxed">
            Browse real-time physical exchange points (stalls) added by the community. Reach out and meet fellow readers nearby.
          </p>
        </div>
      </div>

      <div className="relative w-full h-[600px] lg:h-[700px] px-8 lg:px-16 group">
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a] pointer-events-none" />
        
        <div className="relative w-full h-full rounded-[3rem] overflow-hidden border border-zinc-800/50 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1800&auto=format&fit=crop"
            alt="Interactive Map of Exchange Points"
            className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
          />

          <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay" />
          
          <div className="absolute top-8 left-8 z-20 hidden md:flex items-center gap-3 bg-black/80 backdrop-blur-xl p-2 pl-4 rounded-2xl border border-white/10 w-80 shadow-2xl">
            <Search className="w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search nearby stalls..." 
              className="bg-transparent border-none text-white text-sm focus:ring-0 w-full"
            />
          </div>

          <div className="absolute top-1/3 left-1/4 z-20 animate-bounce">
            <div className="bg-red-600 p-2 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.5)] border-2 border-white">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div className="absolute top-12 -left-4 bg-black/90 backdrop-blur-md p-3 rounded-xl border border-white/10 w-32 shadow-xl">
              <p className="text-white text-[10px] font-bold">Downtown Stall #12</p>
              <p className="text-zinc-500 text-[8px]">Active Now • 12 Books</p>
            </div>
          </div>

          <div className="absolute bottom-1/4 right-1/3 z-20 animate-pulse">
            <div className="bg-white p-2 rounded-full shadow-2xl border-2 border-red-600">
              <MapPin className="w-5 h-5 text-red-600" />
            </div>
          </div>

          <div className="absolute bottom-8 right-8 z-20 flex flex-col gap-2">
            <button className="bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10 text-white hover:bg-zinc-800 transition-colors">
              <Navigation className="w-5 h-5" />
            </button>
            <button className="bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10 text-white hover:bg-zinc-800 transition-colors">
              <Info className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapDiscoverySection;