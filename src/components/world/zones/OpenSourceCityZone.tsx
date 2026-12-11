"use client";

import React from "react";
import { ZoneBeacon } from "@/components/world/zones/ZoneBeacon";

const ORG_TOWERS: Array<{
  name: string;
  pos: [number, number, number];
  height: number;
  color: string;
  statusColor: string;
}> = [
  { name: "NVIDIA", pos: [-8.5, 0, -4.5], height: 7.4, color: "#14532D", statusColor: "#A78BFA" },
  { name: "OpenEnv", pos: [-3.0, 0, -5.8], height: 6.8, color: "#1E3A8A", statusColor: "#A78BFA" },
  { name: "Temporal", pos: [3.0, 0, -5.8], height: 7.1, color: "#312E81", statusColor: "#4ADE80" },
  { name: "LiteLLM", pos: [8.5, 0, -4.5], height: 6.2, color: "#1E293B", statusColor: "#60A5FA" },
  { name: "MCP SDK", pos: [-7.0, 0, 1.5], height: 5.2, color: "#0F172A", statusColor: "#60A5FA" },
  { name: "Agno", pos: [-2.4, 0, 1.8], height: 4.8, color: "#1E293B", statusColor: "#60A5FA" },
  { name: "Pipecat", pos: [2.4, 0, 1.8], height: 4.9, color: "#1E293B", statusColor: "#60A5FA" },
  { name: "OpenSearch", pos: [7.0, 0, 1.5], height: 5.0, color: "#162336", statusColor: "#60A5FA" },
];

export function OpenSourceCityZone({
  isActive,
  onSelect,
}: {
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <group position={[0, 0, -48]} name="zone-open-source">
      {/* District Plaza Floor */}
      <mesh receiveShadow position={[0, 0.08, -2]}>
        <boxGeometry args={[24, 0.16, 15]} />
        <meshStandardMaterial color="#111C2C" roughness={0.65} />
      </mesh>

      {/* Distinct Contribution Buildings + Status Beacons */}
      {ORG_TOWERS.map((tower) => (
        <group key={tower.name} position={tower.pos}>
          <mesh castShadow receiveShadow position={[0, tower.height / 2, 0]}>
            <boxGeometry args={[3.2, tower.height, 3.2]} />
            <meshStandardMaterial color={tower.color} roughness={0.4} metalness={0.25} />
          </mesh>
          {/* Glowing Roof Crown */}
          <mesh position={[0, tower.height + 0.18, 0]}>
            <boxGeometry args={[2.8, 0.25, 2.8]} />
            <meshStandardMaterial
              color={tower.statusColor}
              emissive={tower.statusColor}
              emissiveIntensity={1.5}
            />
          </mesh>
          {/* Terminal Plinth */}
          <mesh position={[0, 0.65, 2.0]}>
            <boxGeometry args={[0.9, 1.3, 0.5]} />
            <meshStandardMaterial
              color="#0F172A"
              emissive={tower.statusColor}
              emissiveIntensity={0.4}
            />
          </mesh>
        </group>
      ))}

      <ZoneBeacon
        position={[0, 0, 0]}
        color="#60A5FA"
        isActive={isActive}
        onSelect={onSelect}
      />
    </group>
  );
}
