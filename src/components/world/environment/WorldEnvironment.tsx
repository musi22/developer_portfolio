"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BOOST_PADS, ROAD_SEGMENTS } from "@/lib/world/map";
import type { TimeOfDay, VehicleState } from "@/lib/world/types";
import type { QualitySettings } from "@/lib/world/webgl";

interface WorldEnvironmentProps {
  timeOfDay: TimeOfDay;
  quality: QualitySettings;
  vehicleRef: React.MutableRefObject<VehicleState>;
  turbineSpeedBoostRef: React.MutableRefObject<number>;
  onTurbineClick?: () => void;
}

const TREE_POSITIONS: Array<[number, number, number]> = [
  [-18, 0, 26], [-22, 0, 14], [18, 0, 26], [22, 0, 14],
  [-24, 0, -24], [-62, 0, 12], [-64, 0, -24], [24, 0, -24],
  [62, 0, 12], [64, 0, -24], [-22, 0, -64], [22, 0, -64],
  [-62, 0, -62], [62, 0, -62], [-22, 0, 56], [22, 0, 56],
];

const STREETLIGHT_POSITIONS: Array<[number, number]> = [
  [-6.2, 26], [6.2, 26],
  [-6.2, 10], [6.2, 10],
  [-6.2, -16], [6.2, -16],
  [-6.2, -30], [6.2, -30],
  [-20, -11.5], [20, -11.5],
  [-20, -41.5], [20, -41.5],
  [-6.2, 44], [6.2, 44],
];

const TURBINE_POSITIONS: Array<[number, number, number]> = [
  [-68, 0, 26],
  [68, 0, 26],
  [-68, 0, -28],
];

