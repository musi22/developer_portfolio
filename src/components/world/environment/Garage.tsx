"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GarageProps {
  doorOpenRef: React.MutableRefObject<number>;
  lightsLitRef: React.MutableRefObject<number>;
}

export function Garage({ doorOpenRef, lightsLitRef }: GarageProps) {
  const doorRef = useRef<THREE.Mesh>(null);
  const strip1Ref = useRef<THREE.MeshStandardMaterial>(null);
  const strip2Ref = useRef<THREE.MeshStandardMaterial>(null);
  const strip3Ref = useRef<THREE.MeshStandardMaterial>(null);
  const strip4Ref = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(() => {
    const openProgress = doorOpenRef.current;
    if (doorRef.current) {
      // Slide upward cleanly from y=1.9 to y=5.1
      doorRef.current.position.y = 1.9 + openProgress * 3.2;
      doorRef.current.scale.y = Math.max(0.05, 1 - openProgress * 0.9);
    }

    const lit = lightsLitRef.current;
    const refs = [strip1Ref, strip2Ref, strip3Ref, strip4Ref];
    refs.forEach((matRef, idx) => {
      if (matRef.current) {
        matRef.current.emissiveIntensity = lit >= idx + 1 ? 2.4 : 0.05;
      }
    });
  });

  return (
    <group position={[0, 0, 38.5]} name="startup-garage">
      {/* Floor Pad */}
      <mesh receiveShadow position={[0, 0.03, 0]}>
        <boxGeometry args={[9.4, 0.06, 9.2]} />
        <meshStandardMaterial color="#1E293B" roughness={0.7} />
      </mesh>

      {/* Glowing Charging Bay Outline */}
      <mesh position={[0, 0.07, -0.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.3, 2.55, 24]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.2} />
      </mesh>

      {/* West Wall */}
      <mesh castShadow receiveShadow position={[-4.5, 2.1, 0]}>
        <boxGeometry args={[0.7, 4.2, 8.6]} />
        <meshStandardMaterial color="#1E293B" roughness={0.55} />
      </mesh>

      {/* East Wall */}
      <mesh castShadow receiveShadow position={[4.5, 2.1, 0]}>
        <boxGeometry args={[0.7, 4.2, 8.6]} />
        <meshStandardMaterial color="#1E293B" roughness={0.55} />
      </mesh>

      {/* Back South Wall */}
      <mesh castShadow receiveShadow position={[0, 2.1, 4.0]}>
        <boxGeometry args={[9.7, 4.2, 0.7]} />
        <meshStandardMaterial color="#111C2C" roughness={0.55} />
      </mesh>

      {/* Roof */}
      <mesh castShadow receiveShadow position={[0, 4.35, 0]}>
        <boxGeometry args={[9.8, 0.45, 9.0]} />
        <meshStandardMaterial color="#312E81" roughness={0.45} metalness={0.25} />
      </mesh>

      {/* 4 Sequential Light Strips */}
      <mesh position={[-2.6, 4.08, -2.5]}>
        <boxGeometry args={[2.2, 0.08, 0.25]} />
        <meshStandardMaterial ref={strip1Ref} color="#E0F2FE" emissive="#38BDF8" emissiveIntensity={0.1} />
      </mesh>
      <mesh position={[2.6, 4.08, -2.5]}>
        <boxGeometry args={[2.2, 0.08, 0.25]} />
        <meshStandardMaterial ref={strip2Ref} color="#E0F2FE" emissive="#38BDF8" emissiveIntensity={0.1} />
      </mesh>
      <mesh position={[-2.6, 4.08, 1.0]}>
        <boxGeometry args={[2.2, 0.08, 0.25]} />
        <meshStandardMaterial ref={strip3Ref} color="#EDE9FE" emissive="#A78BFA" emissiveIntensity={0.1} />
      </mesh>
      <mesh position={[2.6, 4.08, 1.0]}>
        <boxGeometry args={[2.2, 0.08, 0.25]} />
        <meshStandardMaterial ref={strip4Ref} color="#EDE9FE" emissive="#A78BFA" emissiveIntensity={0.1} />
      </mesh>

      {/* Animated Shutter Door on North Exit (-Z) */}
      <mesh ref={doorRef} castShadow position={[0, 1.9, -4.15]}>
        <boxGeometry args={[8.2, 3.7, 0.22]} />
        <meshStandardMaterial color="#475569" metalness={0.55} roughness={0.35} />
      </mesh>
    </group>
  );
}
