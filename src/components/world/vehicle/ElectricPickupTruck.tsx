"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { VehicleState } from "@/lib/world/types";

interface ElectricPickupTruckProps {
  vehicleRef: React.MutableRefObject<VehicleState>;
  headlightsOnRef: React.MutableRefObject<boolean>;
}

export function ElectricPickupTruck({
  vehicleRef,
  headlightsOnRef,
}: ElectricPickupTruckProps) {
  const rootRef = useRef<THREE.Group>(null);
  const chassisRef = useRef<THREE.Group>(null);
  const flWheelRef = useRef<THREE.Group>(null);
  const frWheelRef = useRef<THREE.Group>(null);
  const rlWheelRef = useRef<THREE.Group>(null);
  const rrWheelRef = useRef<THREE.Group>(null);
  const flSpinRef = useRef<THREE.Group>(null);
  const frSpinRef = useRef<THREE.Group>(null);
  const rlSpinRef = useRef<THREE.Group>(null);
  const rrSpinRef = useRef<THREE.Group>(null);
  const boostGlowRef = useRef<THREE.Mesh>(null);
  const crateLedRef = useRef<THREE.MeshStandardMaterial>(null);
  const headlightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const taillightMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    const v = vehicleRef.current;
    if (rootRef.current) {
      rootRef.current.position.set(v.x, v.y, v.z);
      rootRef.current.rotation.y = v.heading;
    }

    if (chassisRef.current) {
      chassisRef.current.rotation.x = v.pitch;
      chassisRef.current.rotation.z = v.roll;
      // Subtle suspension idle micro-float when electric motor active
      chassisRef.current.position.y = 0.56 + Math.sin(clock.elapsedTime * 5) * 0.008;
    }

    if (flWheelRef.current) flWheelRef.current.rotation.y = v.steerAngle;
    if (frWheelRef.current) frWheelRef.current.rotation.y = v.steerAngle;

    if (flSpinRef.current) flSpinRef.current.rotation.x = -v.wheelSpin;
    if (frSpinRef.current) frSpinRef.current.rotation.x = -v.wheelSpin;
    if (rlSpinRef.current) rlSpinRef.current.rotation.x = -v.wheelSpin;
    if (rrSpinRef.current) rrSpinRef.current.rotation.x = -v.wheelSpin;

    if (boostGlowRef.current) {
      boostGlowRef.current.visible = v.isBoosting;
      boostGlowRef.current.scale.z = 0.9 + Math.sin(clock.elapsedTime * 30) * 0.25;
    }

    if (crateLedRef.current) {
      const pulse = 0.7 + Math.sin(clock.elapsedTime * 4) * 0.45;
      crateLedRef.current.emissiveIntensity = pulse;
    }

    if (headlightMatRef.current) {
      const active = headlightsOnRef.current || v.hornPulse > 0.05;
      headlightMatRef.current.emissiveIntensity = active
        ? 2.2 + v.hornPulse * 2.5
        : 0.1;
    }

    if (taillightMatRef.current) {
      taillightMatRef.current.emissiveIntensity = v.isBraking || v.isReversing ? 2.8 : 0.75;
    }
  });

  const wheelPositions: Array<{
    key: string;
    pos: [number, number, number];
    isFront: boolean;
    steerRef?: React.RefObject<THREE.Group | null>;
    spinRef: React.RefObject<THREE.Group | null>;
  }> = [
    { key: "fl", pos: [-1.05, 0.46, -1.2], isFront: true, steerRef: flWheelRef, spinRef: flSpinRef },
    { key: "fr", pos: [1.05, 0.46, -1.2], isFront: true, steerRef: frWheelRef, spinRef: frSpinRef },
    { key: "rl", pos: [-1.05, 0.46, 1.25], isFront: false, steerRef: rlWheelRef, spinRef: rlSpinRef },
    { key: "rr", pos: [1.05, 0.46, 1.25], isFront: false, steerRef: rrWheelRef, spinRef: rrSpinRef },
  ];

  return (
    <group ref={rootRef} name="electric-pickup-truck">
      <group ref={chassisRef} position={[0, 0.56, 0]}>
        {/* Lower Chassis Frame */}
        <mesh castShadow receiveShadow position={[0, 0.05, 0]}>
          <boxGeometry args={[1.95, 0.24, 4.1]} />
          <meshStandardMaterial color="#1E293B" roughness={0.6} metalness={0.4} />
        </mesh>

        {/* Main Lavender-White Sculpted Body */}
        <mesh castShadow receiveShadow position={[0, 0.42, -0.1]}>
          <boxGeometry args={[1.88, 0.56, 3.9]} />
          <meshStandardMaterial color="#DDD6FE" roughness={0.35} metalness={0.2} />
        </mesh>

        {/* Front Hood Slant Accent */}
        <mesh castShadow position={[0, 0.52, -1.55]} rotation={[0.14, 0, 0]}>
          <boxGeometry args={[1.82, 0.36, 1.05]} />
          <meshStandardMaterial color="#EDE9FE" roughness={0.3} metalness={0.25} />
        </mesh>

        {/* Cab Structure */}
        <mesh castShadow receiveShadow position={[0, 1.0, -0.25]}>
          <boxGeometry args={[1.7, 0.68, 1.65]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.3} metalness={0.15} />
        </mesh>

        {/* Dark Tinted Windshield & Side Glass */}
        <mesh position={[0, 1.02, -0.26]}>
          <boxGeometry args={[1.74, 0.48, 1.48]} />
          <meshStandardMaterial color="#0F172A" roughness={0.12} metalness={0.85} />
        </mesh>

        {/* Roof Rack & Cyan Beacon Strip */}
        <mesh castShadow position={[0, 1.38, -0.22]}>
          <boxGeometry args={[1.38, 0.07, 1.15]} />
          <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.44, -0.7]}>
          <boxGeometry args={[1.1, 0.06, 0.12]} />
          <meshStandardMaterial
            color="#60A5FA"
            emissive="#38BDF8"
            emissiveIntensity={1.6}
          />
        </mesh>

        {/* RS Monogram Side Badges (Left & Right Doors) */}
        <mesh position={[-0.96, 0.48, -0.25]}>
          <boxGeometry args={[0.04, 0.24, 0.65]} />
          <meshStandardMaterial color="#60A5FA" emissive="#60A5FA" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0.96, 0.48, -0.25]}>
          <boxGeometry args={[0.04, 0.24, 0.65]} />
          <meshStandardMaterial color="#60A5FA" emissive="#60A5FA" emissiveIntensity={0.6} />
        </mesh>

        {/* Rear Cargo Bed Walls */}
        <mesh castShadow position={[-0.86, 0.78, 1.18]}>
          <boxGeometry args={[0.16, 0.34, 1.45]} />
          <meshStandardMaterial color="#C4B5FD" roughness={0.4} />
        </mesh>
        <mesh castShadow position={[0.86, 0.78, 1.18]}>
          <boxGeometry args={[0.16, 0.34, 1.45]} />
          <meshStandardMaterial color="#C4B5FD" roughness={0.4} />
        </mesh>
        <mesh castShadow position={[0, 0.78, 1.84]}>
          <boxGeometry args={[1.88, 0.34, 0.14]} />
          <meshStandardMaterial color="#C4B5FD" roughness={0.4} />
        </mesh>

        {/* Miniature Server Crates in Cargo Bed */}
        <group position={[0, 0.78, 1.18]}>
          <mesh castShadow position={[-0.36, 0.14, -0.15]}>
            <boxGeometry args={[0.56, 0.42, 0.56]} />
            <meshStandardMaterial color="#1E293B" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh castShadow position={[0.34, 0.14, 0.08]}>
            <boxGeometry args={[0.54, 0.42, 0.62]} />
            <meshStandardMaterial color="#0F172A" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh castShadow position={[-0.1, 0.2, 0.35]}>
            <boxGeometry args={[0.48, 0.32, 0.36]} />
            <meshStandardMaterial color="#312E81" metalness={0.4} roughness={0.5} />
          </mesh>
          {/* Server Rack Status LEDs */}
          <mesh position={[-0.36, 0.22, 0.14]}>
            <boxGeometry args={[0.38, 0.05, 0.02]} />
            <meshStandardMaterial
              ref={crateLedRef}
              color="#4ADE80"
              emissive="#4ADE80"
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>

        {/* Cyan LED Headlight Bar */}
        <mesh position={[0, 0.42, -2.06]}>
          <boxGeometry args={[1.55, 0.14, 0.06]} />
          <meshStandardMaterial
            ref={headlightMatRef}
            color="#BAE6FD"
            emissive="#38BDF8"
            emissiveIntensity={2.2}
          />
        </mesh>

        {/* Taillights */}
        <mesh position={[0, 0.45, 1.94]}>
          <boxGeometry args={[1.56, 0.12, 0.06]} />
          <meshStandardMaterial
            ref={taillightMatRef}
            color="#FCA5A5"
            emissive="#EF4444"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Boost Thruster Cone */}
        <mesh
          ref={boostGlowRef}
          position={[0, 0.2, 2.25]}
          rotation={[Math.PI / 2, 0, 0]}
          visible={false}
        >
          <coneGeometry args={[0.35, 1.1, 10]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#60A5FA"
            emissiveIntensity={3}
            transparent
            opacity={0.75}
          />
        </mesh>
      </group>

      {/* 4 Detailed Wheels */}
      {wheelPositions.map((w) => (
        <group key={w.key} ref={w.steerRef} position={w.pos}>
          <group ref={w.spinRef}>
            <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.46, 0.46, 0.34, 16]} />
              <meshStandardMaterial color="#0F172A" roughness={0.85} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.25, 0.25, 0.36, 12]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.1, 0.1, 0.38, 8]} />
              <meshStandardMaterial color="#60A5FA" emissive="#60A5FA" emissiveIntensity={0.7} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
