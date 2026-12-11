"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ZoneBeacon } from "@/components/world/zones/ZoneBeacon";

export function MCPShieldZone({
  isActive,
  onSelect,
}: {
  isActive: boolean;
  onSelect: () => void;
}) {
  const shieldRef = useRef<THREE.Mesh>(null);
  const leftGateRef = useRef<THREE.Mesh>(null);
  const rightGateRef = useRef<THREE.Mesh>(null);
  const greenBeaconRef = useRef<THREE.MeshStandardMaterial>(null);
  const redBeaconRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (shieldRef.current) {
      shieldRef.current.position.y = 5.4 + Math.sin(t * 2) * 0.25;
      shieldRef.current.rotation.y = t * 0.55;
    }

    const gateShift = isActive ? 1.8 : 0.35 + Math.sin(t * 0.7) * 0.25;
    if (leftGateRef.current) leftGateRef.current.position.z = -1.7 - gateShift;
    if (rightGateRef.current) rightGateRef.current.position.z = 1.7 + gateShift;

    const allowPhase = Math.sin(t * 1.8) > 0;
    if (greenBeaconRef.current) {
      greenBeaconRef.current.emissiveIntensity = isActive || allowPhase ? 2.4 : 0.25;
    }
    if (redBeaconRef.current) {
      redBeaconRef.current.emissiveIntensity = !isActive && !allowPhase ? 2.4 : 0.25;
    }
  });

  return (
    <group position={[46, 0, -6]} name="zone-mcpshield">
      {/* Fortress Base */}
      <mesh receiveShadow position={[0, 0.08, 0]}>
        <cylinderGeometry args={[10.5, 11, 0.16, 8]} />
        <meshStandardMaterial color="#111C2C" roughness={0.6} />
      </mesh>

      {/* Fortress Security Walls (North, South, East) */}
      <mesh castShadow receiveShadow position={[0, 1.9, -7.2]}>
        <boxGeometry args={[12, 3.8, 1.1]} />
        <meshStandardMaterial color="#1E293B" roughness={0.5} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 1.9, 7.2]}>
        <boxGeometry args={[12, 3.8, 1.1]} />
        <meshStandardMaterial color="#1E293B" roughness={0.5} />
      </mesh>
      <mesh castShadow receiveShadow position={[7.2, 1.9, 0]}>
        <boxGeometry args={[1.1, 3.8, 15.2]} />
        <meshStandardMaterial color="#1E293B" roughness={0.5} />
      </mesh>

      {/* Animated West Access Checkpoint Gates */}
      <mesh ref={leftGateRef} castShadow position={[-6.8, 1.6, -2.0]}>
        <boxGeometry args={[0.4, 3.2, 3.0]} />
        <meshStandardMaterial color="#475569" metalness={0.5} />
      </mesh>
      <mesh ref={rightGateRef} castShadow position={[-6.8, 1.6, 2.0]}>
        <boxGeometry args={[0.4, 3.2, 3.0]} />
        <meshStandardMaterial color="#475569" metalness={0.5} />
      </mesh>

      {/* Policy Engine Control Room */}
      <mesh castShadow receiveShadow position={[0, 2.3, 0]}>
        <boxGeometry args={[6.2, 4.6, 6.2]} />
        <meshStandardMaterial color="#1E1B4B" roughness={0.35} metalness={0.25} />
      </mesh>

      {/* Rotating Shield Monument */}
      <mesh ref={shieldRef} castShadow position={[0, 5.4, 0]}>
        <octahedronGeometry args={[1.55, 0]} />
        <meshStandardMaterial
          color="#C4B5FD"
          emissive="#A78BFA"
          emissiveIntensity={1.3}
          metalness={0.45}
          roughness={0.2}
        />
      </mesh>

      {/* Green / Red Authorization Beacons */}
      <mesh position={[-3.3, 4.1, -2.4]}>
        <sphereGeometry args={[0.42, 12, 12]} />
        <meshStandardMaterial
          ref={greenBeaconRef}
          color="#4ADE80"
          emissive="#4ADE80"
          emissiveIntensity={2.0}
        />
      </mesh>
      <mesh position={[-3.3, 4.1, 2.4]}>
        <sphereGeometry args={[0.42, 12, 12]} />
        <meshStandardMaterial
          ref={redBeaconRef}
          color="#F87171"
          emissive="#EF4444"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* SHA-256 Audit Ledger Terminal */}
      <group position={[-3.2, 0, 4.5]}>
        <mesh castShadow position={[0, 1.3, 0]}>
          <boxGeometry args={[1.5, 2.6, 1.0]} />
          <meshStandardMaterial color="#0F172A" />
        </mesh>
        <mesh position={[-0.78, 1.6, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[0.8, 1.2]} />
          <meshStandardMaterial color="#60A5FA" emissive="#60A5FA" emissiveIntensity={1.2} />
        </mesh>
      </group>

      <ZoneBeacon
        position={[0, 0, 0]}
        color="#A78BFA"
        isActive={isActive}
        onSelect={onSelect}
      />
    </group>
  );
}
