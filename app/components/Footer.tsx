import Link from 'next/link';
import React from 'react';
import { Instagram, Facebook, Youtube, Music, Linkedin, BookOpen } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerData = {
    explore: [
      'Browse Books',
      'Exchange Points Map', 
      'Trending Titles',
      'Active Discussions',
      'Community Forums'
    ],
    account: [
      'My Points Wallet', 
      'List a New Book',
      'Exchange History',
      'Anonymous Profile'
    ],
    legal: [
      'Terms of Exchange',
      'Privacy Policy', 
      'Ethics & Abuse Policy',
      'Cookie Settings'
    ],
    support: [
      'Help Center',
      'Point Valuation Guide',
      'QR Identity Support',
      'Contact Community Leads'
    ],
  };

  const socialMedia = [
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
    { icon: Music, label: 'TikTok', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
  ];

  return (
    <footer className="bg-[#0a0a0a] text-white py-16 border-t border-zinc-900">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          <div className="lg:w-64 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-600/20">
                <BookOpen className="text-white w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold tracking-tighter text-white whitespace-nowrap uppercase">
                BooksExchange
              </h1>
            </div>
            <p className="mt-6 text-gray-500 text-sm leading-relaxed max-w-xs">
              Giving physical books a living digital timeline. Swap points, track journeys, and connect with readers worldwide.
            </p>
          </div>

          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-24 gap-y-12">
              
              <div>
                <h3 className="text-white font-bold mb-6 text-[16px] uppercase tracking-widest">Explore</h3>
                <ul className="space-y-4">
                  {footerData.explore.map((item, index) => (
                    <li key={index}>
                      <Link 
                        href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                        className="text-gray-400 hover:text-red-600 text-[15px] transition-colors duration-200 block whitespace-nowrap"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-white font-bold mb-6 text-[16px] uppercase tracking-widest">My Platform</h3>
                <ul className="space-y-4">
                  {footerData.account.map((item, index) => (
                    <li key={index}>
                      <Link 
                        href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                        className="text-gray-400 hover:text-red-600 text-[15px] transition-colors duration-200 block whitespace-nowrap"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-white font-bold mb-6 text-[16px] uppercase tracking-widest">Legal</h3>
                <ul className="space-y-4">
                  {footerData.legal.map((item, index) => (
                    <li key={index}>
                      <Link 
                        href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                        className="text-gray-400 hover:text-red-600 text-[15px] transition-colors duration-200 block whitespace-nowrap"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-white font-bold mb-6 text-[16px] uppercase tracking-widest">Socials</h3>
                <div className="flex flex-wrap gap-4">
                  {socialMedia.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center hover:border-red-600 hover:bg-red-600/10 transition-all duration-300 group"
                      aria-label={social.label}
                    >
                      <social.icon className="w-[18px] h-[18px] text-gray-400 group-hover:text-red-600 transition-colors" />
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs font-medium uppercase tracking-[0.2em]">
            ©{currentYear} BooksExchange Ecosystem • Built for the Community
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
            <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">
              AI Abuse Detection Active
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;