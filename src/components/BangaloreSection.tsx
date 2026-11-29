import React from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { BangaloreSkyline } from './3d/BangaloreSkyline';
import { FiBriefcase, FiCompass, FiTarget } from 'react-icons/fi';

export const BangaloreSection: React.FC = () => {
  return (
    <section id="bangalore" className="relative py-28 sm:py-36 overflow-hidden bg-[#250710]">
      {/* Background visual reference: Burgundy Cosmos Twilight */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35 mix-blend-color-dodge pointer-events-none"
        style={{ backgroundImage: `url('/assets/burgundy-cosmos.png')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#250710] via-transparent to-[#250710] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[#D7B77B]/40 bg-[#430C1D]/40 mb-4"
          >
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#D7B77B] uppercase">
              Section 05
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.2em] gold-gradient-text uppercase"
          >
            A NEW CHAPTER IN A NEW CITY.
          </motion.h2>
          <div className="w-20 h-[1px] bg-[#D7B77B] mx-auto mt-4" />
        </div>

        {/* 3D Skyline Showcase with Editorial Narrative */}
        <div className="relative rounded-3xl glass-panel border border-[#D7B77B]/35 overflow-hidden shadow-2xl">
          {/* 3D Canvas Environment */}
          <div className="h-[440px] sm:h-[520px] w-full relative">
            <Canvas camera={{ position: [0, 1.2, 6], fov: 50 }} dpr={[1, 1.5]}>
              <BangaloreSkyline />
            </Canvas>

            {/* Subtle Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#250710] via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#250710]/80 via-transparent to-[#250710]/80 pointer-events-none" />

            {/* Overlaid Editorial Content in Lower Portion */}
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-12 sm:right-12 z-10 flex flex-col md:flex-row items-end justify-between gap-6 pointer-events-none">
              <div className="max-w-xl pointer-events-auto glass-panel p-6 sm:p-8 rounded-2xl border border-[#D7B77B]/30 backdrop-blur-xl">
                <span className="text-[10px] font-cinzel tracking-[0.3em] text-[#D7B77B] uppercase block mb-2">
                  Silicon Valley of India — Present Chapter
                </span>
                <p className="font-serif italic text-lg sm:text-xl text-[#FFFDF9] leading-relaxed">
                  "Bangalore is part of his present journey. A place of work, responsibility, experiences and new possibilities."
                </p>
                <div className="flex items-center space-x-6 pt-4 mt-4 border-t border-[#D7B77B]/20 text-xs font-cinzel tracking-wider text-[#E9D6AE]">
                  <div className="flex items-center space-x-2">
                    <FiBriefcase className="w-3.5 h-3.5 text-[#D7B77B]" />
                    <span>Professional Dedication</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FiCompass className="w-3.5 h-3.5 text-[#D7B77B]" />
                    <span>Independent Horizons</span>
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex flex-col items-end text-right pointer-events-auto">
                <div className="glass-panel px-5 py-3 rounded-full border border-[#D7B77B]/30">
                  <span className="font-cinzel text-xs tracking-[0.25em] text-[#E9D6AE]">
                    BANGALORE, KARNATAKA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
