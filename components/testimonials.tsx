'use client';
import React from 'react';
import { History, MapPin, BookOpen, Globe } from 'lucide-react';

const BookJourneysSection = () => {
  const bookJourneys = [
    {
      id: 1,
      bookTitle: "The Great Gatsby",
      note: "Passed it on at the City Library stall. Added a small travel log inside!",
      history: "3 Readers • 2 Cities",
      reader: "Sarah K.",
      location: "New York, USA",
      avatar: "SK",
      duration: "12 Days"
    },
    {
      id: 2,
      bookTitle: "Atomic Habits",
      note: "Added a bookmark for the next reader on the chapter about 1% gains.",
      history: "5 Readers • 4 Cities",
      reader: "Liam M.",
      location: "London, UK",
      avatar: "LM",
      duration: "20 Days"
    },
    {
      id: 3,
      bookTitle: "Sapiens",
      note: "Mind-blowing journey. I've added a few margin notes in pencil for the next mind.",
      history: "2 Readers • 1 City",
      reader: "Chen W.",
      location: "Singapore",
      avatar: "CW",
      duration: "30 Days"
    },
    {
      id: 4,
      bookTitle: "The Alchemist",
      note: "Found this in a local cafe stall. Scanned and added my interpretation of the omen!",
      history: "8 Readers • 5 Cities",
      reader: "Elena R.",
      location: "Madrid, Spain",
      avatar: "ER",
      duration: "15 Days"
    }
  ];

  return (
    <section className="relative py-28 overflow-hidden bg-[#0a0a0a]">
      <style jsx>{`
        @keyframes testimonials-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-testimonials-scroll {
          animation: testimonials-scroll 45s linear infinite;
          display: flex;
          gap: 1.5rem;
          width: max-content;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-zinc-900 border border-white/5 px-4 py-2 rounded-full mb-6">
            <Globe className="w-4 h-4 text-red-500" />
            <span className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em]">
              Global Reading Circles
            </span>
          </div>
          <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.85] mb-6">
            The Living <br /><span className="text-red-600">Timeline.</span>
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Every physical book carries a permanent digital soul. Track the journey, the cities, and the handwritten legacies.
          </p>
        </div>

        {/* GRADIANT REMOVAL: 
            The following div has no absolute children and no background overlays.
            The cards will now be 100% visible from the moment they enter the screen.
        */}
        <div className="animate-testimonials-scroll hover:pause-animation">
          {[...bookJourneys, ...bookJourneys].map((journey, index) => (
            <div
              key={`${journey.id}-${index}`}
              className="flex-shrink-0 w-[320px] md:w-[420px] bg-zinc-900/30 border border-white/5 rounded-[2.5rem] p-8 md:p-10 transition-all duration-500"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="bg-red-600/10 p-3 rounded-2xl">
                  <BookOpen className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Read duration</span>
                  <span className="text-white text-xs font-bold">{journey.duration}</span>
                </div>
              </div>

              <h3 className="text-2xl font-black text-white mb-2 tracking-tight uppercase italic">
                {journey.bookTitle}
              </h3>
              
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-green-500/10 text-green-500 text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md border border-green-500/20">
                  {journey.history}
                </div>
              </div>

              <p className="text-zinc-400 text-sm md:text-base leading-relaxed italic mb-10">
                "{journey.note}"
              </p>

              <div className="flex items-center gap-4 pt-8 border-t border-white/5">
                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-white font-black text-sm border border-white/5 uppercase">
                  {journey.avatar}
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-sm tracking-tight">{journey.reader}</span>
                  <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">
                    <MapPin className="w-3 h-3 text-red-600" />
                    {journey.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
           <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.4em]">
              History data is permanent and verified by QR identity
           </p>
        </div>
      </div>
    </section>
  );
};

export default BookJourneysSection;