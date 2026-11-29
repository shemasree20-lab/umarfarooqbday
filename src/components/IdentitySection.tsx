import React from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { FiAward, FiMapPin, FiCalendar, FiCompass } from 'react-icons/fi';

// 3D architectural floating marble & gold geometric accents
const ArchitecturalElements3D: React.FC = () => {
  return (
    <group>
      <ambientLight intensity={0.8} color="#FFFDF9" />
      <directionalLight position={[5, 8, 5]} intensity={1.5} color="#D7B77B" />
      <pointLight position={[-4, -2, 2]} intensity={1.2} color="#E9D6AE" />

      {/* Floating Gold & Glass Plinth / Obelisk */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
        <mesh position={[0, 0, 0]} rotation={[0.4, 0.4, 0]}>
          <octahedronGeometry args={[1.5, 0]} />
          <meshPhysicalMaterial
            color="#FFFDF9"
            roughness={0.1}
            metalness={0.2}
            transmission={0.85}
            thickness={0.8}
            transparent
            opacity={0.85}
            clearcoat={1}
            reflectivity={0.9}
          />
        </mesh>

        {/* Wireframe Gold Frame */}
        <lineSegments rotation={[0.4, 0.4, 0]}>
          <edgesGeometry args={[new THREE.OctahedronGeometry(1.52, 0)]} />
          <lineBasicMaterial color="#D7B77B" linewidth={2} />
        </lineSegments>

        {/* Orbiting Golden Ring */}
        <mesh rotation={[-Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.2, 0.03, 16, 64]} />
          <meshStandardMaterial color="#D7B77B" metalness={0.9} roughness={0.15} />
        </mesh>
      </Float>
    </group>
  );
};

export const IdentitySection: React.FC = () => {
  return (
    <section id="identity" className="relative py-28 sm:py-36 overflow-hidden bg-[#250710]/95">
      {/* Visual reference: Ivory Marble Texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity pointer-events-none"
        style={{ backgroundImage: `url('/assets/marble-gold.png')` }}
      />
      {/* Decorative gradient veil */}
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
              Section 01
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.2em] gold-gradient-text uppercase"
          >
            BEHIND THE NAME.
          </motion.h2>
          <div className="w-20 h-[1px] bg-[#D7B77B] mx-auto mt-4" />
        </div>

        {/* Content Grid: Portrait & 3D on Left, Editorial on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Dual Frame: Portrait & 3D Element */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Real Portrait Card with Gold Glass Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[3/4] rounded-3xl glass-panel-gold p-2 border border-[#D7B77B]/50 overflow-hidden shadow-2xl group"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#250710]">
                <img
                  src="/assets/umar-portrait.jpg"
                  alt="Umar Farooq"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#250710] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 text-center">
                  <span className="font-cinzel text-[11px] font-bold tracking-[0.2em] text-[#FFFDF9] block">
                    UMAR FAROOQ
                  </span>
                  <span className="font-cinzel text-[9px] tracking-widest text-[#D7B77B] uppercase">
                    Bangalore, India
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 3D Dimensional Geometry Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative aspect-[3/4] rounded-3xl glass-panel-ivory p-2 border border-[#D7B77B]/30 overflow-hidden shadow-2xl flex flex-col justify-between"
            >
              <div className="h-full w-full relative">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]}>
                  <ArchitecturalElements3D />
                </Canvas>
              </div>
              <div className="text-center pb-3">
                <span className="font-cinzel text-[10px] tracking-[0.25em] text-[#E9D6AE] uppercase">
                  Discipline & Spirit
                </span>
              </div>
            </motion.div>
          </div>

          {/* Editorial Details & Biography */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-panel-ivory p-8 sm:p-10 rounded-3xl border border-[#D7B77B]/35 relative overflow-hidden"
            >
              <div className="space-y-4">
                <span className="font-cinzel text-xs tracking-[0.3em] text-[#D7B77B] uppercase block">
                  Personal Identity
                </span>
                <h3 className="font-cinzel text-2xl sm:text-4xl font-bold text-[#FFFDF9] tracking-[0.15em] uppercase">
                  UMAR FAROOQ
                </h3>
                <p className="font-serif italic text-lg text-[#E9D6AE] leading-relaxed">
                  "Born on 30 November 2004, Umar Farooq has experienced many different chapters in his life.
                  He completed his Diploma in Mechanical Engineering and is currently working in Bangalore.
                  His journey continues through new responsibilities, experiences and opportunities."
                </p>
              </div>

              {/* Identity Fact Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 mt-8 border-t border-[#D7B77B]/20">
                <div className="flex items-start space-x-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="p-2.5 rounded-xl bg-[#430C1D] text-[#D7B77B]">
                    <FiCalendar className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-cinzel tracking-wider text-[#D7B77B] block uppercase">
                      Date of Birth
                    </span>
                    <span className="text-sm font-cinzel text-[#FFFDF9] font-medium tracking-wide">
                      30 November 2004
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="p-2.5 rounded-xl bg-[#430C1D] text-[#D7B77B]">
                    <FiAward className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-cinzel tracking-wider text-[#D7B77B] block uppercase">
                      Education
                    </span>
                    <span className="text-sm font-cinzel text-[#FFFDF9] font-medium tracking-wide">
                      Diploma in Mechanical Engg
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="p-2.5 rounded-xl bg-[#430C1D] text-[#D7B77B]">
                    <FiMapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-cinzel tracking-wider text-[#D7B77B] block uppercase">
                      Current Location
                    </span>
                    <span className="text-sm font-cinzel text-[#FFFDF9] font-medium tracking-wide">
                      Bangalore, India
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="p-2.5 rounded-xl bg-[#430C1D] text-[#D7B77B]">
                    <FiCompass className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-cinzel tracking-wider text-[#D7B77B] block uppercase">
                      Present Horizon
                    </span>
                    <span className="text-sm font-cinzel text-[#FFFDF9] font-medium tracking-wide">
                      Growth & Responsibility
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
