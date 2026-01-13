'use client';
import React from 'react';
import { Coins, Zap, ShieldCheck, ArrowRight, Star, Gem, BookOpen } from 'lucide-react';

const PointsTopUpSection = () => {
  const pointPackages = [
    {
      image: "https://framerusercontent.com/images/AbpIeUOwimkXr4E9pi7LuGZYbs.webp?width=3123&height=3423",
      title: "Starter Reader Pack",
      description: "Perfect for entry-level collectors looking to unlock high-demand titles instantly.",
      points: "500",
      tier: "Essential",
      icon: <BookOpen className="w-5 h-5" />,
      highlight: "border-zinc-800"
    },
    {
      image: "https://framerusercontent.com/images/rqBUkaZTux2NgF8ZnjMv6SCAhfs.png?width=1695&height=1695",
      title: "Avid Reader Bundle",
      description: "Priority access to forum debates and rare community listings with increased credit weighting.",
      points: "1500",
      tier: "Most Popular",
      icon: <Star className="w-5 h-5" />,
      highlight: "border-red-600/30 bg-red-600/5"
    },
    {
      image: "https://framerusercontent.com/images/I8srIL5qZt28XJ624ZHdv2bs.webp?width=640&height=700",
      title: "Community Legend",
      description: "Unlimited access to the exclusive vault of collector items and verified vintage editions.",
      points: "5000",
      tier: "Institutional",
      icon: <Gem className="w-5 h-5" />,
      highlight: "border-zinc-800 shadow-[0_0_50px_rgba(255,255,255,0.05)]"
    }
  ];

  return (
    <section className="relative w-full py-28 px-6 md:px-10 bg-[#0a0a0a] overflow-hidden">
      <div id="points" className="absolute -top-24" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 bg-zinc-900 border border-white/5 text-zinc-400 text-[10px] font-black uppercase tracking-[0.4em] px-5 py-2.5 rounded-full mb-8">
               <Coins className="w-3.5 h-3.5 text-red-600" />
               Currency Infrastructure
            </div>
            <h2 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-[0.85]">
              Liquidate your<br />
              <span className="text-red-600">Knowledge Debt.</span>
            </h2>
            <p className="text-zinc-500 text-lg md:text-2xl leading-relaxed mt-8 max-w-2xl">
              Acquire exchange credits to bypass physical swaps and request verified assets instantly from the community network.
            </p>
          </div>
          
          <div className="hidden lg:flex flex-col gap-3">
             <div className="flex items-center justify-between gap-6 bg-zinc-900/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/5 min-w-[300px]">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Protocol</span>
                <div className="flex items-center gap-2 text-white text-xs font-bold">
                  <ShieldCheck className="w-4 h-4 text-red-600" /> Secure Node
                </div>
             </div>
             <div className="flex items-center justify-between gap-6 bg-zinc-900/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/5 min-w-[300px]">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Settlement</span>
                <div className="flex items-center gap-2 text-white text-xs font-bold">
                  <Zap className="w-4 h-4 text-red-600" /> Instant
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pointPackages.map((pkg, index) => (
            <div
              key={index}
              className={`flex flex-col h-full rounded-[3.5rem] p-1 border transition-all duration-500 ${pkg.highlight}`}
            >
              <div className="bg-zinc-950/40 backdrop-blur-sm rounded-[3.2rem] p-10 flex flex-col h-full border border-white/5 relative overflow-hidden group">
                <div className="flex justify-between items-start mb-12">
                  <div className={`p-4 rounded-2xl bg-zinc-900 border border-white/5 text-red-500 transition-transform group-hover:scale-110 duration-500`}>
                    {pkg.icon}
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-black text-white tracking-tight">{pkg.points}</div>
                    <div className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Credits</div>
                  </div>
                </div>

                <div className="mb-12 flex justify-center items-center relative py-6">
                  <div className="absolute inset-0 bg-red-600/10 blur-[100px] rounded-full group-hover:bg-red-600/20 transition-all duration-700"></div>
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-44 md:h-52 w-auto object-contain relative z-10 transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-auto">
                  <div className="mb-4 inline-block">
                    <span className="text-red-500 text-[10px] font-black uppercase tracking-[0.2em] bg-red-500/10 px-3 py-1 rounded-md border border-red-500/20">
                      {pkg.tier}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-white mb-4 tracking-tight group-hover:text-red-500 transition-colors">
                    {pkg.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-10 min-h-[60px]">
                    {pkg.description}
                  </p>

                  <div className="w-full h-16 bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-between px-6 transition-all group-hover:bg-red-600 group-hover:border-red-500 group-hover:shadow-[0_0_30px_rgba(220,38,38,0.3)]">
                    <span className="text-white text-[11px] font-black uppercase tracking-[0.2em] group-hover:translate-x-1 transition-transform">
                      Initialize Settlement
                    </span>
                    <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PointsTopUpSection;