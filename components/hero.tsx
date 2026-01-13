'use client';
import React from 'react';
import { QrCode, MapPin, ShieldCheck, Database, ArrowRight, Activity } from 'lucide-react';

const HeroSection = () => {
  const trendingBooks = [
    { id: 1, image: 'https://images.unsplash.com/photo-1543005187-9ef012ad46f4?q=80&w=800&auto=format&fit=crop', title: 'The Great Gatsby' },
    { id: 2, image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop', title: 'Atomic Habits' },
    { id: 3, image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=800&auto=format&fit=crop', title: 'Sapiens' },
    { id: 4, image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=800&auto=format&fit=crop', title: '1984' },
    { id: 5, image: 'https://images.unsplash.com/photo-1614543549304-9b2fd241fb7c?q=80&w=800&auto=format&fit=crop', title: 'Silent Patient' },
    { id: 6, image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop', title: 'The Alchemist' },
    { id: 7, image: 'https://images.unsplash.com/photo-1533512930330-4ac257c86793?q=80&w=800&auto=format&fit=crop', title: 'Dune' },
    { id: 8, image: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=800&auto=format&fit=crop', title: 'Deep Work' },
    { id: 9, image: 'https://images.unsplash.com/photo-1531072955165-01441010046a?q=80&w=800&auto=format&fit=crop', title: 'The Hobbit' },
    { id: 10, image: 'https://images.unsplash.com/photo-1474932430478-3a7fb9082db0?q=80&w=800&auto=format&fit=crop', title: 'Steve Jobs' },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-40 overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #333 1px, transparent 0)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="relative z-10 flex flex-col items-center w-full px-6">
        
        <div className="flex items-center gap-3 mb-10 animate-fade-in bg-zinc-900/80 backdrop-blur-md border border-white/10 rounded-full px-5 py-2.5 shadow-2xl">
          <div className="flex -space-x-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-[#0a0a0a] overflow-hidden">
                 <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover grayscale" />
              </div>
            ))}
          </div>
          <div className="flex flex-col">
            <span className="text-white text-[10px] font-black uppercase tracking-widest leading-none">Live Protocol</span>
            <span className="text-zinc-500 text-[9px] font-bold uppercase tracking-tighter">1,200+ Verified Assets Swapped</span>
          </div>
        </div>

        <div className="text-center max-w-6xl mx-auto mb-10">
          <h1 className="text-6xl md:text-[10rem] font-black text-white mb-8 leading-[0.75] tracking-tighter uppercase italic">
            Swap Physical Books.<br />
            <span className="bg-gradient-to-r from-red-500 via-red-600 to-orange-600 bg-clip-text text-transparent">
              Build Living Histories.
            </span>
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-base md:text-2xl leading-relaxed font-medium">
            The premier exchange protocol where every book carries a <strong>Digital Identity</strong>. 
            Track journeys via QR nodes, earn liquidity points, and secure the library of the future.
          </p>
        </div>

        <div className="flex flex-col items-center gap-12 w-full max-w-5xl">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-4 bg-zinc-900/60 border border-white/5 rounded-3xl px-8 py-5 backdrop-blur-xl group">
              <div className="p-3 bg-red-600/10 rounded-2xl border border-red-600/20 group-hover:bg-red-600 transition-colors duration-500">
                <QrCode className="w-6 h-6 text-red-500 group-hover:text-white" strokeWidth={2} />
              </div>
              <div className="flex flex-col">
                <span className="text-white text-[12px] font-black uppercase tracking-[0.2em] mb-1">QR Registry</span>
                <span className="text-zinc-500 text-[10px] font-bold uppercase">Asset Verified</span>
              </div>
            </div>

            <button className="group flex items-center gap-4 bg-red-600 text-white px-12 py-6 rounded-3xl shadow-[0_0_40px_rgba(220,38,38,0.3)] hover:scale-105 transition-all duration-500">
              <span className="text-[12px] font-black uppercase tracking-[0.3em]">Initialize Exchange</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-12 text-[10px] font-black text-zinc-600 uppercase tracking-[0.5em]">
            <div className="flex items-center gap-3"><ShieldCheck className="w-4 h-4 text-red-600" /> AI VALUATION</div>
            <div className="flex items-center gap-3"><Database className="w-4 h-4 text-red-600" /> IMMUTABLE SWAPS</div>
            <div className="flex items-center gap-3"><Activity className="w-4 h-4 text-red-600" /> REAL-TIME LEDGER</div>
          </div>
        </div>
      </div>

      <div className="relative w-full mt-32 perspective-2000">
        <div className="absolute left-0 inset-y-0 w-32 md:w-80 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-32 md:w-80 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

        <div className="flex gap-10 animate-scroll-infinite py-10 w-[200%]">
          {[...trendingBooks, ...trendingBooks].map((book, idx) => (
            <div
              key={`${book.id}-${idx}`}
              className="flex-shrink-0 w-64 md:w-80 h-96 md:h-[500px] rounded-[3rem] shadow-2xl transition-all duration-700 pointer-events-none relative overflow-hidden group border border-white/5"
              style={{ transform: 'rotateY(-25deg) rotateX(5deg)', transformStyle: 'preserve-3d' }}
            >
              <img src={book.image} alt={book.title} className="absolute inset-0 w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
              <div className="relative w-full h-full p-10 flex flex-col justify-between items-start">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20">
                    <QrCode className="w-6 h-6 text-white" />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-red-500 uppercase tracking-[0.3em]">Verified Asset</span>
                  <div className="text-white font-black text-3xl md:text-5xl leading-none tracking-tighter uppercase italic">{book.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-infinite {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-infinite {
          animation: scroll-infinite 50s linear infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s cubic-bezier(0.23, 1, 0.32, 1);
        }
      `}</style>
    </section>
  );
};

export default HeroSection;