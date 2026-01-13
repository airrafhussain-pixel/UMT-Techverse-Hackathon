'use client';
import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ShieldCheck, Users, HeartHandshake, Zap } from 'lucide-react';

const CommunityFAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does the AI Point Valuation work?",
      answer: "Our proprietary algorithm analyzes the book's rarity, market demand, and physical condition. Points are instantly credited to your digital identity once the physical exchange is verified at a local node.",
      icon: <Zap className="w-5 h-5 text-red-600" />
    },
    {
      question: "Is my identity really anonymous in forums?",
      answer: "Yes. Every physical book carries a unique Digital ID. When you join a debate or leave a tip, you are identified only by the 'Reader Number' associated with that specific book's journey, protecting your personal data.",
      icon: <Users className="w-5 h-5 text-red-600" />
    },
    {
      question: "What happens if a book is damaged during a swap?",
      answer: "Our 'Fair Exchange' logic includes a graceful failure system. If a book's condition deviates from its digital record, the AI recalibrates the point value, and our community guidelines ensure a fair resolution for both parties.",
      icon: <ShieldCheck className="w-5 h-5 text-red-600" />
    },
    {
      question: "Where can I find local exchange stalls?",
      answer: "The platform features a real-time 'Map Hub'. Simply scan your current location to see nearby physical drop-off points and the current inventory available at each node.",
      icon: <HeartHandshake className="w-5 h-5 text-red-600" />
    }
  ];

  return (
    <section className="relative w-full bg-white rounded-b-[40px] md:rounded-b-[80px] py-24 px-8 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <div className="lg:sticky lg:top-32">
            <div className="flex items-center gap-3 mb-8">
               <div className="bg-red-600 p-2.5 rounded-xl shadow-lg shadow-red-600/20">
                  <HelpCircle className="text-white w-6 h-6" />
               </div>
               <span className="text-zinc-400 font-bold uppercase tracking-[0.3em] text-[10px]">Knowledge Base</span>
            </div>
            
            <h2 className="text-5xl lg:text-7xl font-black text-gray-900 leading-[0.9] tracking-tighter mb-8">
              Got Questions? <br/> 
              <span className="text-red-600">We have answers.</span>
            </h2>
            
            <p className="text-zinc-500 text-lg md:text-xl leading-relaxed max-w-md">
              Everything you need to know about the BooksExchange ecosystem and our community-driven engineering logic.
            </p>

            <div className="mt-12 p-8 bg-zinc-50 rounded-[2.5rem] border border-zinc-100 hidden lg:block">
              <p className="text-sm text-zinc-400 font-medium mb-4 uppercase tracking-widest">Platform Integrity</p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-zinc-200 border-2 border-white" />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-900">Trusted by 12k+ Readers</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className={`group rounded-[2rem] border transition-all duration-500 overflow-hidden ${
                  openIndex === index 
                  ? 'bg-zinc-900 border-zinc-800 shadow-2xl' 
                  : 'bg-white border-zinc-100 hover:border-red-100'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full p-8 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className={`transition-colors duration-500 ${openIndex === index ? 'text-red-500' : 'text-zinc-400'}`}>
                      {faq.icon}
                    </div>
                    <span className={`text-lg font-bold tracking-tight transition-colors duration-500 ${
                      openIndex === index ? 'text-white' : 'text-gray-900'
                    }`}>
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-500 ${
                    openIndex === index ? 'rotate-180 text-red-500' : 'text-zinc-300'
                  }`} />
                </button>
                
                <div className={`transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-8 pb-8 ml-9 text-zinc-400 leading-relaxed text-base border-t border-zinc-800/50 pt-4">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CommunityFAQSection;