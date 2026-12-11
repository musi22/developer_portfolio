"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ZoneBeacon } from "@/components/world/zones/ZoneBeacon";

export function ContactAirportZone({
  isActive,
  onSelect,
}: {
  isActive: boolean;
  onSelect: () => void;
}) {
  const radarRef = useRef<THREE.Mesh>(null);
  const runwayLedsRef = useRef<Array<THREE.MeshStandardMaterial | null>>([]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (radarRef.current) {
      radarRef.current.rotation.y = t * 1.6;
    }

    const activeIdx = Math.floor(t * 6) % 6;
    runwayLedsRef.current.forEach((mat, idx) => {
      if (mat) {
        mat.emissiveIntensity = idx % 6 === activeIdx ? 2.6 : 0.4;
      }
    });
  });

  return (
    <group position={[0, 0, 62]} name="zone-contact-airport">
      {/* Runway & Apron */}
      <mesh receiveShadow position={[0, 0.06, 2]}>
        <boxGeometry args={[30, 0.12, 16]} />
        <meshStandardMaterial color="#111C2C" roughness={0.8} />
      </mesh>
      <mesh receiveShadow position={[0, 0.09, 6]}>
        <boxGeometry args={[28, 0.06, 4.5]} />
        <meshStandardMaterial color="#0F172A" roughness={0.85} />
      </mesh>

      {/* Sequential Animated Runway Lights */}
      {[-11, -6.5, -2, 2.5, 7, 11.5].map((lx, idx) => (
        <React.Fragment key={lx}>
          <mesh position={[lx, 0.2, 3.8]}>
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshStandardMaterial
              ref={(el) => {
                runwayLedsRef.current[idx] = el;
              }}
              color="#4ADE80"
              emissive="#4ADE80"
              emissiveIntensity={1.2}
            />
          </mesh>
          <mesh position={[lx, 0.2, 8.2]}>
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshStandardMaterial color="#60A5FA" emissive="#60A5FA" emissiveIntensity={1.1} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Curved ATC Tower */}
      <group position={[8.5, 0, -1.5]}>
        <mesh castShadow receiveShadow position={[0, 4.2, 0]}>
          <cylinderGeometry args={[1.0, 1.4, 8.4, 10]} />
          <meshStandardMaterial color="#334155" roughness={0.4} />
        </mesh>
        <mesh castShadow position={[0, 8.7, 0]}>
          <cylinderGeometry args={[2.1, 1.5, 1.4, 10]} />
          <meshStandardMaterial color="#0F172A" emissive="#38BDF8" emissiveIntensity={0.5} />
        </mesh>
        <mesh ref={radarRef} position={[0, 9.8, 0]}>
          <boxGeometry args={[2.2, 0.25, 0.3]} />
          <meshStandardMaterial color="#4ADE80" emissive="#4ADE80" emissiveIntensity={1.4} />
        </mesh>
      </group>

      {/* Hangar & Departure Board Terminal */}
      <mesh castShadow receiveShadow position={[-6.5, 2.1, -1.5]}>
        <boxGeometry args={[8.5, 4.2, 6.2]} />
        <meshStandardMaterial color="#1E293B" roughness={0.45} />
      </mesh>
      <mesh position={[-6.5, 2.8, -4.65]}>
        <planeGeometry args={[6.4, 2.0]} />
        <meshStandardMaterial color="#0F172A" emissive="#4ADE80" emissiveIntensity={0.65} />
      </mesh>

      {/* Stylized Miniature Shuttle on Runway */}
      <group position={[-2, 0.55, 6]}>
        <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.55, 3.6, 8]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
        </mesh>
        <mesh castShadow position={[0.3, -0.05, 0]}>
          <boxGeometry args={[1.1, 0.12, 3.4]} />
          <meshStandardMaterial color="#60A5FA" />
        </mesh>
      </group>

      <ZoneBeacon
        position={[0, 0, 0]}
        color="#4ADE80"
        isActive={isActive}
        onSelect={onSelect}
      />
    </group>
  );
}
