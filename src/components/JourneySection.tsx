import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { JourneyPortals3D, journeyChapters } from './3d/JourneyPortals';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

// Connect each chapter with relevant photo or thematic texture
const chapterImages: Record<number, string | null> = {
  0: null, // The Beginning (Cosmic Birth 3D)
  1: '/assets/umar-industrial.jpg', // Education & Mechanical Engineering (Real Industrial Floor)
  2: '/assets/umar-railway.jpg', // Trials, Crossroads & Resilience (Railway Tracks)
  3: '/assets/reshma-portrait.jpg', // Sacred Memorial (Reshma)
  4: '/assets/umar-formal.jpg', // Working in Bangalore & Supporting Family (Formal Professional)
  5: '/assets/umar-mountains.jpg', // The Unwritten Future (Mountain Summit)
};

export const JourneySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activeChapter = journeyChapters[activeIndex];
  const activePhoto = chapterImages[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? journeyChapters.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === journeyChapters.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="journey" className="relative py-28 sm:py-36 overflow-hidden bg-[#250710]">
      {/* Background visual reference: Burgundy Cosmos */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-45 mix-blend-screen pointer-events-none"
        style={{ backgroundImage: `url('/assets/burgundy-cosmos.png')` }}
      />
      {/* Satin ribbons background texture accents */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url('/assets/burgundy-bows.png')` }}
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
              Section 03
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.2em] gold-gradient-text uppercase"
          >
            EVERY CHAPTER HAS A STORY.
          </motion.h2>
          <div className="w-20 h-[1px] bg-[#D7B77B] mx-auto mt-4" />
          <p className="font-serif italic text-base sm:text-lg text-[#F4EEE5]/80 mt-4">
            Six floating spatial portals through pivotal moments, trials, and forward momentum.
          </p>
        </div>

        {/* Portal Carousel & 3D Interactive Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 3D Portal Canvas / Photo Window */}
          <div className="lg:col-span-6 h-[400px] sm:h-[480px] rounded-3xl glass-panel relative border border-[#D7B77B]/30 overflow-hidden shadow-2xl flex items-center justify-center">
            {/* 3D Interactive Scene */}
            <div className="absolute inset-0 z-0">
              <Canvas camera={{ position: [0, 0, 5], fov: 46 }} dpr={[1, 1.5]}>
                <ambientLight intensity={0.5} color="#5A102A" />
                <pointLight position={[5, 5, 5]} intensity={2.5} color="#E9D6AE" />
                <JourneyPortals3D activeIndex={activeIndex} />
              </Canvas>
            </div>

            {/* If chapter has associated photo, show glass inset floating frame */}
            <AnimatePresence mode="wait">
              {activePhoto && (
                <motion.div
                  key={activePhoto}
                  initial={{ opacity: 0, scale: 0.85, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="absolute bottom-6 right-6 z-10 w-28 h-36 sm:w-36 sm:h-48 rounded-2xl glass-panel-gold p-1 border border-[#D7B77B]/60 shadow-2xl overflow-hidden pointer-events-none"
                >
                  <img
                    src={activePhoto}
                    alt={activeChapter.title}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#250710]/80 via-transparent to-transparent" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* In-canvas chapter watermark */}
            <div className="absolute top-6 left-6 font-cinzel text-xs tracking-[0.3em] text-[#D7B77B]/80 uppercase z-10 pointer-events-none">
              Spatial Portal {activeIndex + 1} / {journeyChapters.length}
            </div>
          </div>

          {/* Chapter Editorial Detail */}
          <div className="lg:col-span-6 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.chapter}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="glass-panel-ivory p-8 sm:p-10 rounded-3xl border border-[#D7B77B]/40 relative"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-cinzel text-xs tracking-[0.3em] text-[#D7B77B] uppercase font-semibold">
                    {activeChapter.chapter}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-[#D7B77B]/40 flex items-center justify-center font-cinzel text-xs text-[#E9D6AE]">
                    {activeChapter.iconSymbol}
                  </span>
                </div>

                <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#FFFDF9] tracking-[0.15em] uppercase mb-2">
                  {activeChapter.title}
                </h3>

                <span className="inline-block px-3 py-1 rounded-full text-xs font-cinzel tracking-wider bg-[#430C1D] text-[#E9D6AE] mb-5 border border-[#D7B77B]/30">
                  {activeChapter.dateOrSubtitle}
                </span>

                <p className="font-serif italic text-base sm:text-lg text-[#F4EEE5]/95 leading-relaxed">
                  "{activeChapter.description}"
                </p>

                {/* Navigation controls within card */}
                <div className="flex items-center justify-between pt-8 mt-6 border-t border-[#D7B77B]/20">
                  <button
                    onClick={handlePrev}
                    className="flex items-center space-x-2 px-4 py-2 rounded-full glass-panel border border-[#D7B77B]/30 text-xs font-cinzel tracking-wider text-[#F4EEE5] hover:text-[#D7B77B] hover:border-[#D7B77B] transition-colors"
                  >
                    <FiChevronLeft className="w-4 h-4" />
                    <span>PREVIOUS</span>
                  </button>

                  {/* Chapter Dots */}
                  <div className="flex space-x-1.5">
                    {journeyChapters.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          activeIndex === idx
                            ? 'w-6 bg-[#D7B77B]'
                            : 'w-2 bg-[#D7B77B]/30 hover:bg-[#D7B77B]/60'
                        }`}
                        aria-label={`Jump to chapter ${idx + 1}`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={handleNext}
                    className="flex items-center space-x-2 px-4 py-2 rounded-full glass-panel border border-[#D7B77B]/30 text-xs font-cinzel tracking-wider text-[#F4EEE5] hover:text-[#D7B77B] hover:border-[#D7B77B] transition-colors"
                  >
                    <span>NEXT</span>
                    <FiChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick Portal Switcher Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {journeyChapters.map((ch, idx) => (
                <button
                  key={ch.chapter}
                  onClick={() => setActiveIndex(idx)}
                  className={`p-3 rounded-2xl text-left border transition-all duration-300 ${
                    activeIndex === idx
                      ? 'bg-[#D7B77B] text-[#250710] font-bold border-[#D7B77B]'
                      : 'glass-panel text-[#F4EEE5]/80 border-white/10 hover:border-[#D7B77B]/40'
                  }`}
                >
                  <span className="block text-[10px] font-cinzel tracking-wider uppercase opacity-75">
                    {ch.chapter}
                  </span>
                  <span className="block text-xs font-cinzel font-semibold truncate">
                    {ch.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
