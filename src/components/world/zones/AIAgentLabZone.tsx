"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ZoneBeacon } from "@/components/world/zones/ZoneBeacon";

export function AIAgentLabZone({
  isActive,
  onSelect,
}: {
  isActive: boolean;
  onSelect: () => void;
}) {
  const orbitRef = useRef<THREE.Group>(null);
  const ledgerRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    return Array.from({ length: 9 }, (_, i) => {
      const ang = (i / 9) * Math.PI * 2;
      return {
        x: Math.cos(ang) * 4.2,
        z: Math.sin(ang) * 4.2,
        color: i === 2 || i === 3 ? "#FBBF24" : i === 7 ? "#A78BFA" : "#60A5FA",
      };
    });
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (orbitRef.current) {
      orbitRef.current.rotation.y = t * 0.45;
      orbitRef.current.position.y = 5.4 + Math.sin(t * 2) * 0.2;
    }
    if (ledgerRef.current) {
      ledgerRef.current.children.forEach((c, idx) => {
        c.rotation.y = t * (0.4 + idx * 0.1);
      });
    }
  });

  return (
    <group position={[-46, 0, -48]} name="zone-ai-agent-lab">
      {/* Lab Platform */}
      <mesh receiveShadow position={[0, 0.08, 0]}>
        <cylinderGeometry args={[10.5, 11, 0.16, 28]} />
        <meshStandardMaterial color="#111C2C" roughness={0.6} />
      </mesh>

      {/* Main Futuristic Dome */}
      <mesh castShadow receiveShadow position={[0, 2.4, 0]}>
        <sphereGeometry args={[4.8, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#312E81"
          roughness={0.25}
          metalness={0.45}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 1.2, 0]}>
        <cylinderGeometry args={[5.0, 5.2, 2.4, 20]} />
        <meshStandardMaterial color="#1E293B" roughness={0.45} />
      </mesh>

      {/* 9-Node LangGraph Orbiting Graph */}
      <group ref={orbitRef} position={[0, 5.4, 0]}>
        {nodes.map((n, idx) => (
          <mesh key={idx} position={[n.x, 0, n.z]}>
            <sphereGeometry args={[0.45, 12, 12]} />
            <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={1.6} />
          </mesh>
        ))}
      </group>

      {/* Vertical SHA-256 Hash-Chain Evidence Column */}
      <group ref={ledgerRef} position={[6.5, 0, 3.2]}>
        {[0, 1, 2, 3, 4].map((block) => (
          <mesh key={block} castShadow position={[0, 0.7 + block * 1.15, 0]}>
            <boxGeometry args={[1.2, 0.85, 1.2]} />
            <meshStandardMaterial
              color="#A78BFA"
              emissive="#A78BFA"
              emissiveIntensity={0.4 + block * 0.22}
            />
          </mesh>
        ))}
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
