import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { CrystalFlower } from './3d/CrystalFlower';
import { FiHeart, FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const motherPhotos = [
  {
    id: 'portrait',
    src: '/assets/reshma-portrait.jpg',
    title: 'Grace & Dignity',
    caption: 'Her gentle warmth and radiant smile forever etched into eternity.',
  },
  {
    id: 'saree',
    src: '/assets/reshma-saree-mirror.jpg',
    title: 'Traditional Elegance',
    caption: 'Adorned in classic blue with fragrant white jasmine flowers, a picture of grace.',
  },
  {
    id: 'home',
    src: '/assets/reshma-purple-home.jpg',
    title: 'Heart of the Home',
    caption: 'The quiet strength, selfless care, and enduring devotion that shaped his life.',
  },
];

export const MotherTributeSection: React.FC = () => {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const activePhoto = motherPhotos[activePhotoIndex];

  const handleNextPhoto = () => {
    setActivePhotoIndex((prev) => (prev + 1) % motherPhotos.length);
  };

  const handlePrevPhoto = () => {
    setActivePhotoIndex((prev) => (prev - 1 + motherPhotos.length) % motherPhotos.length);
  };

  return (
    <section id="tribute" className="relative py-32 sm:py-44 overflow-hidden bg-[#250710]">
      {/* Background visual reference: Warm Ivory Marble with Gold Foil & Particles */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-color-dodge pointer-events-none"
        style={{ backgroundImage: `url('/assets/marble-gold.png')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#250710] via-transparent to-[#250710] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10 text-center">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[#D7B77B]/40 bg-[#430C1D]/60 mb-4 shadow-glass-gold"
        >
          <FiStar className="w-3.5 h-3.5 text-[#D7B77B]" />
          <span className="font-cinzel text-xs tracking-[0.25em] text-[#D7B77B] uppercase">
            In Sacred & Eternal Memory
          </span>
          <FiStar className="w-3.5 h-3.5 text-[#D7B77B]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.2em] gold-gradient-text uppercase"
        >
          SOME LOVE NEVER FADES.
        </motion.h2>

        <div className="w-28 h-[1px] bg-gradient-to-r from-transparent via-[#D7B77B] to-transparent mx-auto mt-4 mb-12 sm:mb-16" />

        {/* Dual Sacred Showcase: Real Photo of Reshma on Left, 3D Crystal Flower on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto mb-14">
          {/* Left: Mother's Authentic Portrait in Bevelled Gold Glass Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: -20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 glass-panel-ivory rounded-3xl p-4 sm:p-5 border border-[#D7B77B]/50 shadow-2xl relative overflow-hidden"
          >
            {/* Top Photo Switcher Header */}
            <div className="flex items-center justify-between pb-3 px-2 border-b border-[#D7B77B]/20 mb-3">
              <span className="text-[10px] font-cinzel tracking-[0.25em] text-[#D7B77B] uppercase font-semibold">
                Sacred Portrait {activePhotoIndex + 1} of {motherPhotos.length}
              </span>
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={handlePrevPhoto}
                  className="p-1 rounded-full glass-panel border border-[#D7B77B]/40 text-[#E9D6AE] hover:text-[#FFFDF9] hover:border-[#D7B77B] transition-colors"
                  aria-label="Previous Portrait"
                >
                  <FiChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleNextPhoto}
                  className="p-1 rounded-full glass-panel border border-[#D7B77B]/40 text-[#E9D6AE] hover:text-[#FFFDF9] hover:border-[#D7B77B] transition-colors"
                  aria-label="Next Portrait"
                >
                  <FiChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Photo Inset Frame */}
            <div className="relative aspect-[3/4] sm:aspect-[4/5] rounded-2xl overflow-hidden bg-[#250710] shadow-inner border border-[#D7B77B]/40">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full object-cover object-top filter brightness-95 contrast-105"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#250710]/90 via-transparent to-transparent pointer-events-none" />

              {/* In-photo caption */}
              <div className="absolute bottom-4 left-4 right-4 text-center pointer-events-none">
                <span className="font-cinzel text-sm sm:text-base font-bold text-[#FFFDF9] tracking-wider block">
                  RESHMA
                </span>
                <span className="text-[11px] text-[#E9D6AE] font-serif italic block mt-0.5">
                  {activePhoto.caption}
                </span>
              </div>
            </div>

            {/* Thumbnail Navigation Indicators */}
            <div className="flex justify-center space-x-2 pt-3">
              {motherPhotos.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activePhotoIndex === idx
                      ? 'w-6 bg-[#D7B77B]'
                      : 'w-2 bg-[#D7B77B]/30 hover:bg-[#D7B77B]/60'
                  }`}
                  aria-label={`View portrait ${idx + 1}`}
                />
              ))}
            </div>
          </motion.div>

          {/* Right: 3D Crystal Flower & Eternal Light */}
          <div className="lg:col-span-6 h-[400px] sm:h-[480px] w-full relative rounded-3xl glass-panel-gold border border-[#D7B77B]/45 overflow-hidden shadow-2xl flex flex-col justify-between p-4">
            <div className="h-full w-full relative">
              <Canvas camera={{ position: [0, 1.4, 4.8], fov: 45 }} dpr={[1, 1.5]}>
                <ambientLight intensity={0.7} color="#FFFDF9" />
                <directionalLight position={[3, 5, 4]} intensity={2.0} color="#E9D6AE" />
                <pointLight position={[-4, -2, -2]} intensity={1.5} color="#5A102A" />
                <CrystalFlower />
              </Canvas>
            </div>
            <div className="text-center pb-2 pointer-events-none">
              <span className="font-cinzel text-[10px] tracking-[0.3em] text-[#E9D6AE] uppercase bg-[#250710]/80 px-4 py-1.5 rounded-full border border-[#D7B77B]/40 backdrop-blur-md">
                The Eternal Crystal Bloom of Remembrance
              </span>
            </div>
          </div>
        </div>

        {/* Dignified & Respectful Memorial Inscription */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="glass-panel-ivory max-w-3xl mx-auto p-8 sm:p-12 rounded-3xl border border-[#D7B77B]/45 space-y-5 shadow-2xl"
        >
          <p className="font-serif italic text-lg sm:text-2xl text-[#F4EEE5] leading-relaxed font-light">
            “Some people remain part of our lives in ways words cannot fully explain. Their memories continue to hold a special place in our hearts.”
          </p>

          <div className="pt-4 border-t border-[#D7B77B]/30">
            <h3 className="font-cinzel text-2xl sm:text-4xl font-bold tracking-[0.25em] text-[#FFFDF9] uppercase">
              RESHMA
            </h3>
            <span className="font-cinzel text-xs sm:text-sm tracking-[0.35em] text-[#D7B77B] uppercase block mt-1.5 font-semibold">
              A FOREVER-IMPORTANT PART OF HIS STORY.
            </span>
            <div className="flex items-center justify-center space-x-2 text-xs font-serif italic text-[#F4EEE5]/75 mt-3">
              <span>Her love walks beside him in every step he takes.</span>
              <FiHeart className="w-3.5 h-3.5 text-[#D7B77B]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
