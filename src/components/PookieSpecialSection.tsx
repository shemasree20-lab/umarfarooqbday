import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { soundscape } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Card3D } from './3d/Card3D';
import { Floating3DBow } from './3d/Floating3DBow';
import { createHeartShape, heartExtrudeSettings } from '../utils/heartGeometry';

// Dedicated 3D Pookie Canvas Environment
const PookieCanvas3D: React.FC = () => {
  const heartGeo = useMemo(() => {
    const shape = createHeartShape();
    const geo = new THREE.ExtrudeGeometry(shape, heartExtrudeSettings);
    geo.center();
    return geo;
  }, []);

  return (
    <group>
      <ambientLight intensity={0.7} color="#5A102A" />
      <directionalLight position={[4, 6, 4]} intensity={1.8} color="#FFFDF9" />
      <pointLight position={[-4, 2, 2]} intensity={1.5} color="#D7B77B" />
      <pointLight position={[4, -2, 2]} intensity={1.2} color="#E9D6AE" />

      {/* Floating 3D Satin Bows */}
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <Floating3DBow position={[-3.2, 1.2, 0]} scale={0.75} color="#B88991" speed={1.2} />
      </Float>
      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.5}>
        <Floating3DBow position={[3.2, -1.0, 0.5]} scale={0.7} color="#5A102A" speed={0.9} />
      </Float>
      <Float speed={2.2} rotationIntensity={0.5} floatIntensity={0.7}>
        <Floating3DBow position={[0, 2.2, -1]} scale={0.85} color="#D7B77B" speed={1.4} />
      </Float>

      {/* Floating 3D Pookie Hearts */}
      {[
        { pos: [-1.8, -1.4, 0.2] as [number, number, number], scale: 0.16, color: '#E9D6AE' },
        { pos: [1.8, 1.6, -0.4] as [number, number, number], scale: 0.18, color: '#B88991' },
        { pos: [-2.6, 2.0, -0.6] as [number, number, number], scale: 0.14, color: '#FFFDF9' },
        { pos: [2.5, -2.0, -0.2] as [number, number, number], scale: 0.15, color: '#D7B77B' },
      ].map((item, idx) => (
        <Float key={idx} speed={2 + idx * 0.3} rotationIntensity={0.4} floatIntensity={0.5}>
          <mesh
            geometry={heartGeo}
            position={item.pos}
            scale={[item.scale, item.scale, item.scale]}
            rotation={[0.3, idx * 0.8, 0]}
          >
            <meshPhysicalMaterial
              color={item.color}
              emissive={item.color}
              emissiveIntensity={0.3}
              transmission={0.88}
              roughness={0.12}
              transparent
              opacity={0.85}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

export const PookieSpecialSection: React.FC = () => {
  const triggerPookieShower = () => {
    soundscape.playCelebrationChime();

    // Trigger sweet heart & ribbon confetti
    confetti({
      particleCount: 75,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#D7B77B', '#E9D6AE', '#B88991', '#FFFDF9', '#5A102A'],
      shapes: ['circle'],
      disableForReducedMotion: true,
    });
  };

  return (
    <section className="relative py-28 sm:py-36 overflow-hidden bg-[#250710]/95">
      {/* Visual reference: Custom Pookie Background Texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-45 mix-blend-screen pointer-events-none"
        style={{ backgroundImage: `url('/assets/pookie-bg.jpg')` }}
      />
      {/* Decorative bows texture overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url('/assets/burgundy-bows-bg.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#250710] via-transparent to-[#250710] pointer-events-none" />

      {/* Embedded 3D Three.js Pookie Canvas */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 48 }} dpr={[1, 1.5]}>
          <PookieCanvas3D />
        </Canvas>
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading with Pookie Bows */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center space-x-2 px-5 py-1.5 rounded-full border border-[#D7B77B]/50 bg-[#430C1D]/70 mb-4 shadow-glass-gold backdrop-blur-md"
          >
            <span className="text-base animate-pulse">🎀</span>
            <span className="font-cinzel text-xs tracking-[0.25em] text-[#E9D6AE] uppercase font-bold">
              The Pookie Chapter
            </span>
            <span className="text-base animate-pulse">🎀</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.2em] gold-gradient-text uppercase"
          >
            OUR POOKIE BOY.
          </motion.h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D7B77B] to-transparent mx-auto mt-4" />
          <p className="font-serif italic text-base sm:text-lg text-[#F4EEE5]/90 mt-4">
            Underneath all the quiet determination and manly responsibilities lies the sweetest, most lovable pookie boy!
          </p>
        </div>

        {/* Real Interactive 3D Perspective Photo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
          {/* Card 1: Pookie Cake with Dog Filter */}
          <Card3D intensity={14} className="h-full">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-panel-ivory rounded-3xl p-4 border border-[#D7B77B]/45 shadow-2xl relative group overflow-hidden h-full flex flex-col justify-between"
            >
              {/* Top cute ribbon pin */}
              <div className="flex items-center justify-between pb-3 px-2 z-10">
                <div className="flex items-center space-x-1.5 glass-panel px-3 py-1 rounded-full border border-[#D7B77B]/40">
                  <span className="text-xs">🎀</span>
                  <span className="text-[10px] font-cinzel tracking-widest text-[#FFFDF9] uppercase">
                    Cutest Birthday Boy
                  </span>
                </div>
                <span className="text-sm">💖</span>
              </div>

              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#250710] shadow-2xl border border-[#D7B77B]/30">
                <img
                  src="/assets/pookie-cake.jpg"
                  alt="Pookie Birthday Cake"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#250710] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <span className="font-cinzel text-sm sm:text-base font-bold text-[#FFFDF9] tracking-wider block">
                    POOKIE’S BIRTHDAY CAKE CUT 🎂
                  </span>
                  <span className="font-serif italic text-xs text-[#E9D6AE] mt-1 block">
                    The most adorable smile on his special day!
                  </span>
                </div>
              </div>
            </motion.div>
          </Card3D>

          {/* Card 2: Biscuits spelling UMAR - my day ❤️ */}
          <Card3D intensity={14} className="h-full">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="glass-panel-ivory rounded-3xl p-4 border border-[#D7B77B]/45 shadow-2xl relative group overflow-hidden h-full flex flex-col justify-between"
            >
              {/* Top cute ribbon pin */}
              <div className="flex items-center justify-between pb-3 px-2 z-10">
                <div className="flex items-center space-x-1.5 glass-panel px-3 py-1 rounded-full border border-[#D7B77B]/40">
                  <span className="text-xs">💖</span>
                  <span className="text-[10px] font-cinzel tracking-widest text-[#FFFDF9] uppercase">
                    Sweetest Gesture
                  </span>
                </div>
                <span className="text-sm">🎀</span>
              </div>

              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#250710] shadow-2xl border border-[#D7B77B]/30 flex flex-col justify-between">
                <img
                  src="/assets/pookie-biscuits.jpg"
                  alt="Biscuits spelling UMAR"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#250710] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <span className="font-cinzel text-sm sm:text-base font-bold text-[#FFFDF9] tracking-wider block">
                    “U M A R — MY DAY ❤️”
                  </span>
                  <span className="font-serif italic text-xs text-[#E9D6AE] mt-1 block">
                    Every letter etched with fondness and sweet affection.
                  </span>
                </div>
              </div>
            </motion.div>
          </Card3D>
        </div>

        {/* Interactive Pookie Shower Trigger */}
        <div className="mt-12 text-center">
          <button
            onClick={triggerPookieShower}
            className="group inline-flex items-center space-x-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D7B77B] via-[#FFFDF9] to-[#E9D6AE] text-[#250710] font-cinzel text-xs tracking-[0.25em] font-bold uppercase shadow-glass-gold hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none"
          >
            <span className="text-base group-hover:rotate-12 transition-transform">🎀</span>
            <span>SEND POOKIE BLESSINGS & HEARTS</span>
            <span className="text-base group-hover:-rotate-12 transition-transform">💖</span>
          </button>
        </div>
      </div>
    </section>
  );
};
