'use client';
import React from 'react';
import { QrCode, MapPin, BrainCircuit, Users, History, ShieldAlert } from 'lucide-react';

const EcosystemDiagram = () => {
  const inputs = [
    { icon: <BrainCircuit className="w-5 h-5 md:w-6 md:h-6" />, title: "AI Valuation", subtitle: "Condition Logic" },
    { icon: <MapPin className="w-5 h-5 md:w-6 md:h-6" />, title: "Stall Points", subtitle: "Physical Hubs" },
    { icon: <QrCode className="w-5 h-5 md:w-6 md:h-6" />, title: "Digital ID", subtitle: "Unique DNA" },
    { icon: <History className="w-5 h-5 md:w-6 md:h-6" />, title: "History", subtitle: "Living Timeline" },
    { icon: <Users className="w-5 h-5 md:w-6 md:h-6" />, title: "Community", subtitle: "Safe Forums" },
    { icon: <ShieldAlert className="w-5 h-5 md:w-6 md:h-6" />, title: "Fair Play", subtitle: "Anti-Farming" }
  ];

  return (
    <section className="relative w-full bg-[#0a0a0a] py-24 px-6 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-block bg-zinc-900 border border-red-500/30 text-red-500 text-[10px] uppercase tracking-[0.3em] font-bold px-5 py-2 rounded-full mb-8">
            Engineering The Future of Reading
          </div>
          <h2 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-none">
            One Physical Book.<br />
            <span className="text-red-600">Infinite Identities.</span>
          </h2>
          <p className="text-zinc-500 text-base md:text-xl max-w-2xl mx-auto leading-relaxed">
            Our proprietary engine merges physical assets with an AI-driven point system. 
            Every exchange is validated, and every journey is preserved forever.
          </p>
        </div>

        <div className="relative flex flex-col items-center">
          <div className="grid grid-cols-3 lg:flex lg:justify-center items-start gap-4 md:gap-8 lg:gap-12 mb-12 relative z-10 w-full">
            {inputs.map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="mb-4">
                  <div className="text-[9px] md:text-[10px] font-black text-white uppercase tracking-tighter">{item.title}</div>
                  <div className="text-red-600 text-[8px] md:text-[9px] uppercase font-bold">{item.subtitle}</div>
                </div>
                <div className="w-12 h-12 md:w-16 md:h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-red-600 shadow-2xl shadow-red-600/5">
                  {item.icon}
                </div>
              </div>
            ))}
          </div>

          <div className="relative w-full max-w-5xl h-32 md:h-48 hidden sm:block">
            <svg viewBox="0 0 800 200" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              {[50, 180, 310, 440, 570, 700].map((start, i) => (
                <React.Fragment key={i}>
                  <path 
                    d={`M${start} 0 Q${start} ${80 + (i % 3) * 20}, 400 200`} 
                    stroke="rgba(220, 38, 38, 0.15)" 
                    strokeWidth="1" fill="transparent" 
                  />
                  <path 
                    d={`M${start} 0 Q${start} ${80 + (i % 3) * 20}, 400 200`} 
                    stroke="rgb(220, 38, 38)" 
                    strokeWidth="1.5" fill="transparent"
                    strokeDasharray="30 150"
                    pathLength="100"
                    className="animate-dash"
                    style={{ animationDelay: `${i * 0.5}s` }}
                  />
                </React.Fragment>
              ))}
            </svg>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-red-600 rounded-full blur-[2px] animate-pulse"></div>
          </div>

          <div className="mt-12 md:mt-20 w-full max-w-5xl">
            <div className="bg-zinc-900/40 border border-white/5 backdrop-blur-sm p-8 md:p-16 rounded-[2.5rem] md:rounded-[4rem] flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 blur-[100px] rounded-full"></div>
              
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
                <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-red-600/20">
                  <ShieldAlert className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-2xl md:text-3xl font-black text-white mb-4 tracking-tighter">Verified Assets.</h4>
                <p className="text-zinc-500 text-sm md:text-base max-w-xs leading-relaxed">
                  Every book is vetted through our <span className="text-white">Anti-Farming Logic</span> to ensure a 100% fair exchange economy.
                </p>
              </div>

              <div className="relative order-1 lg:order-2">
                <div className="absolute inset-0 bg-red-600 blur-[60px] opacity-20 animate-pulse"></div>
                <img 
                  src="https://framerusercontent.com/images/VsHPzmHuTTlUkpfwj1CVWhSkA0.png?width=1500&height=1125"
                  alt="Digital Identity Book"
                  className="w-56 md:w-80 h-auto relative z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                />
              </div>

              <div className="flex flex-col items-center lg:items-end text-center lg:text-right order-3">
                <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center mb-6 border border-white/5">
                  <History className="w-6 h-6 text-red-600" />
                </div>
                <h4 className="text-2xl md:text-3xl font-black text-white mb-4 tracking-tighter">Graceful Tech.</h4>
                <p className="text-zinc-500 text-sm md:text-base max-w-xs leading-relaxed">
                  Built on <span className="text-white">Resilient Architecture</span> that preserves data even if accounts are archived.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes dash {
          0% { stroke-dashoffset: 180; }
          100% { stroke-dashoffset: 0; }
        }
        .animate-dash {
          animation: dash 6s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default EcosystemDiagram;