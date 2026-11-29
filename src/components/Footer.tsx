import React from 'react';
import { FiArrowUp, FiHeart } from 'react-icons/fi';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-14 overflow-hidden bg-[#250710] border-t border-[#D7B77B]/20 text-[#F4EEE5]">
      {/* Visual reference: subtle marble gold overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-luminosity pointer-events-none"
        style={{ backgroundImage: `url('/assets/marble-gold.png')` }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div className="space-y-1">
          <span className="font-cinzel text-sm tracking-[0.25em] text-[#FFFDF9] font-bold block">
            UMAR FAROOQ
          </span>
          <span className="font-cinzel text-xs tracking-[0.2em] text-[#D7B77B] block">
            A STORY WRITTEN IN TIME. • 30 NOVEMBER 2004
          </span>
        </div>

        {/* Real Signature In Footer */}
        <div className="flex flex-col items-center">
          <img
            src="/assets/umar-signature-gold.png"
            alt="Umar Farooq Signature"
            className="h-10 sm:h-12 w-auto object-contain filter drop-shadow-[0_0_8px_rgba(215,183,123,0.5)] opacity-85"
          />
          <div className="flex items-center space-x-2 text-[11px] font-serif italic text-[#F4EEE5]/70 mt-1">
            <span>Crafted with heartfelt respect & eternal blessings</span>
            <FiHeart className="w-3 h-3 text-[#D7B77B]" />
          </div>
        </div>

        <button
          onClick={scrollToTop}
          className="flex items-center space-x-2 px-4 py-2 rounded-full glass-panel border border-[#D7B77B]/30 text-xs font-cinzel tracking-wider text-[#E9D6AE] hover:text-[#FFFDF9] hover:border-[#D7B77B] transition-colors"
        >
          <span>TOP</span>
          <FiArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
