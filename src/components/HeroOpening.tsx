import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { CosmicStars } from './3d/CosmicStars';
import { FallingHearts } from './3d/FallingHearts';
import { GlassHeartCenterpiece } from './3d/GlassHeartCenterpiece';
import { motion, AnimatePresence } from 'framer-motion';
import { soundscape } from '../utils/audio';

interface HeroOpeningProps {
  onOpenStory: () => void;
}

export const HeroOpening: React.FC<HeroOpeningProps> = ({ onOpenStory }) => {
  const [isOpening, setIsOpening] = useState<boolean>(false);
  const [hasUnfolded, setHasUnfolded] = useState<boolean>(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Play soothing ambient audio
    soundscape.play();

    // Trigger ribbon unfold and champagne light expansion
    setTimeout(() => {
      setHasUnfolded(true);
    }, 900);

    // Smooth transition to next section
    setTimeout(() => {
      onOpenStory();
    }, 2100);
  };

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Visual reference background foundation */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-screen pointer-events-none transition-transform duration-1000 scale-105"
        style={{ backgroundImage: `url('/assets/burgundy-cosmos.png')` }}
      />

      {/* Decorative Satin Bows overlay reference texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url('/assets/burgundy-bows.png')` }}
      />

      {/* Vignette & Soft Gradient Masks */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#250710] via-transparent to-[#250710]/80 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />

      {/* Genuine 3D Canvas Environment */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 48 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <CosmicStars count={420} />
          <FallingHearts count={24} />
          <GlassHeartCenterpiece isOpened={isOpening} />
        </Canvas>
      </div>

      {/* Foreground Luxury Editorial Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pointer-events-none mt-28 sm:mt-32">
        <AnimatePresence>
          {!hasUnfolded && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40, scale: 0.95 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Date & Monogram Ribbon */}
              <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full glass-panel border border-[#D7B77B]/40">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D7B77B] animate-ping" />
                <span className="font-cinzel text-xs tracking-[0.3em] text-[#E9D6AE] font-semibold">
                  30 NOVEMBER 2004
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D7B77B]" />
              </div>

              {/* Main Luxury Title */}
              <div className="space-y-2">
                <h1 className="font-cinzel text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.2em] gold-gradient-text uppercase drop-shadow-2xl">
                  UMAR FAROOQ
                </h1>
                <p className="font-cinzel text-sm sm:text-base tracking-[0.4em] text-[#E9D6AE]/90 uppercase font-light">
                  A STORY WRITTEN IN TIME.
                </p>
              </div>

              {/* Philosophical Quote */}
              <div className="max-w-xl mx-auto pt-2">
                <p className="font-serif italic text-lg sm:text-xl text-[#F4EEE5]/90 leading-relaxed font-light drop-shadow">
                  “Every life has a story. This one deserves to be remembered.”
                </p>
                <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D7B77B] to-transparent mx-auto mt-4" />
              </div>

              {/* Interactive Experience Unlocking Button */}
              <div className="pt-6 pointer-events-auto">
                <button
                  onClick={handleOpenClick}
                  disabled={isOpening}
                  className="group relative inline-flex items-center justify-center px-9 py-4 rounded-full font-cinzel text-xs tracking-[0.3em] uppercase text-[#250710] font-bold overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95 focus:outline-none shadow-glass-gold"
                >
                  {/* Button gold gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#D7B77B] via-[#FFFDF9] to-[#E9D6AE] transition-transform duration-500 group-hover:scale-110" />
                  
                  {/* Shimmer sweep */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-in-out" />

                  {/* Button Text & Icon */}
                  <span className="relative z-10 flex items-center space-x-3">
                    <span>{isOpening ? 'OPENING HIS STORY...' : 'OPEN HIS STORY'}</span>
                    <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Transitioning Champagne Glow overlay */}
        <AnimatePresence>
          {isOpening && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="fixed inset-0 pointer-events-none z-40 bg-radial-at-c from-[#E9D6AE]/25 via-[#5A102A]/20 to-[#250710]/40 backdrop-blur-[2px]"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 pointer-events-none flex flex-col items-center space-y-2 opacity-70">
        <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#D7B77B] uppercase">
          EXPLORE
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#D7B77B] to-transparent animate-pulse" />
      </div>
    </section>
  );
};
