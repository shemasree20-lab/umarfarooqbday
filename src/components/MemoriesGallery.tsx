import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMaximize2, FiX, FiHeart, FiCamera, FiFilter } from 'react-icons/fi';

export interface MemoryPhoto {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  quote: string;
  category: 'all' | 'career' | 'passions' | 'character';
  tag: string;
}

export const memories: MemoryPhoto[] = [
  {
    id: 'industrial',
    src: '/assets/umar-industrial.jpg',
    title: 'THE INDUSTRIAL ENGINE',
    subtitle: 'Mechanical Engineering & Industry',
    quote: 'On the production floor with precision, discipline, and technical pride.',
    category: 'career',
    tag: 'Engineering',
  },
  {
    id: 'traditional',
    src: '/assets/umar-traditional.jpg',
    title: 'SACRED HERITAGE',
    subtitle: 'Faith, Family & Roots',
    quote: 'Carrying the blessings and values instilled by his parents with humble grace.',
    category: 'character',
    tag: 'Heritage & Roots',
  },
  {
    id: 'formal',
    src: '/assets/umar-formal.jpg',
    title: 'POISE & PRESENCE',
    subtitle: 'A New Professional Chapter',
    quote: 'Standing tall with confidence, ready to shoulder new responsibilities.',
    category: 'career',
    tag: 'Independence',
  },
  {
    id: 'smile-steps',
    src: '/assets/umar-smile-steps.jpg',
    title: 'EVERYDAY WARMTH',
    subtitle: 'Genuine Spirit',
    quote: 'A lighthearted nature that brings ease and comfort to everyone around him.',
    category: 'character',
    tag: 'Joy',
  },
  {
    id: 'blackshirt',
    src: '/assets/umar-blackshirt.jpg',
    title: 'QUIET COMPOSURE',
    subtitle: 'Inner Strength',
    quote: 'An unassuming nature coupled with deep determination and focus.',
    category: 'character',
    tag: 'Composure',
  },
  {
    id: 'twilight',
    src: '/assets/umar-twilight.jpg',
    title: 'TWILIGHT CONTEMPLATION',
    subtitle: 'Reflections by the Waters',
    quote: 'Quiet evenings spent reflecting on past journeys and charting future paths.',
    category: 'passions',
    tag: 'Reflection',
  },
  {
    id: 'stream',
    src: '/assets/umar-stream.jpg',
    title: 'NATURE’S PATHWAY',
    subtitle: 'Exploration & Stillness',
    quote: 'Walking where the river flows, finding calm among the mountain rocks.',
    category: 'passions',
    tag: 'Serenity',
  },
  {
    id: 'bike',
    src: '/assets/umar-bike.jpg',
    title: 'THE MECHANICAL SPIRIT',
    subtitle: 'Passion for Bikes & Mechanics',
    quote: 'A lifelong fascination with machines, horsepower, and open highways.',
    category: 'passions',
    tag: 'Passion & Speed',
  },
  {
    id: 'railway',
    src: '/assets/umar-railway.jpg',
    title: 'THE TRACKS OF LIFE',
    subtitle: 'Milestones & Crossroads',
    quote: 'Sitting upon the railway of life, moving ahead no matter the distance.',
    category: 'character',
    tag: 'Resilience',
  },
  {
    id: 'mountains',
    src: '/assets/umar-mountains.jpg',
    title: 'EXPANSIVE HORIZONS',
    subtitle: 'Overcoming Setbacks',
    quote: 'Standing amidst mountain mists, learning that every setback precedes a greater summit.',
    category: 'passions',
    tag: 'Summit',
  },
  {
    id: 'hills',
    src: '/assets/umar-hills.jpg',
    title: 'LOOKING FORWARD',
    subtitle: 'The Unwritten Tomorrow',
    quote: 'His story is still unfolding, with endless horizons waiting ahead.',
    category: 'passions',
    tag: 'Future',
  },
  {
    id: 'smile',
    src: '/assets/umar-smile.jpg',
    title: 'THE RADIANT SMILE',
    subtitle: 'Heart of Umar Farooq',
    quote: 'A genuine smile that reminds everyone that joy is written into every chapter.',
    category: 'character',
    tag: 'Heart & Light',
  },

];

