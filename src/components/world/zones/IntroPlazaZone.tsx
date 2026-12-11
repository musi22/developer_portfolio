"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BlockLetters3D } from "@/components/world/zones/BlockLetters3D";
import { ZoneBeacon } from "@/components/world/zones/ZoneBeacon";

export function IntroPlazaZone({
  isActive,
  onSelect,
}: {
  isActive: boolean;
  onSelect: () => void;
}) {
  const monolithRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (monolithRef.current) {
      monolithRef.current.rotation.y = clock.elapsedTime * 0.45;
    }
  });

  return (
    <group position={[0, 0, 2]} name="zone-intro-plaza">
      {/* Plaza Circular Platform */}
      <mesh receiveShadow position={[0, 0.04, 0]}>
        <cylinderGeometry args={[11, 11.5, 0.08, 32]} />
        <meshStandardMaterial color="#162336" roughness={0.6} />
      </mesh>

      {/* Main Pedestal */}
      <mesh castShadow receiveShadow position={[0, 0.75, 0]}>
        <boxGeometry args={[14.5, 1.5, 5.2]} />
        <meshStandardMaterial color="#1E293B" roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Giant Physical 3D Typography: RASHMI SHAW */}
      <BlockLetters3D
        text="RASHMI SHAW"
        position={[0, 2.0, 0.6]}
        blockSize={0.22}
        color="#F8FAFC"
        emissive="#60A5FA"
      />

      {/* Rotating RS Monolith */}
      <mesh ref={monolithRef} castShadow position={[-5.8, 3.1, 1.8]}>
        <octahedronGeometry args={[0.95, 0]} />
        <meshStandardMaterial
          color="#A78BFA"
          emissive="#A78BFA"
          emissiveIntensity={1.1}
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>

      {/* Resume Kiosk */}
      <group position={[5.8, 0, 2.2]}>
        <mesh castShadow position={[0, 1.25, 0]}>
          <boxGeometry args={[1.4, 2.5, 0.9]} />
          <meshStandardMaterial color="#0F172A" metalness={0.5} />
        </mesh>
        <mesh position={[0, 1.55, 0.47]}>
          <planeGeometry args={[1.05, 1.3]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={1.2}
          />
        </mesh>
      </group>

      {/* Directional Road Signpost */}
      <group position={[-8.2, 0, 7.2]}>
        <mesh castShadow position={[0, 1.8, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 3.6, 8]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
        <mesh position={[-0.7, 3.1, 0]}>
          <boxGeometry args={[1.6, 0.36, 0.14]} />
          <meshStandardMaterial color="#4ADE80" emissive="#4ADE80" emissiveIntensity={0.45} />
        </mesh>
        <mesh position={[0.7, 2.6, 0]}>
          <boxGeometry args={[1.6, 0.36, 0.14]} />
          <meshStandardMaterial color="#A78BFA" emissive="#A78BFA" emissiveIntensity={0.45} />
        </mesh>
      </group>

      <ZoneBeacon
        position={[0, 0, 0]}
        color="#60A5FA"
        isActive={isActive}
        onSelect={onSelect}
      />
    </group>
  );
}
