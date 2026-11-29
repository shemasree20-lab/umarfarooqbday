import React from 'react';
import { motion } from 'framer-motion';

export const QuietPresenceSection: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-[#250710]/95">
      {/* Visual reference: Subtle burgundy bows overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url('/assets/burgundy-bows-bg.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#250710] via-transparent to-[#250710] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0 }}
          className="glass-panel p-8 sm:p-14 rounded-3xl border border-[#D7B77B]/40 relative overflow-hidden shadow-2xl"
        >
          {/* Subtle champagne corner accents */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-[#D7B77B]/40" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-[#D7B77B]/40" />
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-[#D7B77B]/40" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-[#D7B77B]/40" />

          {/* Holding Hands Photo Cameo in Warm Glass Oval */}
          <div className="flex justify-center mb-6">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full p-1 bg-gradient-to-tr from-[#D7B77B] via-[#FFFDF9]/60 to-[#5A102A] shadow-2xl relative overflow-hidden group">
              <img
                src="/assets/quiet-presence-hands.jpg"
                alt="A Quiet Presence"
                className="w-full h-full object-cover object-center rounded-full filter brightness-95 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#250710]/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D7B77B] to-transparent mx-auto mb-6" />

          {/* The Exact Anonymous Passage */}
          <p className="font-serif italic text-base sm:text-2xl text-[#F4EEE5]/95 leading-relaxed font-light max-w-2xl mx-auto">
            “Sometimes, in the middle of life's difficult chapters, a quiet presence makes the journey feel a little less lonely. Some connections do not need explanations. Their meaning is simply felt.”
          </p>

          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D7B77B] to-transparent mx-auto mt-6" />

          <div className="pt-4 flex items-center justify-center space-x-2 text-xs font-cinzel text-[#E9D6AE]/80 tracking-widest uppercase">
            <span>A Quiet Sanctuary</span>
            <span>•</span>
            <span>Felt Beyond Words</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
