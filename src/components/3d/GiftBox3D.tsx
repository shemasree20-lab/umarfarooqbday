import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { createHeartShape, heartExtrudeSettings } from '../../utils/heartGeometry';

interface GiftBox3DProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const GiftBox3D: React.FC<GiftBox3DProps> = ({ isOpen, onOpen }) => {
  const boxGroupRef = useRef<THREE.Group>(null);
  const lidGroupRef = useRef<THREE.Group>(null);
  const ribbonGroupRef = useRef<THREE.Group>(null);
  const innerLightRef = useRef<THREE.PointLight>(null);
  const heartsGroupRef = useRef<THREE.Group>(null);

  // Tiny hearts floating up when opened
  const heartGeo = useMemo(() => {
    const shape = createHeartShape();
    const geo = new THREE.ExtrudeGeometry(shape, heartExtrudeSettings);
    geo.center();
    return geo;
  }, []);

  const floatingHeartsData = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => ({
      pos: [
        (Math.random() - 0.5) * 1.8,
        0.5 + Math.random() * 0.5,
        (Math.random() - 0.5) * 1.8,
      ] as [number, number, number],
      speed: 0.015 + Math.random() * 0.02,
      scale: 0.08 + Math.random() * 0.08,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      idx: i,
    }));
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (boxGroupRef.current) {
      if (!isOpen) {
        boxGroupRef.current.rotation.y = Math.sin(time * 0.5) * 0.2;
      } else {
        boxGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          boxGroupRef.current.rotation.y,
          0.3,
          delta * 2
        );
      }
    }

    // Lid opening animation
    if (lidGroupRef.current) {
      const targetLidY = isOpen ? 2.4 : 0.95;
      const targetLidRotX = isOpen ? -0.8 : 0;
      lidGroupRef.current.position.y = THREE.MathUtils.lerp(
        lidGroupRef.current.position.y,
        targetLidY,
        delta * 3
      );
      lidGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        lidGroupRef.current.rotation.x,
        targetLidRotX,
        delta * 3
      );
    }

    // Ribbon unfolding
    if (ribbonGroupRef.current) {
      const targetRibbonScale = isOpen ? 0.01 : 1;
      ribbonGroupRef.current.scale.lerp(
        new THREE.Vector3(targetRibbonScale, targetRibbonScale, targetRibbonScale),
        delta * 4
      );
    }

    // Inner warm light
    if (innerLightRef.current) {
      const targetIntensity = isOpen ? 15 : 2;
      innerLightRef.current.intensity = THREE.MathUtils.lerp(
        innerLightRef.current.intensity,
        targetIntensity,
        delta * 4
      );
    }

    // Floating glass hearts rising on open
    if (heartsGroupRef.current && isOpen) {
      heartsGroupRef.current.children.forEach((child, i) => {
        const item = floatingHeartsData[i];
        if (item) {
          child.position.y += item.speed;
          child.rotation.y += item.rotSpeed;
          child.rotation.z += item.rotSpeed * 0.5;
          if (child.position.y > 4.5) {
            child.position.y = 0.5;
          }
        }
      });
    }
  });

  return (
    <group ref={boxGroupRef} position={[0, -0.4, 0]}>
      <Float speed={isOpen ? 0.5 : 2} rotationIntensity={0.2} floatIntensity={0.4}>
        {/* Box Base (Glass Body with Gold Trim) */}
        <mesh
          position={[0, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'default';
          }}
        >
          <boxGeometry args={[2.2, 1.8, 2.2]} />
          <meshPhysicalMaterial
            color="#FFFDF9"
            transmission={0.88}
            roughness={0.12}
            metalness={0.15}
            ior={1.5}
            thickness={1.2}
            transparent
            opacity={0.8}
            reflectivity={0.9}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Base Gold Trim Edges */}
        <lineSegments position={[0, 0, 0]}>
          <edgesGeometry args={[new THREE.BoxGeometry(2.22, 1.82, 2.22)]} />
          <lineBasicMaterial color="#D7B77B" linewidth={2} />
        </lineSegments>

        {/* Internal Glow Light */}
        <pointLight
          ref={innerLightRef}
          color="#E9D6AE"
          intensity={2}
          distance={10}
          position={[0, 0.4, 0]}
        />

        {/* Box Lid */}
        <group ref={lidGroupRef} position={[0, 0.95, 0]}>
          <mesh
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
          >
            <boxGeometry args={[2.32, 0.35, 2.32]} />
            <meshPhysicalMaterial
              color="#FFFDF9"
              transmission={0.85}
              roughness={0.1}
              metalness={0.15}
              ior={1.5}
              thickness={1.0}
              transparent
              opacity={0.85}
              reflectivity={0.9}
              clearcoat={1}
            />
          </mesh>
          <lineSegments position={[0, 0, 0]}>
            <edgesGeometry args={[new THREE.BoxGeometry(2.34, 0.37, 2.34)]} />
            <lineBasicMaterial color="#D7B77B" linewidth={2} />
          </lineSegments>

          {/* Satin Burgundy Ribbon on Lid */}
          <group ref={ribbonGroupRef}>
            <mesh position={[0, 0.2, 0]}>
              <boxGeometry args={[0.3, 0.08, 2.34]} />
              <meshStandardMaterial color="#5A102A" roughness={0.3} metalness={0.6} />
            </mesh>
            <mesh position={[0, 0.2, 0]}>
              <boxGeometry args={[2.34, 0.08, 0.3]} />
              <meshStandardMaterial color="#5A102A" roughness={0.3} metalness={0.6} />
            </mesh>
            {/* Satin Bow Knot Centerpiece */}
            <mesh position={[0, 0.4, 0]}>
              <sphereGeometry args={[0.22, 16, 16]} />
              <meshStandardMaterial color="#5A102A" roughness={0.3} metalness={0.7} />
            </mesh>
            {/* Bow Loops */}
            <mesh position={[-0.35, 0.45, 0]} rotation={[0, 0, 0.4]}>
              <torusGeometry args={[0.28, 0.09, 12, 24]} />
              <meshStandardMaterial color="#5A102A" roughness={0.3} metalness={0.7} />
            </mesh>
            <mesh position={[0.35, 0.45, 0]} rotation={[0, 0, -0.4]}>
              <torusGeometry args={[0.28, 0.09, 12, 24]} />
              <meshStandardMaterial color="#5A102A" roughness={0.3} metalness={0.7} />
            </mesh>
          </group>
        </group>

        {/* Tiny Floating Hearts Rising Out */}
        <group ref={heartsGroupRef}>
          {floatingHeartsData.map((h, i) => (
            <mesh
              key={i}
              geometry={heartGeo}
              position={h.pos}
              scale={[h.scale, h.scale, h.scale]}
              visible={isOpen}
            >
              <meshPhysicalMaterial
                color="#E9D6AE"
                transmission={0.9}
                roughness={0.1}
                ior={1.45}
                transparent
                opacity={0.8}
                emissive="#D7B77B"
                emissiveIntensity={0.5}
              />
            </mesh>
          ))}
        </group>

        {/* Satin Ribbons along Box Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.28, 1.82, 2.22]} />
          <meshStandardMaterial color="#5A102A" roughness={0.3} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.22, 1.82, 0.28]} />
          <meshStandardMaterial color="#5A102A" roughness={0.3} metalness={0.6} />
        </mesh>
      </Float>
    </group>
  );
};