export function WorldEnvironment({
  timeOfDay,
  quality,
  vehicleRef,
  turbineSpeedBoostRef,
  onTurbineClick,
}: WorldEnvironmentProps) {
  const isDay = timeOfDay === "day";

  const treeTrunkRef = useRef<THREE.InstancedMesh>(null);
  const treeCanopyRef = useRef<THREE.InstancedMesh>(null);
  const cloudGroupRef = useRef<THREE.Group>(null);
  const turbineBladesRef = useRef<Array<THREE.Group | null>>([]);
  const lampBulbRefs = useRef<Array<THREE.MeshStandardMaterial | null>>([]);
  const particlesRef = useRef<THREE.Points>(null);

  const cloudData = useMemo(() => {
    const count = quality.cloudCount;
    return Array.from({ length: count }, (_, i) => ({
      x: -75 + ((i * 37) % 150),
      y: 25 + (i % 3) * 4,
      z: -65 + ((i * 29) % 130),
      scale: 1.1 + (i % 3) * 0.45,
      speed: 0.9 + (i % 4) * 0.35,
    }));
  }, [quality.cloudCount]);

  const particlePositions = useMemo(() => {
    const count = quality.particleCount;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spread across universe
      const sx = Math.sin(i * 12.9898) * 43758.5453;
      const sz = Math.sin(i * 78.233) * 19341.123;
      const sy = Math.sin(i * 45.164) * 24634.634;
      arr[i * 3] = ((sx - Math.floor(sx)) - 0.5) * 150;
      arr[i * 3 + 1] = 1.5 + (sy - Math.floor(sy)) * 18;
      arr[i * 3 + 2] = ((sz - Math.floor(sz)) - 0.5) * 140;
    }
    return arr;
  }, [quality.particleCount]);

  const dashPositions = useMemo(() => {
    const dashes: Array<[number, number, boolean]> = [];
    for (let z = -34; z <= 52; z += 6) {
      if (Math.abs(z - 2) < 6) continue;
      dashes.push([0, z, false]);
    }
    for (let x = -38; x <= 38; x += 6) {
      if (Math.abs(x) < 6) continue;
      dashes.push([x, -6, true]);
      dashes.push([x, -36, true]);
    }
    return dashes;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    TREE_POSITIONS.forEach((pos, idx) => {
      if (treeTrunkRef.current) {
        dummy.position.set(pos[0], 1.1, pos[2]);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        treeTrunkRef.current.setMatrixAt(idx, dummy.matrix);
      }
      if (treeCanopyRef.current) {
        dummy.position.set(pos[0], 3.2, pos[2]);
        const s = 0.9 + (idx % 3) * 0.2;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        treeCanopyRef.current.setMatrixAt(idx, dummy.matrix);
      }
    });
    if (treeTrunkRef.current) treeTrunkRef.current.instanceMatrix.needsUpdate = true;
    if (treeCanopyRef.current) treeCanopyRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const v = vehicleRef.current;

    // Slowly drifting low-poly clouds
    if (cloudGroupRef.current) {
      cloudGroupRef.current.children.forEach((child, idx) => {
        const meta = cloudData[idx];
        if (!meta) return;
        child.position.x += meta.speed * dt;
        if (child.position.x > 95) child.position.x = -95;
      });
    }

    // Wind turbines rotation (with optional click easter-egg boost)
    turbineSpeedBoostRef.current = Math.max(0, turbineSpeedBoostRef.current - dt * 1.2);
    const rotRate = 1.1 + turbineSpeedBoostRef.current * 4.5;
    turbineBladesRef.current.forEach((blades) => {
      if (blades) {
        blades.rotation.z -= rotRate * dt;
      }
    });

    // Proximity roadside lighting
    STREETLIGHT_POSITIONS.forEach(([lx, lz], idx) => {
      const mat = lampBulbRefs.current[idx];
      if (!mat) return;
      const dist = Math.hypot(v.x - lx, v.z - lz);
      const proximityGlow = dist < 18 ? 2.6 : 0.7;
      const target = isDay ? 0.3 : proximityGlow;
      mat.emissiveIntensity += (target - mat.emissiveIntensity) * Math.min(1, dt * 8);
    });

    // Subtle floating data dust
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.015 * dt;
    }
  });

  return (
    <group name="world-environment">
      {/* Sky & Atmosphere */}
      <color attach="background" args={[isDay ? "#C7D2FE" : "#090D16"]} />
      <fog attach="fog" args={[isDay ? "#C7D2FE" : "#090D16", 65, 165]} />

      {/* Calibrated Lighting */}
      <ambientLight intensity={isDay ? 0.95 : 0.65} color={isDay ? "#F8FAFC" : "#93C5FD"} />
      <hemisphereLight
        args={[
          isDay ? "#E0E7FF" : "#818CF8",
          isDay ? "#64748B" : "#1E293B",
          isDay ? 0.85 : 0.72,
        ]}
      />
      <directionalLight
        position={[42, 65, 36]}
        intensity={isDay ? 1.75 : 1.25}
        color={isDay ? "#FFFBEB" : "#BAE6FD"}
        castShadow={quality.shadows}
        shadow-mapSize-width={quality.shadowMapSize}
        shadow-mapSize-height={quality.shadowMapSize}
        shadow-camera-left={-85}
        shadow-camera-right={85}
        shadow-camera-top={85}
        shadow-camera-bottom={-85}
        shadow-camera-near={5}
        shadow-camera-far={180}
      />

      {/* Base Ground Terrain */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[260, 260]} />
        <meshStandardMaterial
          color={isDay ? "#94A3B8" : "#111827"}
          roughness={0.92}
        />
      </mesh>

      {/* Subtle Midnight Grid Plate */}
      <gridHelper
        args={[180, 36, isDay ? "#64748B" : "#1E293B", isDay ? "#CBD5E1" : "#162033"]}
        position={[0, 0.005, 0]}
      />

      {/* Continuous Road Network */}
      {ROAD_SEGMENTS.map((seg) => (
        <group key={seg.id} position={[seg.center[0], 0.015, seg.center[1]]}>
          <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[seg.width, seg.length]} />
            <meshStandardMaterial color={isDay ? "#334155" : "#1B2436"} roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Warm Illuminated Road Center Dashes */}
      {dashPositions.map(([x, z, horizontal], idx) => (
        <mesh
          key={`dash-${idx}`}
          position={[x, 0.03, z]}
          rotation={[-Math.PI / 2, 0, horizontal ? Math.PI / 2 : 0]}
        >
          <planeGeometry args={[0.28, 2.6]} />
          <meshStandardMaterial
            color="#FDE68A"
            emissive="#F59E0B"
            emissiveIntensity={isDay ? 0.2 : 0.8}
          />
        </mesh>
      ))}

      {/* Boost Pads */}
      {BOOST_PADS.map((pad) => (
        <group key={pad.id} position={[pad.x, 0.04, pad.z]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.4, 2.2, 6]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#38BDF8"
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>
      ))}

      {/* Instanced Stylized Low-Poly Trees */}
      <instancedMesh
        ref={treeTrunkRef}
        args={[undefined, undefined, TREE_POSITIONS.length]}
        castShadow={quality.shadows}
      >
        <cylinderGeometry args={[0.25, 0.35, 2.2, 6]} />
        <meshStandardMaterial color="#475569" roughness={0.8} />
      </instancedMesh>
      <instancedMesh
        ref={treeCanopyRef}
        args={[undefined, undefined, TREE_POSITIONS.length]}
        castShadow={quality.shadows}
      >
        <dodecahedronGeometry args={[1.65, 0]} />
        <meshStandardMaterial
          color={isDay ? "#4F46E5" : "#312E81"}
          roughness={0.65}
        />
      </instancedMesh>

      {/* Proximity-Responsive Roadside Streetlights */}
      {STREETLIGHT_POSITIONS.map(([lx, lz], idx) => (
        <group key={`lamp-${idx}`} position={[lx, 0, lz]}>
          <mesh castShadow position={[0, 2.4, 0]}>
            <cylinderGeometry args={[0.09, 0.12, 4.8, 6]} />
            <meshStandardMaterial color="#334155" metalness={0.5} />
          </mesh>
          <mesh position={[0, 4.85, 0]}>
            <sphereGeometry args={[0.26, 8, 8]} />
            <meshStandardMaterial
              ref={(el) => {
                lampBulbRefs.current[idx] = el;
              }}
              color="#FEF3C7"
              emissive="#FBBF24"
              emissiveIntensity={0.7}
            />
          </mesh>
        </group>
      ))}

      {/* Rotating Wind Turbines (Clickable Easter Egg) */}
      {TURBINE_POSITIONS.map((pos, idx) => (
        <group
          key={`turbine-${idx}`}
          position={pos}
          onClick={(e) => {
            e.stopPropagation();
            onTurbineClick?.();
          }}
        >
          <mesh castShadow position={[0, 6.5, 0]}>
            <cylinderGeometry args={[0.24, 0.45, 13, 8]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.4} />
          </mesh>
          <group
            ref={(el) => {
              turbineBladesRef.current[idx] = el;
            }}
            position={[0, 12.6, 0.45]}
          >
            {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, bIdx) => (
              <mesh key={bIdx} rotation={[0, 0, ang]} position={[0, 0, 0]}>
                <boxGeometry args={[0.28, 4.4, 0.08]} />
                <meshStandardMaterial color="#E0E7FF" />
              </mesh>
            ))}
          </group>
        </group>
      ))}

      {/* Drifting Stylized Low-Poly Clouds */}
      <group ref={cloudGroupRef}>
        {cloudData.map((c, idx) => (
          <group key={`cloud-${idx}`} position={[c.x, c.y, c.z]} scale={c.scale}>
            <mesh>
              <dodecahedronGeometry args={[1.6, 0]} />
              <meshStandardMaterial
                color={isDay ? "#F8FAFC" : "#312E81"}
                roughness={0.9}
                transparent
                opacity={isDay ? 0.9 : 0.45}
              />
            </mesh>
            <mesh position={[1.4, -0.2, 0.2]}>
              <dodecahedronGeometry args={[1.15, 0]} />
              <meshStandardMaterial
                color={isDay ? "#F1F5F9" : "#1E1B4B"}
                roughness={0.9}
                transparent
                opacity={isDay ? 0.9 : 0.45}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Subtle Ambient Infrastructure Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.28}
          color={isDay ? "#6366F1" : "#60A5FA"}
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
