import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { FamilyConstellation, FamilyMember, familyData } from './3d/FamilyConstellation';
import { FiHeart, FiUsers, FiImage } from 'react-icons/fi';

const familyAlbums = [
  {
    id: 'full',
    title: 'Full Family Gathering',
    caption: 'Umar with Father Subhan Basha, Mother Reshma, Sisters & Family.',
    src: '/assets/family-full-celebration.jpg',
  },
  {
    id: 'parents',
    title: 'Parents & Daughters',
    caption: 'Father Subhan Basha & Mother Reshma with their beloved daughters.',
    src: '/assets/family-parents-wedding.jpg',
  },
  {
    id: 'siblings',
    title: 'Brother & Sisters',
    caption: 'Umar with sisters Nasreen and Afrrin, and the sweet baby girl.',
    src: '/assets/family-group.jpg',
  },
  {
    id: 'sisters',
    title: 'The Sisters & Little Blessing',
    caption: 'Nasreen and Afrrin holding the little princess in yellow.',
    src: '/assets/family-sisters.jpg',
  },
];

export const FamilySection: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(familyData[0]);
  const [activeAlbumIndex, setActiveAlbumIndex] = useState<number>(0);

  const activePhoto = familyAlbums[activeAlbumIndex];

  return (
    <section id="family" className="relative py-28 sm:py-36 overflow-hidden bg-[#250710]/95">
      {/* Background visual reference: Warm Ivory Marble & Subtle Burgundy Cosmos */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-screen pointer-events-none"
        style={{ backgroundImage: `url('/assets/burgundy-cosmos.png')` }}
      />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-color-dodge pointer-events-none"
        style={{ backgroundImage: `url('/assets/marble-gold.png')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#250710] via-transparent to-[#250710] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[#D7B77B]/40 bg-[#430C1D]/40 mb-4"
          >
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#D7B77B] uppercase">
              Section 02 • Lineage & Devotion
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.2em] gold-gradient-text uppercase"
          >
            THE ROOTS OF HIS STORY.
          </motion.h2>
          <div className="w-20 h-[1px] bg-[#D7B77B] mx-auto mt-4" />
          <p className="font-serif italic text-base sm:text-lg text-[#F4EEE5]/80 mt-4">
            An illuminated constellation honoring the bonds of lineage, devotion, and forever ties.
          </p>
        </div>

        {/* Constellation & Real Family Photo Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 3D Interactive Constellation Canvas */}
          <div className="lg:col-span-7 h-[460px] sm:h-[540px] rounded-3xl glass-panel relative border border-[#D7B77B]/30 overflow-hidden shadow-2xl">
            <Canvas camera={{ position: [0, 0, 7.5], fov: 45 }} dpr={[1, 1.5]}>
              <ambientLight intensity={0.6} color="#FFFDF9" />
              <pointLight position={[10, 10, 10]} intensity={1.8} color="#E9D6AE" />
              <pointLight position={[-10, -10, -5]} intensity={1.2} color="#5A102A" />
              <FamilyConstellation
                selectedId={selectedMember ? selectedMember.id : null}
                onSelect={(member) => setSelectedMember(member)}
              />
            </Canvas>

            {/* Hint overlay */}
            <div className="absolute bottom-4 left-6 pointer-events-none">
              <span className="font-cinzel text-[10px] tracking-[0.25em] text-[#D7B77B] uppercase bg-[#250710]/70 px-3 py-1 rounded-full border border-[#D7B77B]/30 backdrop-blur-md">
                Interactive 3D: Click any celestial sphere
              </span>
            </div>
          </div>

          {/* Real Family Portraits & Interactive Tribute Panel */}
          <div className="lg:col-span-5 space-y-5">
            {/* Real Family Photography Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-panel-ivory rounded-3xl border border-[#D7B77B]/40 p-4 shadow-2xl relative overflow-hidden"
            >
              <div className="flex items-center justify-between px-2 pb-3">
                <div className="flex items-center space-x-2">
                  <FiUsers className="w-4 h-4 text-[#D7B77B]" />
                  <span className="font-cinzel text-xs font-bold tracking-[0.2em] text-[#FFFDF9] uppercase">
                    Family Album
                  </span>
                </div>
              </div>

              {/* Photo Frame */}
              <div className="relative aspect-[16/11] sm:aspect-[16/10] rounded-2xl overflow-hidden bg-[#250710] shadow-inner border border-[#D7B77B]/30">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover object-top"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#250710]/90 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 pointer-events-none">
                  <span className="font-cinzel text-xs font-semibold text-[#FFFDF9] tracking-wider block">
                    {activePhoto.title}
                  </span>
                  <span className="text-[10px] text-[#E9D6AE]/90 font-serif italic block mt-0.5">
                    {activePhoto.caption}
                  </span>
                </div>
              </div>

              {/* Album Switcher Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-3">
                {familyAlbums.map((album, idx) => (
                  <button
                    key={album.id}
                    onClick={() => setActiveAlbumIndex(idx)}
                    className={`py-1.5 px-2 rounded-xl text-[10px] font-cinzel transition-all truncate border ${
                      activeAlbumIndex === idx
                        ? 'bg-[#D7B77B] text-[#250710] font-bold border-[#D7B77B]'
                        : 'glass-panel text-[#F4EEE5]/75 border-white/10 hover:border-[#D7B77B]/40'
                    }`}
                  >
                    {album.title.split(' ')[0]}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Active Selected Member Tribute Card */}
            <AnimatePresence mode="wait">
              {selectedMember && (
                <motion.div
                  key={selectedMember.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="glass-panel p-5 sm:p-6 rounded-3xl border border-[#D7B77B]/40 relative"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-cinzel tracking-[0.3em] text-[#D7B77B] uppercase">
                      {selectedMember.relation}
                    </span>
                    <FiHeart className="w-4 h-4 text-[#D7B77B]" />
                  </div>
                  <h3 className="font-cinzel text-lg sm:text-xl font-bold text-[#FFFDF9] tracking-[0.15em] uppercase">
                    {selectedMember.name}
                  </h3>
                  <p className="font-serif italic text-xs sm:text-sm text-[#F4EEE5]/90 mt-2 leading-relaxed">
                    {selectedMember.note}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Selector Constellation Nodes */}
            <div className="glass-panel p-3 rounded-2xl border border-white/10">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {familyData.map((member) => (
                  <button
                    key={member.id}
                    onClick={() => setSelectedMember(member)}
                    className={`text-center py-2 px-1 rounded-xl text-xs font-cinzel transition-all duration-300 border ${
                      selectedMember?.id === member.id
                        ? 'bg-[#D7B77B] text-[#250710] font-bold border-[#D7B77B]'
                        : 'bg-white/5 text-[#F4EEE5]/80 border-white/10 hover:border-[#D7B77B]/50'
                    }`}
                  >
                    <span className="block text-[10px] font-bold truncate">{member.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
