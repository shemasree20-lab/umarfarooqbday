import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface BuildingData {
  pos: [number, number, number];
  size: [number, number, number];
  color: string;
  hasLights: boolean;
}

export const BangaloreSkyline: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const lightsPointsRef = useRef<THREE.Points>(null);

  // Generate an elegant procedural skyline of geometric modern glass architectural monoliths
  const { buildings, windowLights } = useMemo(() => {
    const list: BuildingData[] = [];
    const lightPositions: number[] = [];

    const count = 38;
    for (let i = 0; i < count; i++) {
      const x = (i - count / 2) * 0.85 + (Math.sin(i * 1.5) * 0.3);
      const z = -2 - Math.random() * 4;
      const height = 1.5 + Math.random() * 4.5 + (Math.abs(x) < 4 ? 1.5 : 0);
      const width = 0.5 + Math.random() * 0.5;
      const depth = 0.5 + Math.random() * 0.5;

      const colors = ['#250710', '#430C1D', '#5A102A', '#1a040b'];
      const color = colors[i % colors.length];

      list.push({
        pos: [x, height / 2 - 3, z],
        size: [width, height, depth],
        color,
        hasLights: Math.random() > 0.25,
      });

      // Window lights
      const floors = Math.floor(height * 4);
      for (let f = 0; f < floors; f++) {
        if (Math.random() > 0.55) {
          const ly = -3 + f * 0.25 + 0.1;
          const lx = x + (Math.random() - 0.5) * (width * 0.8);
          const lz = z + depth / 2 + 0.02;
          lightPositions.push(lx, ly, lz);
        }
      }
    }

    const lightGeo = new THREE.BufferGeometry();
    lightGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(lightPositions), 3)
    );

    return { buildings: list, windowLights: lightGeo };
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Slow panoramic glide
      groupRef.current.position.x = Math.sin(state.clock.getElapsedTime() * 0.15) * 0.4;
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.04;
    }
    if (lightsPointsRef.current) {
      const mat = lightsPointsRef.current.material as THREE.PointsMaterial;
      mat.opacity = 0.75 + Math.sin(state.clock.getElapsedTime() * 3) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Twilight atmospheric lights */}
      <ambientLight intensity={0.4} color="#5A102A" />
      <directionalLight position={[5, 10, 5]} intensity={1.8} color="#E9D6AE" />
      <pointLight position={[0, 0, 2]} intensity={2.2} color="#D7B77B" />

      {/* Modern architectural buildings with glass & metal reflection */}
      {buildings.map((b, idx) => (
        <mesh key={idx} position={b.pos}>
          <boxGeometry args={b.size} />
          <meshPhysicalMaterial
            color={b.color}
            roughness={0.2}
            metalness={0.8}
            transmission={0.4}
            thickness={0.5}
            transparent
            opacity={0.85}
            reflectivity={0.9}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      ))}

      {/* Golden evening window lights */}
      <points ref={lightsPointsRef} geometry={windowLights}>
        <pointsMaterial
          size={0.07}
          color="#E9D6AE"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* City Ground Reflection Plane */}
      <mesh position={[0, -3.01, -3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 30]} />
        <meshStandardMaterial
          color="#250710"
          roughness={0.15}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
};
