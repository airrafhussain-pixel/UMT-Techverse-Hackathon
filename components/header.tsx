'use client';
import React, { useState } from 'react';
import { BookOpen, Menu, X, ArrowRight } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'How it Works', href: '#how-it-works' },
    { name: 'AI Ecosystem', href: '#logic' },
    { name: 'Timeline', href: '#timeline' },
    { name: 'FAQs', href: '#faqs' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const elem = document.getElementById(targetId);
    
    if (elem) {
      const offset = 80; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elemRect = elem.getBoundingClientRect().top;
      const elemPosition = elemRect - bodyRect;
      const offsetPosition = elemPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      setIsOpen(false);
    }
  };

  return (
    <nav className="w-full fixed top-0 left-0 z-[100] flex justify-center">
      <div className="hidden lg:flex justify-between items-center w-full max-w-7xl h-20 bg-zinc-950/80 backdrop-blur-xl border-x border-b border-white/5 rounded-b-3xl px-8 shadow-2xl">
        
        <div className="flex items-center gap-3">
          <div className="bg-red-600 p-2 rounded-xl">
            <BookOpen className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-white text-lg font-black tracking-tighter uppercase">
            BooksExchange
          </span>
        </div>

        <div className="flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="font-bold text-[11px] uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors duration-300 no-underline cursor-pointer"
            >
              {link.name}
            </a>
          ))}

          <button
            onClick={(e) => handleScroll(e as any, '#signup')}
            className="group flex items-center gap-2 bg-red-600 text-white font-black text-[10px] uppercase tracking-[0.2em] px-8 py-3.5 rounded-2xl hover:bg-white hover:text-black transition-all duration-500 shadow-xl active:scale-95"
          >
            Join Now
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      <div className="lg:hidden flex justify-between items-center w-full h-16 bg-zinc-950/95 backdrop-blur-lg border-b border-white/10 rounded-b-2xl px-5 shadow-2xl relative">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-red-600" />
          <span className="text-white font-black uppercase text-xs tracking-tighter">BooksExchange</span>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-zinc-400 hover:text-white transition-colors">
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className={`absolute top-16 left-0 right-0 bg-zinc-950 border-b border-white/10 shadow-3xl overflow-hidden transition-all duration-500 z-50 ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"}`}>
          <div className="flex flex-col p-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-left px-6 py-5 text-zinc-400 font-bold uppercase tracking-widest text-[10px] rounded-2xl hover:bg-zinc-900 hover:text-white border-b border-white/5 last:border-0 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={(e) => handleScroll(e as any, '#signup')}
              className="mt-4 w-full bg-red-600 text-white py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] flex justify-center items-center gap-2"
            >
              Get Started
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;