import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Floating3DBowProps {
  position?: [number, number, number];
  scale?: number;
  rotation?: [number, number, number];
  color?: string;
  speed?: number;
}

export const Floating3DBow: React.FC<Floating3DBowProps> = ({
  position = [0, 0, 0],
  scale = 1,
  rotation = [0, 0, 0],
  color = '#5A102A',
  speed = 1,
}) => {
  const bowRef = useRef<THREE.Group>(null);

  // Ribbon loop geometries
  const leftLoopGeo = useMemo(() => new THREE.TorusGeometry(0.35, 0.09, 16, 32, Math.PI * 1.8), []);
  const rightLoopGeo = useMemo(() => new THREE.TorusGeometry(0.35, 0.09, 16, 32, Math.PI * 1.8), []);

  // Center knot
  const knotGeo = useMemo(() => new THREE.SphereGeometry(0.16, 16, 16), []);

  // Hanging tails
  const tailGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.08, 0);
    shape.lineTo(0.08, 0);
    shape.lineTo(0.12, -0.7);
    shape.lineTo(0, -0.55); // notched V ribbon cut
    shape.lineTo(-0.12, -0.7);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false });
  }, []);

  useFrame((state, delta) => {
    if (bowRef.current) {
      bowRef.current.rotation.y += delta * 0.3 * speed;
      bowRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * speed + position[0]) * 0.15;
    }
  });

  return (
    <group ref={bowRef} position={position} scale={[scale, scale, scale]} rotation={rotation}>
      {/* Center Satin Knot */}
      <mesh geometry={knotGeo} scale={[1.2, 1, 0.8]}>
        <meshStandardMaterial
          color={color}
          roughness={0.25}
          metalness={0.65}
          emissive="#250710"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Left Loop */}
      <mesh
        geometry={leftLoopGeo}
        position={[-0.32, 0.12, 0]}
        rotation={[0.2, 0.4, 0.5]}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.25}
          metalness={0.65}
          emissive="#250710"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Right Loop */}
      <mesh
        geometry={rightLoopGeo}
        position={[0.32, 0.12, 0]}
        rotation={[-0.2, -0.4, -0.5]}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.25}
          metalness={0.65}
          emissive="#250710"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Left Hanging Tail */}
      <mesh
        geometry={tailGeo}
        position={[-0.1, -0.05, 0.02]}
        rotation={[0.15, 0.2, 0.3]}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.6}
        />
      </mesh>

      {/* Right Hanging Tail */}
      <mesh
        geometry={tailGeo}
        position={[0.1, -0.05, 0.02]}
        rotation={[-0.15, -0.2, -0.3]}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.6}
        />
      </mesh>
    </group>
  );
};
