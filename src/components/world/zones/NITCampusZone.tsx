"use client";

import React from "react";
import { ZoneBeacon } from "@/components/world/zones/ZoneBeacon";

export function NITCampusZone({
  isActive,
  onSelect,
}: {
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <group position={[46, 0, -48]} name="zone-nit-campus">
      {/* Campus Quad */}
      <mesh receiveShadow position={[0, 0.08, 0]}>
        <boxGeometry args={[18, 0.16, 17]} />
        <meshStandardMaterial color="#1E293B" roughness={0.75} />
      </mesh>

      {/* Main Academic Hall */}
      <mesh castShadow receiveShadow position={[0, 2.2, -2.2]}>
        <boxGeometry args={[11, 4.4, 5.2]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>
      {/* Campus Roof Accent */}
      <mesh castShadow position={[0, 4.65, -2.2]}>
        <boxGeometry args={[11.6, 0.5, 5.8]} />
        <meshStandardMaterial color="#FBBF24" emissive="#F59E0B" emissiveIntensity={0.35} />
      </mesh>

      {/* Clock Tower */}
      <mesh castShadow receiveShadow position={[0, 5.5, -2.2]}>
        <boxGeometry args={[2.4, 4.2, 2.4]} />
        <meshStandardMaterial color="#475569" roughness={0.45} />
      </mesh>
      <mesh position={[0, 6.4, -0.98]}>
        <circleGeometry args={[0.65, 16]} />
        <meshStandardMaterial color="#FEF3C7" emissive="#FBBF24" emissiveIntensity={1.3} />
      </mesh>

      {/* Courtyard Pillars */}
      {[-4.2, 4.2].map((px) => (
        <mesh key={px} castShadow position={[px, 1.5, 2.8]}>
          <cylinderGeometry args={[0.45, 0.55, 3.0, 10]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.4} />
        </mesh>
      ))}

      <ZoneBeacon
        position={[0, 0, 0]}
        color="#FBBF24"
        isActive={isActive}
        onSelect={onSelect}
      />
    </group>
  );
}
