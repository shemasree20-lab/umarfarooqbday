import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export interface ChapterPortal {
  chapter: string;
  title: string;
  dateOrSubtitle: string;
  description: string;
  color: string;
  iconSymbol: string;
}

export const journeyChapters: ChapterPortal[] = [
  {
    chapter: 'CHAPTER 01',
    title: 'THE BEGINNING',
    dateOrSubtitle: '30 November 2004',
    description: 'A life begins. The first quiet steps into a world waiting with unwritten tomorrows.',
    color: '#D7B77B',
    iconSymbol: 'I',
  },
  {
    chapter: 'CHAPTER 02',
    title: 'EDUCATION',
    dateOrSubtitle: 'Diploma in Mechanical Engineering',
    description: 'Dedication, technical disciplines, engineering principles, and laying the groundwork for his future.',
    color: '#E9D6AE',
    iconSymbol: 'II',
  },
  {
    chapter: 'CHAPTER 03',
    title: 'THE CHALLENGES',
    dateOrSubtitle: 'Trials & Resilience',
    description: 'He has experienced difficult circumstances, academic setbacks and responsibilities that have shaped his journey.',
    color: '#5A102A',
    iconSymbol: 'III',
  },
  {
    chapter: 'CHAPTER 04',
    title: 'A LOSS THAT CHANGED EVERYTHING',
    dateOrSubtitle: 'In Loving Memory of Reshma',
    description: 'The loss of his mother, Reshma, became one of the most difficult chapters of his life.',
    color: '#B88991',
    iconSymbol: 'IV',
  },
  {
    chapter: 'CHAPTER 05',
    title: 'RESPONSIBILITY',
    dateOrSubtitle: 'Working in Bangalore',
    description: 'Today, he is working in Bangalore and continuing to build his life and support his family.',
    color: '#E7DCCE',
    iconSymbol: 'V',
  },
  {
    chapter: 'CHAPTER 06',
    title: 'THE UNWRITTEN FUTURE',
    dateOrSubtitle: 'Endless Horizons Ahead',
    description: 'His journey is still continuing. There are more opportunities, experiences and possibilities ahead.',
    color: '#FFFDF9',
    iconSymbol: 'VI',
  },
];

interface JourneyPortals3DProps {
  activeIndex: number;
}

export const JourneyPortals3D: React.FC<JourneyPortals3DProps> = ({ activeIndex }) => {
  const portalGroupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const crystalRef = useRef<THREE.Mesh>(null);

  const activeChapter = journeyChapters[activeIndex] || journeyChapters[0];

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (portalGroupRef.current) {
      portalGroupRef.current.rotation.y = Math.sin(time * 0.4) * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.4;
      ringRef.current.rotation.x = Math.sin(time * 0.8) * 0.2;
    }
    if (crystalRef.current) {
      crystalRef.current.rotation.y -= delta * 0.5;
    }
  });

  return (
    <group ref={portalGroupRef}>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.6}>
        {/* Outer Luminous Portal Ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[2.2, 0.08, 16, 64]} />
          <meshStandardMaterial
            color={activeChapter.color}
            metalness={0.8}
            roughness={0.2}
            emissive={activeChapter.color}
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Inner Crystal Monolith Shard */}
        <mesh ref={crystalRef} scale={[1, 1.6, 1]}>
          <octahedronGeometry args={[1.1, 0]} />
          <meshPhysicalMaterial
            color={activeChapter.color}
            transmission={0.85}
            roughness={0.1}
            metalness={0.2}
            ior={1.6}
            thickness={1.0}
            transparent
            opacity={0.85}
            clearcoat={1}
            emissive={activeChapter.color}
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Portal Atmosphere Light */}
        <pointLight
          color={activeChapter.color}
          intensity={4}
          distance={8}
        />

        {/* Orbiting Stardust Orbs */}
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i * Math.PI * 2) / 5;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 2.8, Math.sin(angle) * 1.8, Math.sin(angle * 3) * 0.5]}
              scale={[0.1, 0.1, 0.1]}
            >
              <sphereGeometry args={[1, 16, 16]} />
              <meshBasicMaterial color={activeChapter.color} />
            </mesh>
          );
        })}
      </Float>
    </group>
  );
};
