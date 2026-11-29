import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export const CrystalFlower: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const petalsRef = useRef<THREE.Group>(null);
  const stamenLightRef = useRef<THREE.PointLight>(null);

  // Elegant teardrop petal shape
  const petalGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(-0.45, 0.6, -0.6, 1.4, 0, 2.2);
    shape.bezierCurveTo(0.6, 1.4, 0.45, 0.6, 0, 0);

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 8,
      bevelSize: 0.04,
      bevelThickness: 0.04,
      curveSegments: 24,
    };
    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }, []);

  // Golden stamen particles
  const stamenParticles = useMemo(() => {
    const pCount = 35;
    const pos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.35;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = 0.2 + Math.random() * 0.3;
      pos[i * 3 + 2] = Math.sin(angle) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  // Floating gentle white/gold aura dust
  const auraGeo = useMemo(() => {
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 0.8 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pos[i * 3] = radius * Math.cos(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi);
      pos[i * 3 + 2] = radius * Math.cos(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.18;
    }

    if (petalsRef.current) {
      // Gentle petal breathing motion
      const breathe = 1 + Math.sin(time * 1.2) * 0.03;
      petalsRef.current.scale.set(breathe, breathe, breathe);
    }

    if (stamenLightRef.current) {
      stamenLightRef.current.intensity = 3 + Math.sin(time * 2) * 0.8;
    }
  });

  const petalCount = 8;
  const innerPetalCount = 6;

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.5}>
        <group ref={petalsRef}>
          {/* Outer Layer of Translucent Crystal Petals */}
          {Array.from({ length: petalCount }).map((_, i) => {
            const angle = (i * Math.PI * 2) / petalCount;
            return (
              <group
                key={`outer-${i}`}
                rotation={[0.55, 0, angle]}
              >
                <mesh geometry={petalGeo} scale={[1, 1, 1]} position={[0, 0.15, 0]}>
                  <meshPhysicalMaterial
                    color="#FFFDF9"
                    transmission={0.92}
                    roughness={0.08}
                    ior={1.5}
                    thickness={0.6}
                    transparent
                    opacity={0.85}
                    emissive="#E9D6AE"
                    emissiveIntensity={0.15}
                    clearcoat={1}
                  />
                </mesh>
              </group>
            );
          })}

          {/* Inner Layer of Delicate Petals */}
          {Array.from({ length: innerPetalCount }).map((_, i) => {
            const angle = (i * Math.PI * 2) / innerPetalCount + 0.35;
            return (
              <group
                key={`inner-${i}`}
                rotation={[0.3, 0, angle]}
              >
                <mesh geometry={petalGeo} scale={[0.75, 0.75, 0.75]} position={[0, 0.2, 0]}>
                  <meshPhysicalMaterial
                    color="#F4EEE5"
                    transmission={0.95}
                    roughness={0.05}
                    ior={1.52}
                    thickness={0.5}
                    transparent
                    opacity={0.9}
                    emissive="#FFFDF9"
                    emissiveIntensity={0.25}
                    clearcoat={1}
                  />
                </mesh>
              </group>
            );
          })}
        </group>

        {/* Golden Crystal Center / Pistil */}
        <mesh position={[0, 0.25, 0]}>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshPhysicalMaterial
            color="#D7B77B"
            emissive="#E9D6AE"
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>

        {/* Warm Golden Center Light */}
        <pointLight
          ref={stamenLightRef}
          color="#E9D6AE"
          intensity={3.5}
          distance={6}
          position={[0, 0.3, 0]}
        />

        {/* Stamen Stardust */}
        <points geometry={stamenParticles}>
          <pointsMaterial
            size={0.06}
            color="#FFFDF9"
            transparent
            opacity={0.9}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* Ethereal Floating Aura Dust */}
        <points geometry={auraGeo}>
          <pointsMaterial
            size={0.05}
            color="#E9D6AE"
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </Float>
    </group>
  );
};
