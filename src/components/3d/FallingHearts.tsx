import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createHeartShape, heartExtrudeSettings } from '../../utils/heartGeometry';

interface FallingHeartData {
  pos: [number, number, number];
  rot: [number, number, number];
  speed: number;
  swaySpeed: number;
  swayDist: number;
  scale: number;
  rotSpeed: [number, number, number];
  color: string;
}

export const FallingHearts: React.FC<{ count?: number }> = ({ count = 28 }) => {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Cache geometry once
  const heartGeo = useMemo(() => {
    const shape = createHeartShape();
    const geo = new THREE.ExtrudeGeometry(shape, heartExtrudeSettings);
    geo.center();
    return geo;
  }, []);

  // Soft champagne and rose colors
  const colors = useMemo(() => ['#E9D6AE', '#D7B77B', '#B88991', '#F4EEE5', '#E7DCCE'], []);

  const heartsData = useMemo<FallingHeartData[]>(() => {
    const data: FallingHeartData[] = [];
    for (let i = 0; i < count; i++) {
      data.push({
        pos: [
          (Math.random() - 0.5) * 16,
          Math.random() * 14 - 3,
          (Math.random() - 0.5) * 10 - 2, // kept somewhat behind front plane so text remains crisp
        ],
        rot: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        ],
        speed: 0.008 + Math.random() * 0.012,
        swaySpeed: 0.6 + Math.random() * 0.8,
        swayDist: 0.005 + Math.random() * 0.008,
        scale: 0.12 + Math.random() * 0.16,
        rotSpeed: [
          (Math.random() - 0.5) * 0.015,
          (Math.random() - 0.5) * 0.015,
          (Math.random() - 0.5) * 0.015,
        ],
        color: colors[i % colors.length]
      });
    }
    return data;
  }, [count, colors]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    heartsData.forEach((heart, i) => {
      const mesh = meshRefs.current[i];
      if (!mesh) return;

      // Slow falling
      heart.pos[1] -= heart.speed;
      // Gentle sideways wave
      heart.pos[0] += Math.sin(time * heart.swaySpeed + i) * heart.swayDist;

      // Subtle rotation
      mesh.rotation.x += heart.rotSpeed[0];
      mesh.rotation.y += heart.rotSpeed[1];
      mesh.rotation.z += heart.rotSpeed[2];

      // Respawn at top if fallen below view
      if (heart.pos[1] < -8) {
        heart.pos[1] = 8;
        heart.pos[0] = (Math.random() - 0.5) * 16;
      }

      mesh.position.set(heart.pos[0], heart.pos[1], heart.pos[2]);
    });
  });

  return (
    <group>
      {heartsData.map((heart, idx) => (
        <mesh
          key={idx}
          ref={(el) => (meshRefs.current[idx] = el)}
          geometry={heartGeo}
          position={heart.pos}
          rotation={heart.rot}
          scale={[heart.scale, heart.scale, heart.scale]}
        >
          <meshPhysicalMaterial
            color={heart.color}
            transparent={true}
            opacity={0.65}
            roughness={0.15}
            metalness={0.1}
            transmission={0.8}
            ior={1.45}
            thickness={0.5}
            specularIntensity={1.0}
            emissive={heart.color}
            emissiveIntensity={0.15}
          />
        </mesh>
      ))}
    </group>
  );
};
