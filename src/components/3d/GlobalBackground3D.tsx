import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Floating3DBow } from './Floating3DBow';
import { createHeartShape, heartExtrudeSettings } from '../../utils/heartGeometry';

// Interactive Click Spawner: spawns 3D hearts & bows on click
interface ClickSparkle {
  id: number;
  pos: [number, number, number];
  speed: number;
  rotSpeed: number;
  scale: number;
  type: 'heart' | 'bow';
}

const BackgroundScene: React.FC = () => {
  const { mouse } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const starsRef = useRef<THREE.Points>(null);
  const [clickSpawns, setClickSpawns] = useState<ClickSparkle[]>([]);
  const scrollYRef = useRef<number>(0);

  // Pre-generate 3D star positions matching user's sparkling stars reference image
  const [starPositions, starColors] = useMemo(() => {
    const count = 380;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#D7B77B'), // Champagne Gold
      new THREE.Color('#FFFDF9'), // Pure Warm White Sparkle
      new THREE.Color('#E9D6AE'), // Soft Gold
      new THREE.Color('#B88991'), // Rose
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 32;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 45;
      pos[i * 3 + 2] = -4 - Math.random() * 16;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  // Heart Geometry for 3D Pookie hearts
  const heartGeo = useMemo(() => {
    const shape = createHeartShape();
    const geo = new THREE.ExtrudeGeometry(shape, heartExtrudeSettings);
    geo.center();
    return geo;
  }, []);

  // Floating ambient 3D bows placed across depth layers
  const bowsData = useMemo(() => {
    return [
      { pos: [-4.5, 3.2, -3] as [number, number, number], scale: 0.65, speed: 0.8 },
      { pos: [5.2, 2.5, -4] as [number, number, number], scale: 0.55, speed: 1.1 },
      { pos: [-3.8, -4.5, -5] as [number, number, number], scale: 0.7, speed: 0.9 },
      { pos: [4.2, -5.2, -3.5] as [number, number, number], scale: 0.6, speed: 1.2 },
      { pos: [0, 6.5, -6] as [number, number, number], scale: 0.8, speed: 0.7 },
      { pos: [-5.5, 0.5, -4] as [number, number, number], scale: 0.5, speed: 1.0 },
      { pos: [5.8, -1.2, -5] as [number, number, number], scale: 0.65, speed: 0.85 },
      { pos: [-2.2, 8.5, -5] as [number, number, number], scale: 0.7, speed: 0.95 },
      { pos: [2.8, -9.2, -4.5] as [number, number, number], scale: 0.6, speed: 1.05 },
    ];
  }, []);

  // Floating ambient glass hearts
  const heartsData = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => ({
      pos: [
        (Math.random() - 0.5) * 24,
        (Math.random() - 0.5) * 32,
        -2 - Math.random() * 9,
      ] as [number, number, number],
      speed: 0.005 + Math.random() * 0.008,
      sway: 0.4 + Math.random() * 0.6,
      scale: 0.12 + Math.random() * 0.16,
      rotSpeed: (Math.random() - 0.5) * 0.02,
    }));
  }, []);

  // Track window scroll
  useEffect(() => {
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle global click to spawn interactive 3D Pookie elements
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      // Map screen coords to 3D world coords roughly
      const x = (e.clientX / window.innerWidth) * 16 - 8;
      const y = -(e.clientY / window.innerHeight) * 12 + 6;

      const newSpawns: ClickSparkle[] = [
        {
          id: Date.now() + Math.random(),
          pos: [x + (Math.random() - 0.5) * 0.8, y, -1],
          speed: 0.03 + Math.random() * 0.03,
          rotSpeed: (Math.random() - 0.5) * 0.05,
          scale: 0.18 + Math.random() * 0.1,
          type: Math.random() > 0.4 ? 'heart' : 'bow',
        },
        {
          id: Date.now() + Math.random() + 1,
          pos: [x + (Math.random() - 0.5) * 1.2, y - 0.3, -1.5],
          speed: 0.025 + Math.random() * 0.02,
          rotSpeed: (Math.random() - 0.5) * 0.05,
          scale: 0.14 + Math.random() * 0.08,
          type: 'heart',
        },
      ];

      setClickSpawns((prev) => [...prev.slice(-25), ...newSpawns]);
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Smooth scroll depth parallax
    if (groupRef.current) {
      const targetScrollY = (scrollYRef.current * 0.0025);
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        mouse.y * 0.5 + (targetScrollY % 6) - 3,
        delta * 2
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        mouse.x * 0.7,
        delta * 2
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.x * 0.1,
        delta * 1.5
      );
    }

    // Twinkling stars
    if (starsRef.current) {
      starsRef.current.rotation.y = time * 0.015;
    }

    // Animate click-spawned 3D pookie objects rising up
    setClickSpawns((prev) =>
      prev
        .map((item) => ({
          ...item,
          pos: [item.pos[0], item.pos[1] + item.speed, item.pos[2]],
        }))
        .filter((item) => item.pos[1] < 12)
    );
  });

  return (
    <group ref={groupRef}>
      {/* Ambient Lighting for 3D Satin & Glass */}
      <ambientLight intensity={0.6} color="#430C1D" />
      <directionalLight position={[5, 10, 5]} intensity={1.8} color="#FFFDF9" />
      <pointLight position={[-6, -4, 2]} intensity={1.5} color="#D7B77B" />
      <pointLight position={[6, 4, -2]} intensity={1.2} color="#5A102A" />

      {/* Real 3D Sparkling Stars */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[starColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          vertexColors
          transparent
          opacity={0.88}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Floating 3D Satin Burgundy Bows */}
      {bowsData.map((bow, i) => (
        <Floating3DBow
          key={i}
          position={bow.pos}
          scale={bow.scale}
          color="#5A102A"
          speed={bow.speed}
        />
      ))}

      {/* Floating Ambient 3D Glass Hearts */}
      {heartsData.map((heart, i) => (
        <mesh
          key={i}
          geometry={heartGeo}
          position={heart.pos}
          scale={[heart.scale, heart.scale, heart.scale]}
          rotation={[0.3, (i * Math.PI) / 4, 0]}
        >
          <meshPhysicalMaterial
            color="#FFFDF9"
            emissive="#D7B77B"
            emissiveIntensity={0.2}
            transmission={0.85}
            roughness={0.1}
            ior={1.48}
            transparent
            opacity={0.65}
          />
        </mesh>
      ))}

      {/* Interactive Click-Spawned 3D Pookie Elements */}
      {clickSpawns.map((item) =>
        item.type === 'bow' ? (
          <Floating3DBow
            key={item.id}
            position={item.pos}
            scale={item.scale * 1.5}
            color="#D7B77B"
            speed={2}
          />
        ) : (
          <mesh
            key={item.id}
            geometry={heartGeo}
            position={item.pos}
            scale={[item.scale, item.scale, item.scale]}
            rotation={[0, item.pos[1] * 2, 0]}
          >
            <meshPhysicalMaterial
              color="#D7B77B"
              emissive="#FFFDF9"
              emissiveIntensity={0.6}
              transmission={0.9}
              roughness={0.08}
              transparent
              opacity={0.85}
            />
          </mesh>
        )
      )}
    </group>
  );
};

export const GlobalBackground3D: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* User's custom background texture foundation */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-65 mix-blend-multiply transition-opacity duration-700"
        style={{ backgroundImage: `url('/assets/burgundy-bows-bg.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#250710]/80 via-transparent to-[#250710]/90" />

      {/* Fullscreen Three.js 3D Environment Canvas */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 7], fov: 48 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <BackgroundScene />
        </Canvas>
      </div>
    </div>
  );
};
