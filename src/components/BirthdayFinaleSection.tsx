import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { GiftBox3D } from './3d/GiftBox3D';
import { FallingHearts } from './3d/FallingHearts';
import { soundscape } from '../utils/audio';
import confetti from 'canvas-confetti';
import { FiGift, FiRotateCcw, FiStar, FiHeart } from 'react-icons/fi';

export const BirthdayFinaleSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [revealed, setRevealed] = useState<boolean>(false);

  const handleOpenGift = () => {
    if (isOpen) return;
    setIsOpen(true);

    // Audio chime & celebration sound
    soundscape.playCelebrationChime();

    // Trigger elegant champagne & rose confetti
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#D7B77B', '#E9D6AE', '#5A102A', '#FFFDF9', '#B88991'],
      disableForReducedMotion: true,
    });

    // Reveal final typography
    setTimeout(() => {
      setRevealed(true);
    }, 1100);
  };

  const handleReplay = () => {
    setRevealed(false);
    setTimeout(() => {
      setIsOpen(false);
    }, 400);
  };

  return (
    <section id="birthday" className="relative min-h-screen py-32 sm:py-40 overflow-hidden bg-[#250710] flex items-center justify-center">
      {/* Visual reference 1: Burgundy Cosmic Atmosphere */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-screen pointer-events-none"
        style={{ backgroundImage: `url('/assets/burgundy-cosmos.png')` }}
      />
      {/* Visual reference 2: Burgundy Satin Bows & Stars */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url('/assets/burgundy-bows.png')` }}
      />
      {/* Visual reference 3: Ivory Marble Details with Gold Foil */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-soft-light pointer-events-none"
        style={{ backgroundImage: `url('/assets/marble-gold.png')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#250710] via-transparent to-[#250710] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 w-full text-center">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[#D7B77B]/40 bg-[#430C1D]/60 mb-4">
            <FiStar className="w-3.5 h-3.5 text-[#D7B77B]" />
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#D7B77B] uppercase">
              The Birthday Finale
            </span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.2em] gold-gradient-text uppercase">
            THE BIRTHDAY GIFT
          </h2>
          <div className="w-20 h-[1px] bg-[#D7B77B] mx-auto mt-4" />
        </motion.div>

        {/* 3D Gift Box Canvas */}
        <div className="h-[360px] sm:h-[440px] w-full max-w-xl mx-auto relative rounded-3xl glass-panel-gold border border-[#D7B77B]/40 overflow-hidden shadow-2xl mb-8">
          <Canvas camera={{ position: [0, 1.2, 5.2], fov: 46 }} dpr={[1, 1.5]}>
            <ambientLight intensity={0.6} color="#5A102A" />
            <directionalLight position={[4, 8, 5]} intensity={2.2} color="#FFFDF9" />
            <pointLight position={[-4, -2, -2]} intensity={1.5} color="#D7B77B" />
            <GiftBox3D isOpen={isOpen} onOpen={handleOpenGift} />
            {isOpen && <FallingHearts count={16} />}
          </Canvas>

          {/* Interactive Trigger Button Overlay on Box */}
          {!isOpen && (
            <div className="absolute bottom-6 left-0 right-0 flex justify-center pointer-events-auto">
              <button
                onClick={handleOpenGift}
                className="group flex items-center space-x-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#D7B77B] to-[#E9D6AE] text-[#250710] font-cinzel text-xs tracking-[0.25em] font-bold uppercase shadow-glass-gold hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none"
              >
                <FiGift className="w-4 h-4 text-[#250710]" />
                <span>TAP TO UNWRAP GIFT</span>
              </button>
            </div>
          )}
        </div>

        {/* Unveiled Birthday Message Panel with Umar's Photo & Actual Signature */}
        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel-ivory max-w-3xl mx-auto p-8 sm:p-14 rounded-3xl border border-[#D7B77B]/50 shadow-2xl relative overflow-hidden"
            >
              {/* Gold Filigree Corner Accents */}
              <div className="absolute top-5 left-5 w-8 h-8 border-t-2 border-l-2 border-[#D7B77B]/50" />
              <div className="absolute top-5 right-5 w-8 h-8 border-t-2 border-r-2 border-[#D7B77B]/50" />
              <div className="absolute bottom-5 left-5 w-8 h-8 border-b-2 border-l-2 border-[#D7B77B]/50" />
              <div className="absolute bottom-5 right-5 w-8 h-8 border-b-2 border-r-2 border-[#D7B77B]/50" />

              <div className="space-y-6">
                {/* Celebrant Smiling Photo Cameo */}
                <div className="flex justify-center">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-[#D7B77B] via-[#FFFDF9] to-[#5A102A] shadow-xl">
                    <img
                      src="/assets/umar-smile.jpg"
                      alt="Umar Farooq Birthday Smile"
                      className="w-full h-full object-cover object-center rounded-full"
                    />
                  </div>
                </div>

                <div>
                  <span className="font-cinzel text-xs sm:text-sm tracking-[0.4em] text-[#D7B77B] uppercase block mb-1">
                    CELEBRATING LIFE
                  </span>
                  <h3 className="font-cinzel text-3xl sm:text-6xl font-bold tracking-[0.2em] gold-gradient-text uppercase">
                    HAPPY BIRTHDAY
                  </h3>
                  <h4 className="font-cinzel text-2xl sm:text-4xl font-semibold tracking-[0.25em] text-[#FFFDF9] uppercase mt-1">
                    UMAR FAROOQ
                  </h4>
                </div>

                <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D7B77B] to-transparent mx-auto" />

                <p className="font-serif italic text-lg sm:text-2xl text-[#F4EEE5] leading-relaxed font-light max-w-2xl mx-auto">
                  “Your journey has had difficult chapters, but your story is still being written. May the chapters ahead bring peace, happiness, meaningful opportunities and beautiful memories.”
                </p>

                {/* Date of Birth & Authentic Handwritten Final Signature */}
                <div className="pt-6 border-t border-[#D7B77B]/30 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="text-center sm:text-left">
                    <span className="font-cinzel text-xs tracking-[0.25em] text-[#D7B77B] block uppercase">
                      DATE OF BIRTH
                    </span>
                    <span className="font-cinzel text-sm sm:text-base text-[#FFFDF9] tracking-wider font-medium">
                      30 NOVEMBER 2004
                    </span>
                  </div>

                  {/* Real Signature Section */}
                  <div className="text-center sm:text-right flex flex-col items-center sm:items-end">
                    <span className="font-cinzel text-[11px] tracking-[0.25em] text-[#D7B77B] block uppercase mb-1">
                      FINAL SIGNATURE
                    </span>
                    <div className="py-1">
                      <img
                        src="/assets/umar-signature-gold.png"
                        alt="Umar Farooq Authentic Signature"
                        className="h-14 sm:h-18 w-auto object-contain filter drop-shadow-[0_0_12px_rgba(215,183,123,0.7)] hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <span className="font-cinzel text-xs sm:text-sm text-[#FFFDF9] tracking-[0.2em] font-semibold mt-1">
                      A STORY WRITTEN IN TIME.
                    </span>
                  </div>
                </div>

                {/* Replay action */}
                <div className="pt-4 flex justify-center">
                  <button
                    onClick={handleReplay}
                    className="flex items-center space-x-2 px-5 py-2 rounded-full glass-panel border border-[#D7B77B]/40 text-xs font-cinzel tracking-wider text-[#E9D6AE] hover:text-[#FFFDF9] hover:border-[#D7B77B] transition-colors"
                  >
                    <FiRotateCcw className="w-3.5 h-3.5" />
                    <span>REPLAY CEREMONY</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
