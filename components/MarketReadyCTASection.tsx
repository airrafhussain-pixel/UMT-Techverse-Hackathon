'use client';
import React from 'react';
import { PlusCircle, QrCode, ArrowRight, ShieldCheck, Database } from 'lucide-react';

const ListBookCTA = () => {
  return (
    <section className="relative bg-white py-24 md:py-32 overflow-hidden rounded-t-[40px] md:rounded-t-[80px] -mt-12 z-30">
      <div className="max-w-6xl mx-auto px-6 text-center">
        
        <div className="inline-flex items-center justify-center mb-10">
          <div className="bg-red-50 border border-red-100 px-6 py-3 rounded-2xl flex items-center gap-3">
            <PlusCircle className="w-5 h-5 text-red-600" />
            <span className="text-red-600 text-xs font-black uppercase tracking-widest">
              Listing Incentive: Instant Point Credit
            </span>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-5xl md:text-8xl font-black text-black mb-4 leading-[0.85] tracking-tighter">
            Turn your shelf into<br />
            <span className="text-red-600">a living timeline.</span>
          </h2>
        </div>

        <p className="text-zinc-500 text-lg md:text-2xl max-w-3xl mx-auto mb-16 leading-relaxed font-medium">
          Ready to pass on a story? Every book you list receives a permanent <strong>QR Identity</strong>. 
          Earn points instantly based on our fairness logic and watch your book's journey unfold across the world.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <div className="w-full md:w-auto flex items-center gap-4 bg-zinc-950 text-white px-10 py-6 rounded-[2rem] shadow-2xl transition-transform cursor-default border border-white/5">
            <div className="bg-red-600 rounded-xl p-3 shadow-lg shadow-red-600/20">
              <QrCode className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-500 mb-1">Step 01</p>
              <span className="text-xl font-black tracking-tight">Generate QR ID</span>
            </div>
          </div>

          <div className="hidden md:block">
            <ArrowRight className="w-6 h-6 text-zinc-200" />
          </div>

          <div className="w-full md:w-auto flex items-center gap-4 bg-zinc-50 text-zinc-900 px-10 py-6 rounded-[2rem] border border-zinc-200 cursor-default">
            <div className="bg-zinc-900 rounded-xl p-3">
              <Database className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-1">Step 02</p>
              <span className="text-xl font-black tracking-tight">Earn Swap Points</span>
            </div>
          </div>
        </div>
        
        <div className="mt-20 flex flex-col items-center gap-6">
          <div className="h-px w-24 bg-zinc-100"></div>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-2 text-zinc-400 text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-red-600" />
              AI Abuse Detection
            </div>
            <div className="flex items-center gap-2 text-zinc-400 text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-red-600" />
              Fair Exchange Logic
            </div>
            <div className="flex items-center gap-2 text-zinc-400 text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-red-600" />
              Data Preservation
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ListBookCTA;