import React from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { CrystalSculpture } from './3d/CrystalSculpture';
import { FiHeart, FiShield, FiBookOpen, FiAnchor } from 'react-icons/fi';

const traits = [
  {
    icon: FiHeart,
    title: 'SENSITIVE HEART',
    subtitle: 'Empathy & Depth',
    description: 'Underneath a calm demeanor lies deep emotional perceptiveness. He feels the weight of life and values genuine sincerity in people.',
  },
  {
    icon: FiShield,
    title: 'HONEST NATURE',
    subtitle: 'Integrity & Truth',
    description: 'A quiet, unpretentious honesty. He stays true to himself and keeps his intentions simple and clear, even when life is complicated.',
  },
  {
    icon: FiBookOpen,
    title: 'A LIFE FULL OF LESSONS',
    subtitle: 'Wisdom & Growth',
    description: 'Each trial has offered valuable insight. He carries his experiences not as burdens, but as grounding lessons that refine who he is.',
  },
  {
    icon: FiAnchor,
    title: 'QUIET DETERMINATION',
    subtitle: 'Steadfast Perseverance',
    description: 'Not loud or boastful, but possessing the steady resolve to keep moving forward, take on responsibilities, and protect the things that matter.',
  },
];

export const PersonalitySection: React.FC = () => {
  return (
    <section id="personality" className="relative py-28 sm:py-36 overflow-hidden bg-[#250710]">
      {/* Background visual reference: Burgundy Satin Bows & Stars */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-screen pointer-events-none"
        style={{ backgroundImage: `url('/assets/burgundy-bows.png')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#250710] via-transparent to-[#250710] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-[#D7B77B]/40 bg-[#430C1D]/40 mb-4"
          >
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#D7B77B] uppercase">
              Section 04
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.2em] gold-gradient-text uppercase"
          >
            A HEART BEHIND THE STORY.
          </motion.h2>
          <div className="w-20 h-[1px] bg-[#D7B77B] mx-auto mt-4" />
          <p className="font-serif italic text-base sm:text-lg text-[#F4EEE5]/80 mt-4">
            The quiet virtues, sensitivity, and inner fortitude that define his character.
          </p>
        </div>

        {/* Center 3D Sculpture flanked by Floating Glass Elements */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left 2 Traits */}
          <div className="lg:col-span-3 space-y-6">
            {traits.slice(0, 2).map((trait, idx) => {
              const Icon = trait.icon;
              return (
                <motion.div
                  key={trait.title}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.15 }}
                  className="glass-panel p-6 rounded-3xl border border-[#D7B77B]/30 hover:border-[#D7B77B]/60 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-2xl bg-[#430C1D] border border-[#D7B77B]/40 flex items-center justify-center text-[#D7B77B] mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-cinzel tracking-[0.25em] text-[#D7B77B] block uppercase">
                    {trait.subtitle}
                  </span>
                  <h3 className="font-cinzel text-lg font-bold text-[#FFFDF9] tracking-wider mt-1 mb-2">
                    {trait.title}
                  </h3>
                  <p className="font-serif italic text-sm text-[#F4EEE5]/85 leading-relaxed">
                    {trait.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Center 3D Crystal Heart Sculpture */}
          <div className="lg:col-span-6 h-[380px] sm:h-[460px] relative rounded-3xl glass-panel-gold border border-[#D7B77B]/40 overflow-hidden shadow-2xl flex items-center justify-center">
            <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 1.5]}>
              <ambientLight intensity={0.6} color="#5A102A" />
              <pointLight position={[5, 5, 5]} intensity={2.5} color="#E9D6AE" />
              <pointLight position={[-5, -5, -3]} intensity={1.5} color="#430C1D" />
              <CrystalSculpture />
            </Canvas>
            <div className="absolute bottom-4 font-cinzel text-[10px] tracking-[0.3em] text-[#E9D6AE] uppercase bg-[#250710]/70 px-4 py-1 rounded-full border border-[#D7B77B]/30">
              Dimensional Crystal Core
            </div>
          </div>

          {/* Right 2 Traits */}
          <div className="lg:col-span-3 space-y-6">
            {traits.slice(2, 4).map((trait, idx) => {
              const Icon = trait.icon;
              return (
                <motion.div
                  key={trait.title}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.15 }}
                  className="glass-panel p-6 rounded-3xl border border-[#D7B77B]/30 hover:border-[#D7B77B]/60 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-2xl bg-[#430C1D] border border-[#D7B77B]/40 flex items-center justify-center text-[#D7B77B] mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-cinzel tracking-[0.25em] text-[#D7B77B] block uppercase">
                    {trait.subtitle}
                  </span>
                  <h3 className="font-cinzel text-lg font-bold text-[#FFFDF9] tracking-wider mt-1 mb-2">
                    {trait.title}
                  </h3>
                  <p className="font-serif italic text-sm text-[#F4EEE5]/85 leading-relaxed">
                    {trait.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
