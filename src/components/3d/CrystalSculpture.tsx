import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { createHeartShape, heartExtrudeSettings } from '../../utils/heartGeometry';

export const CrystalSculpture: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Group>(null);

  const heartGeo = useMemo(() => {
    const shape = createHeartShape();
    const geo = new THREE.ExtrudeGeometry(shape, heartExtrudeSettings);
    geo.center();
    return geo;
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.25;
      groupRef.current.rotation.x = Math.sin(time * 0.4) * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.3;
      ringRef.current.rotation.x += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.25} floatIntensity={0.5}>
        {/* Crystal Heart Core */}
        <mesh geometry={heartGeo} scale={[1.2, 1.2, 1.2]}>
          <meshPhysicalMaterial
            color="#FFFDF9"
            transmission={0.92}
            roughness={0.06}
            metalness={0.08}
            ior={1.54}
            thickness={1.3}
            transparent
            opacity={0.88}
            emissive="#D7B77B"
            emissiveIntensity={0.25}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>

        {/* Champagne Light Core */}
        <pointLight color="#E9D6AE" intensity={3.5} distance={8} />

        {/* Floating Concentric Crystal Rings */}
        <group ref={ringRef}>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.9, 0.035, 16, 64]} />
            <meshStandardMaterial
              color="#D7B77B"
              metalness={0.9}
              roughness={0.15}
              emissive="#5A102A"
              emissiveIntensity={0.3}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
            <torusGeometry args={[2.3, 0.025, 16, 64]} />
            <meshStandardMaterial
              color="#E9D6AE"
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
};
