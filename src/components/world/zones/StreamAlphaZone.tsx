"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ZoneBeacon } from "@/components/world/zones/ZoneBeacon";

export function StreamAlphaZone({
  isActive,
  onSelect,
}: {
  isActive: boolean;
  onSelect: () => void;
}) {
  const packetsRef = useRef<THREE.InstancedMesh>(null);
  const wsRing1Ref = useRef<THREE.Mesh>(null);
  const wsRing2Ref = useRef<THREE.Mesh>(null);
  const packetDummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (packetsRef.current) {
      for (let i = 0; i < 8; i++) {
        const progress = ((t * 0.45 + i / 8) % 1) * 10 - 5;
        packetDummy.position.set(progress, 1.25, 4.4);
        packetDummy.rotation.set(0, t * 2 + i, 0);
        packetDummy.updateMatrix();
        packetsRef.current.setMatrixAt(i, packetDummy.matrix);
      }
      packetsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (wsRing1Ref.current) {
      const s1 = 1 + ((t * 0.8) % 1) * 1.4;
      wsRing1Ref.current.scale.set(s1, s1, 1);
    }
    if (wsRing2Ref.current) {
      const s2 = 1 + (((t * 0.8 + 0.5) % 1)) * 1.4;
      wsRing2Ref.current.scale.set(s2, s2, 1);
    }
  });

  return (
    <group position={[-46, 0, -6]} name="zone-streamalpha">
      {/* Factory Foundation */}
      <mesh receiveShadow position={[0, 0.08, 0]}>
        <boxGeometry args={[17, 0.16, 17]} />
        <meshStandardMaterial color="#111C2C" roughness={0.7} />
      </mesh>

      {/* Twin Kafka / Redpanda Ingestion Towers */}
      <mesh castShadow receiveShadow position={[-5.2, 3.8, -3.5]}>
        <cylinderGeometry args={[1.4, 1.6, 7.6, 10]} />
        <meshStandardMaterial color="#1E293B" metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[-5.2, 7.7, -3.5]}>
        <cylinderGeometry args={[1.45, 1.45, 0.3, 10]} />
        <meshStandardMaterial color="#F87171" emissive="#EF4444" emissiveIntensity={1.3} />
      </mesh>

      <mesh castShadow receiveShadow position={[-1.8, 3.2, -3.5]}>
        <cylinderGeometry args={[1.2, 1.4, 6.4, 10]} />
        <meshStandardMaterial color="#1E293B" metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[-1.8, 6.5, -3.5]}>
        <cylinderGeometry args={[1.25, 1.25, 0.3, 10]} />
        <meshStandardMaterial color="#F87171" emissive="#EF4444" emissiveIntensity={1.3} />
      </mesh>

      {/* FastAPI Processing Hub */}
      <mesh castShadow receiveShadow position={[1.5, 2.4, 0.2]}>
        <boxGeometry args={[5.4, 4.8, 4.6]} />
        <meshStandardMaterial color="#162336" roughness={0.4} />
      </mesh>
      {/* Observability Screens */}
      <mesh position={[1.5, 2.9, 2.55]}>
        <planeGeometry args={[3.8, 1.9]} />
        <meshStandardMaterial color="#4ADE80" emissive="#4ADE80" emissiveIntensity={0.85} />
      </mesh>

      {/* Redis Cache Station */}
      <mesh castShadow receiveShadow position={[-4.8, 1.4, 2.0]}>
        <boxGeometry args={[2.6, 2.8, 2.6]} />
        <meshStandardMaterial color="#7F1D1D" roughness={0.45} />
      </mesh>

      {/* PostgreSQL Storage Silo */}
      <mesh castShadow receiveShadow position={[5.6, 2.6, -3.8]}>
        <cylinderGeometry args={[1.7, 1.7, 5.2, 14]} />
        <meshStandardMaterial color="#1D4ED8" roughness={0.35} metalness={0.3} />
      </mesh>

      {/* WebSocket Transmission Tower */}
      <group position={[5.8, 0, 3.4]}>
        <mesh castShadow position={[0, 4.2, 0]}>
          <cylinderGeometry args={[0.25, 0.65, 8.4, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.6} />
        </mesh>
        <mesh position={[0, 8.6, 0]}>
          <sphereGeometry args={[0.55, 12, 12]} />
          <meshStandardMaterial color="#4ADE80" emissive="#4ADE80" emissiveIntensity={2.0} />
        </mesh>
        <mesh ref={wsRing1Ref} position={[0, 8.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.9, 1.05, 24]} />
          <meshStandardMaterial color="#4ADE80" emissive="#4ADE80" emissiveIntensity={1.5} />
        </mesh>
        <mesh ref={wsRing2Ref} position={[0, 8.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.9, 1.05, 24]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.3} />
        </mesh>
      </group>

      {/* Moving Conveyor Belt + Instanced Data Packets */}
      <mesh receiveShadow position={[0, 0.85, 4.4]}>
        <boxGeometry args={[11, 0.3, 1.2]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
      <instancedMesh ref={packetsRef} args={[undefined, undefined, 8]}>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <meshStandardMaterial color="#4ADE80" emissive="#4ADE80" emissiveIntensity={1.4} />
      </instancedMesh>

      <ZoneBeacon
        position={[0, 0, 0]}
        color="#4ADE80"
        isActive={isActive}
        onSelect={onSelect}
      />
    </group>
  );
}
