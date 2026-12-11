"use client";

import React, { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { IntroPhase, TourState, VehicleState, WorldZone } from "@/lib/world/types";

interface UniverseCameraProps {
  vehicleRef: React.MutableRefObject<VehicleState>;
  introPhaseRef: React.MutableRefObject<IntroPhase>;
  introCameraRef: React.MutableRefObject<{
    pos: [number, number, number];
    target: [number, number, number];
  }>;
  tourStateRef: React.MutableRefObject<TourState>;
  activeTourZoneRef: React.MutableRefObject<WorldZone | null>;
  reducedMotion: boolean;
}

export function UniverseCamera({
  vehicleRef,
  introPhaseRef,
  introCameraRef,
  tourStateRef,
  activeTourZoneRef,
  reducedMotion,
}: UniverseCameraProps) {
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(16, 15, 32));
  const desiredLook = useRef(new THREE.Vector3(0, 1.2, 14));
  const currentLook = useRef(new THREE.Vector3(0, 1.2, 14));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const phase = introPhaseRef.current;

    if (phase !== "complete" && phase !== "loading") {
      const { pos, target } = introCameraRef.current;
      desiredPos.current.set(pos[0], pos[1], pos[2]);
      desiredLook.current.set(target[0], target[1], target[2]);
    } else if (tourStateRef.current.active && tourStateRef.current.arrived && activeTourZoneRef.current) {
      const z = activeTourZoneRef.current;
      desiredPos.current.set(
        z.position[0] + z.cameraOffset[0],
        z.cameraOffset[1],
        z.position[2] + z.cameraOffset[2]
      );
      desiredLook.current.set(z.position[0], 2.2, z.position[2]);
    } else {
      // Isometric / Rear-quarter dynamic follow camera
      const v = vehicleRef.current;
      const followDist = 15.5 + Math.min(4, Math.abs(v.speed) * 0.16);
      const backX = Math.sin(v.heading) * followDist;
      const backZ = Math.cos(v.heading) * followDist;

      desiredPos.current.set(v.x + backX + 6.5, 13.5 + v.y * 0.4, v.z + backZ);
      desiredLook.current.set(
        v.x - Math.sin(v.heading) * 3.5,
        1.1 + v.y * 0.3,
        v.z - Math.cos(v.heading) * 3.5
      );
    }

    const damping = reducedMotion ? 1 : Math.min(1, dt * 5.2);
    camera.position.lerp(desiredPos.current, damping);
    currentLook.current.lerp(desiredLook.current, damping);
    camera.lookAt(currentLook.current);
  });

  return null;
}
