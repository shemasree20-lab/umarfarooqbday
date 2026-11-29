import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  note: string;
  pos: [number, number, number];
  color: string;
  isCenter?: boolean;
}

export const familyData: FamilyMember[] = [
  {
    id: 'mother',
    name: 'RESHMA',
    relation: 'Mother (Late)',
    note: 'An everlasting presence of unconditional love, grace, and eternal blessings in his heart.',
    pos: [0, 2.5, 0],
    color: '#E9D6AE',
  },
  {
    id: 'father',
    name: 'SUBHAN BASHA',
    relation: 'Father',
    note: 'The guiding pillar of resilience, strength, and quiet devotion to his children.',
    pos: [-3.2, -1.2, 0.5],
    color: '#D7B77B',
  },
  {
    id: 'sister1',
    name: 'NASREEN',
    relation: 'Sister (Married)',
    note: 'A source of warmth, shared roots, affection, and enduring familial bonds.',
    pos: [3.2, -0.6, 0.8],
    color: '#B88991',
  },
  {
    id: 'sister2',
    name: 'AFRRIN',
    relation: 'Sister (Married)',
    note: 'A cherished bond of companionship, laughter, and lifelong memories.',
    pos: [2.2, 1.8, -0.6],
    color: '#E7DCCE',
  },
  {
    id: 'umar',
    name: 'UMAR FAROOQ',
    relation: 'Central Anchor',
    note: 'The cherished son and brother, moving forward with quiet honor and deep family devotion.',
    pos: [0, -0.2, 0],
    color: '#FFFDF9',
    isCenter: true,
  },
];

interface FamilyConstellationProps {
  selectedId: string | null;
  onSelect: (member: FamilyMember) => void;
}

export const FamilyConstellation: React.FC<FamilyConstellationProps> = ({
  selectedId,
  onSelect,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  // Umar position is [0, -0.2, 0]
  const centerPos = new THREE.Vector3(0, -0.2, 0);

  // Connecting golden beam lines from center to each family member
  const lineGeometries = useMemo(() => {
    return familyData
      .filter((m) => !m.isCenter)
      .map((member) => {
        const points = [
          centerPos,
          new THREE.Vector3(...member.pos),
        ];
        return new THREE.BufferGeometry().setFromPoints(points);
      });
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Gentle orbital drift
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Golden connecting beams */}
      {lineGeometries.map((geo, idx) => (
        <line key={idx} geometry={geo}>
          <lineBasicMaterial
            color="#D7B77B"
            transparent
            opacity={0.45}
            linewidth={1.5}
          />
        </line>
      ))}

      {/* Orbit Rings around center */}
      <mesh rotation={[-Math.PI / 2.3, 0, 0]} position={[0, -0.2, 0]}>
        <ringGeometry args={[3.2, 3.23, 64]} />
        <meshBasicMaterial color="#D7B77B" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 3, 0.4, 0]} position={[0, -0.2, 0]}>
        <ringGeometry args={[2.5, 2.52, 64]} />
        <meshBasicMaterial color="#B88991" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>

      {/* Render Spheres */}
      {familyData.map((member) => {
        const isSelected = selectedId === member.id;
        const radius = member.isCenter ? 0.72 : 0.48;

        return (
          <group key={member.id} position={member.pos}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelect(member);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'default';
              }}
              scale={isSelected ? [1.25, 1.25, 1.25] : [1, 1, 1]}
            >
              <sphereGeometry args={[radius, 32, 32]} />
              <meshPhysicalMaterial
                color={member.color}
                transmission={0.88}
                roughness={0.12}
                metalness={0.1}
                ior={1.48}
                thickness={0.8}
                transparent
                opacity={0.9}
                emissive={member.color}
                emissiveIntensity={isSelected ? 0.8 : 0.25}
                clearcoat={1}
              />
            </mesh>

            {/* Inner Glowing Core */}
            <mesh scale={[radius * 0.4, radius * 0.4, radius * 0.4]}>
              <sphereGeometry args={[1, 16, 16]} />
              <meshBasicMaterial color="#FFFDF9" />
            </mesh>

            {/* 3D Label */}
            <Html
              position={[0, radius + 0.35, 0]}
              center
              distanceFactor={8}
              zIndexRange={[10, 0]}
            >
              <div
                onClick={() => onSelect(member)}
                className={`cursor-pointer whitespace-nowrap px-3 py-1 rounded-full text-xs font-cinzel transition-all duration-300 select-none ${
                  isSelected
                    ? 'bg-[#D7B77B] text-[#250710] font-bold shadow-lg scale-110'
                    : 'bg-[#250710]/70 text-[#F4EEE5] border border-[#D7B77B]/40 hover:border-[#D7B77B]'
                }`}
              >
                {member.name}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
