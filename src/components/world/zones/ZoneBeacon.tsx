"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function ZoneBeacon({
  position,
  color,
  isActive,
  onSelect,
}: {
  position: [number, number, number];
  color: string;
  isActive: boolean;
  onSelect?: () => void;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const markerRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      const s = isActive ? 1.08 + Math.sin(clock.elapsedTime * 5) * 0.06 : 1;
      ringRef.current.scale.set(s, s, 1);
    }
    if (markerRef.current) {
      markerRef.current.position.y = 9.2 + Math.sin(clock.elapsedTime * 2.5) * 0.45;
      markerRef.current.rotation.y += 0.02;
    }
  });

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.();
      }}
    >
      {/* Ground Interaction Ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <ringGeometry args={[7.8, 8.4, 36]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isActive ? 2.4 : 0.75}
          transparent
          opacity={isActive ? 0.95 : 0.55}
        />
      </mesh>

      {/* Floating Destination Marker Diamond */}
      <mesh ref={markerRef} position={[0, 9.2, 0]}>
        <octahedronGeometry args={[0.75, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isActive ? 2.2 : 1.1}
        />
      </mesh>
    </group>
  );
}