export const MemoriesGallery: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<MemoryPhoto | null>(null);
  const [filter, setFilter] = useState<'all' | 'career' | 'passions' | 'character'>('all');

  const filteredMemories = filter === 'all' 
    ? memories 
    : memories.filter((m) => m.category === filter);

  return (
    <section id="gallery" className="relative py-28 sm:py-36 overflow-hidden bg-[#250710]">
      {/* Visual references background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen pointer-events-none"
        style={{ backgroundImage: `url('/assets/burgundy-cosmos.png')` }}
      />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-color-dodge pointer-events-none"
        style={{ backgroundImage: `url('/assets/marble-gold.png')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#250710] via-transparent to-[#250710] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[#D7B77B]/40 bg-[#430C1D]/40 mb-4"
          >
            <FiCamera className="w-3.5 h-3.5 text-[#D7B77B]" />
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#D7B77B] uppercase">
              Visual Chronicles
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.2em] gold-gradient-text uppercase"
          >
            GLIMPSES WRITTEN IN TIME.
          </motion.h2>
          <div className="w-20 h-[1px] bg-[#D7B77B] mx-auto mt-4" />
          <p className="font-serif italic text-base sm:text-lg text-[#F4EEE5]/80 mt-4">
            Authentic moments capturing the career, passions, roots, and smiles of Umar Farooq.
          </p>
        </div>

        {/* Filter Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {[
            { id: 'all', label: 'ALL MOMENTS' },
            { id: 'career', label: 'CAREER & ENGINEERING' },
            { id: 'passions', label: 'PASSIONS & JOURNEYS' },
            { id: 'character', label: 'CHARACTER & SMILES' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`px-4 sm:px-5 py-2 rounded-full font-cinzel text-xs tracking-[0.18em] transition-all duration-300 border ${
                filter === tab.id
                  ? 'bg-gradient-to-r from-[#D7B77B] to-[#E9D6AE] text-[#250710] font-bold border-[#D7B77B] shadow-glass-gold scale-105'
                  : 'glass-panel text-[#F4EEE5]/80 border-white/10 hover:border-[#D7B77B]/40 hover:text-[#FFFDF9]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredMemories.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                onClick={() => setActivePhoto(item)}
                className="group cursor-pointer glass-panel-ivory rounded-3xl border border-[#D7B77B]/35 overflow-hidden shadow-2xl relative transition-all duration-500"
              >
                {/* Photo Frame Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#250710]">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95 contrast-105"
                    loading="lazy"
                  />

                  {/* Subtle Luxury Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#250710] via-transparent to-black/30 opacity-70 group-hover:opacity-50 transition-opacity duration-500" />

                  {/* Top Tag Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="glass-panel px-3 py-1 rounded-full text-[9px] font-cinzel tracking-widest text-[#E9D6AE] border border-[#D7B77B]/40 uppercase backdrop-blur-md">
                      {item.tag}
                    </span>
                  </div>

                  {/* Zoom Icon Button */}
                  <div className="absolute top-3.5 right-3.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 rounded-full glass-panel border border-[#D7B77B]/50 flex items-center justify-center text-[#FFFDF9]">
                      <FiMaximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Bottom Overlay Label */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                    <span className="text-[9px] font-cinzel tracking-[0.2em] text-[#D7B77B] uppercase block">
                      {item.subtitle}
                    </span>
                    <h3 className="font-cinzel text-base sm:text-lg font-bold text-[#FFFDF9] tracking-wider mt-0.5">
                      {item.title}
                    </h3>
                    <p className="font-serif italic text-xs text-[#F4EEE5]/80 mt-1.5 line-clamp-2">
                      "{item.quote}"
                    </p>
                  </div>
                </div>

                {/* Bottom Gold Accent Bar */}
                <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#D7B77B]/50 to-transparent group-hover:via-[#D7B77B] transition-all duration-500" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* High-Resolution Photo Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full glass-panel-gold rounded-3xl border border-[#D7B77B]/50 overflow-hidden shadow-2xl p-4 sm:p-8 flex flex-col md:flex-row gap-6 items-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full glass-panel border border-[#D7B77B]/40 flex items-center justify-center text-[#E9D6AE] hover:text-[#FFFDF9] hover:border-[#D7B77B] transition-colors focus:outline-none"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* Lightbox Image */}
              <div className="w-full md:w-1/2 aspect-[3/4] rounded-2xl overflow-hidden border border-[#D7B77B]/30 relative shadow-2xl">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Lightbox Information */}
              <div className="w-full md:w-1/2 space-y-4 text-left">
                <div className="inline-block px-3 py-1 rounded-full text-[10px] font-cinzel tracking-widest bg-[#430C1D] text-[#E9D6AE] border border-[#D7B77B]/40 uppercase">
                  {activePhoto.tag}
                </div>

                <div>
                  <span className="font-cinzel text-xs tracking-[0.25em] text-[#D7B77B] uppercase block">
                    {activePhoto.subtitle}
                  </span>
                  <h3 className="font-cinzel text-2xl font-bold text-[#FFFDF9] tracking-wider uppercase mt-1">
                    {activePhoto.title}
                  </h3>
                </div>

                <div className="w-16 h-[1px] bg-[#D7B77B]/60" />

                <p className="font-serif italic text-base sm:text-lg text-[#F4EEE5] leading-relaxed">
                  “{activePhoto.quote}”
                </p>

                <div className="pt-4 border-t border-[#D7B77B]/20 flex items-center space-x-2 text-xs font-cinzel text-[#D7B77B]">
                  <FiHeart className="w-3.5 h-3.5" />
                  <span>UMAR FAROOQ • 30 NOVEMBER 2004</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
