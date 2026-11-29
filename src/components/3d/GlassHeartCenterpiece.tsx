import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { createHeartShape, heartExtrudeSettings } from '../../utils/heartGeometry';

interface GlassHeartCenterpieceProps {
  isOpened: boolean;
  unfoldingProgress?: number;
}

export const GlassHeartCenterpiece: React.FC<GlassHeartCenterpieceProps> = ({ isOpened }) => {
  const heartGroupRef = useRef<THREE.Group>(null);
  const heartMeshRef = useRef<THREE.Mesh>(null);
  const ribbonMeshRef = useRef<THREE.Mesh>(null);
  const glowLightRef = useRef<THREE.PointLight>(null);
  const burstParticlesRef = useRef<THREE.Points>(null);

  // Heart Geometry
  const heartGeo = useMemo(() => {
    const shape = createHeartShape();
    const geo = new THREE.ExtrudeGeometry(shape, heartExtrudeSettings);
    geo.center();
    return geo;
  }, []);

  // Elegant curved satin ribbon geometry that wraps diagonally around the heart
  const ribbonGeo = useMemo(() => {
    const curvePoints: THREE.Vector3[] = [];
    const loops = 2.5;
    const totalPoints = 120;
    for (let i = 0; i <= totalPoints; i++) {
      const t = i / totalPoints;
      const angle = t * Math.PI * 2 * loops;
      const radius = 1.35 + Math.sin(t * Math.PI * 3) * 0.2;
      const x = Math.cos(angle) * radius;
      const y = (t - 0.5) * 2.8;
      const z = Math.sin(angle) * (radius * 0.75);
      curvePoints.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(curvePoints);
    return new THREE.TubeGeometry(curve, 90, 0.08, 12, false);
  }, []);

  // Burst particles when opened
  const { burstGeo } = useMemo(() => {
    const pCount = 80;
    const pos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const radius = 0.5 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pos[i * 3] = radius * Math.cos(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi);
      pos[i * 3 + 2] = radius * Math.cos(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return { burstGeo: geo };
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (heartGroupRef.current) {
      // Gentle idle sway
      heartGroupRef.current.rotation.y = Math.sin(time * 0.5) * 0.15;
      heartGroupRef.current.rotation.x = Math.cos(time * 0.3) * 0.08;
    }

    if (ribbonMeshRef.current) {
      if (isOpened) {
        // Ribbon unfolds and expands away smoothly
        ribbonMeshRef.current.scale.lerp(new THREE.Vector3(2.8, 2.8, 2.8), delta * 2);
        const mat = ribbonMeshRef.current.material as THREE.MeshStandardMaterial;
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, 0.15, delta * 2.5);
      } else {
        ribbonMeshRef.current.rotation.y += delta * 0.2;
      }
    }

    if (glowLightRef.current) {
      const targetIntensity = isOpened ? 12 : 3.5 + Math.sin(time * 2) * 1.5;
      glowLightRef.current.intensity = THREE.MathUtils.lerp(glowLightRef.current.intensity, targetIntensity, delta * 3);
    }

    if (heartMeshRef.current) {
      const targetScale = isOpened ? 1.45 : 1.35;
      heartMeshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 2);
    }

    if (burstParticlesRef.current && isOpened) {
      burstParticlesRef.current.rotation.y += delta * 0.3;
      const mat = burstParticlesRef.current.material as THREE.PointsMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, 0.8, delta * 3);
    }
  });

  return (
    <group ref={heartGroupRef}>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.6}>
        {/* Main Volumetric Glass Heart */}
        <mesh ref={heartMeshRef} geometry={heartGeo} scale={[1.35, 1.35, 1.35]}>
          <meshPhysicalMaterial
            color="#FFFDF9"
            emissive={isOpened ? "#E9D6AE" : "#430C1D"}
            emissiveIntensity={isOpened ? 0.7 : 0.2}
            roughness={0.08}
            metalness={0.05}
            transmission={0.92}
            ior={1.52}
            thickness={1.4}
            transparent={true}
            opacity={0.88}
            specularIntensity={1.2}
            specularColor="#E9D6AE"
            clearcoat={1.0}
            clearcoatRoughness={0.05}
          />
        </mesh>

        {/* Satin Burgundy Ribbon enveloping the heart */}
        <mesh ref={ribbonMeshRef} geometry={ribbonGeo}>
          <meshStandardMaterial
            color="#5A102A"
            roughness={0.35}
            metalness={0.65}
            transparent={true}
            opacity={0.95}
            emissive="#250710"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Inner Warm Champagne Light inside heart */}
        <pointLight
          ref={glowLightRef}
          color="#E9D6AE"
          intensity={4}
          distance={8}
          decay={2}
        />

        {/* Golden Outward Stardust on Open */}
        <points ref={burstParticlesRef} geometry={burstGeo}>
          <pointsMaterial
            size={0.07}
            color="#D7B77B"
            transparent={true}
            opacity={0.0}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* Floating subtle champagne accent beads */}
        {[0, 1, 2, 3].map((idx) => {
          const angle = (idx * Math.PI) / 2;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 2.2, Math.sin(angle) * 1.5, Math.sin(angle * 2) * 0.8]}
              scale={[0.12, 0.12, 0.12]}
            >
              <sphereGeometry args={[1, 24, 24]} />
              <meshPhysicalMaterial
                color="#E9D6AE"
                transmission={0.9}
                roughness={0.1}
                ior={1.5}
                emissive="#D7B77B"
                emissiveIntensity={0.4}
              />
            </mesh>
          );
        })}
      </Float>
    </group>
  );
};
