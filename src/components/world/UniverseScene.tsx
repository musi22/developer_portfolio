"use client";

import React, { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  evaluateIntroFrame,
  INTRO_TOTAL_DURATION_SEC,
} from "@/lib/world/cinematic";
import { findNearestZone, WORLD_COLLIDERS } from "@/lib/world/map";
import { stepVehiclePhysics } from "@/lib/world/physics";
import { computeTourSteeringInput, TOUR_ZONE_SEQUENCE } from "@/lib/world/tour";
import type {
  ControlInput,
  IntroPhase,
  TimeOfDay,
  TourState,
  VehicleState,
  WorldZone,
  ZoneId,
} from "@/lib/world/types";
import type { QualitySettings } from "@/lib/world/webgl";
import type { WorldAudioEngine } from "@/lib/world/audio";
import { ElectricPickupTruck } from "@/components/world/vehicle/ElectricPickupTruck";
import { Garage } from "@/components/world/environment/Garage";
import { WorldEnvironment } from "@/components/world/environment/WorldEnvironment";
import { UniverseCamera } from "@/components/world/camera/UniverseCamera";
import { IntroPlazaZone } from "@/components/world/zones/IntroPlazaZone";
import { StreamAlphaZone } from "@/components/world/zones/StreamAlphaZone";
import { MCPShieldZone } from "@/components/world/zones/MCPShieldZone";
import { OpenSourceCityZone } from "@/components/world/zones/OpenSourceCityZone";
import { AIAgentLabZone } from "@/components/world/zones/AIAgentLabZone";
import { NITCampusZone } from "@/components/world/zones/NITCampusZone";
import { ContactAirportZone } from "@/components/world/zones/ContactAirportZone";

export interface HudSnapshot {
  x: number;
  z: number;
  heading: number;
  speedKmh: number;
  isBoosting: boolean;
  nearestZone: WorldZone | null;
  withinInteractionRadius: boolean;
  fps: number;
}

interface UniverseSceneProps {
  vehicleRef: React.MutableRefObject<VehicleState>;
  inputRef: React.MutableRefObject<ControlInput>;
  introPhaseRef: React.MutableRefObject<IntroPhase>;
  tourStateRef: React.MutableRefObject<TourState>;
  activeZoneId: ZoneId | null;
  timeOfDay: TimeOfDay;
  quality: QualitySettings;
  reducedMotion: boolean;
  audioRef: React.MutableRefObject<WorldAudioEngine | null>;
  onIntroPhaseChange: (phase: IntroPhase) => void;
  onHudUpdate: (hud: HudSnapshot) => void;
  onZoneSelect: (zoneId: ZoneId) => void;
  onTourArrived: (zoneIndex: number) => void;
  onManualDrive: () => void;
}

export function UniverseScene({
  vehicleRef,
  inputRef,
  introPhaseRef,
  tourStateRef,
  activeZoneId,
  timeOfDay,
  quality,
  reducedMotion,
  audioRef,
  onIntroPhaseChange,
  onHudUpdate,
  onZoneSelect,
  onTourArrived,
  onManualDrive,
}: UniverseSceneProps) {
  const introElapsedRef = useRef(0);
  const garageDoorOpenRef = useRef(1);
  const garageLightsLitRef = useRef(4);
  const headlightsOnRef = useRef(true);
  const introCameraRef = useRef<{
    pos: [number, number, number];
    target: [number, number, number];
  }>({
    pos: [16, 15, 32],
    target: [0, 1.2, 14],
  });
  const activeTourZoneRef = useRef<WorldZone | null>(null);
  const turbineBoostRef = useRef(0);

  const hudAccRef = useRef(0);
  const fpsFramesRef = useRef(0);
  const fpsAccRef = useRef(0);
  const currentFpsRef = useRef(60);
  const nearestZoneIdRef = useRef<ZoneId | null>("intro-plaza");
  const isTabVisibleRef = useRef(true);

  useEffect(() => {
    const onVis = () => {
      isTabVisibleRef.current = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useFrame((_, delta) => {
    if (!isTabVisibleRef.current) return;
    const dt = Math.min(delta, 0.05);

    // FPS tracking
    fpsFramesRef.current += 1;
    fpsAccRef.current += dt;
    if (fpsAccRef.current >= 0.8) {
      currentFpsRef.current = Math.round(fpsFramesRef.current / fpsAccRef.current);
      fpsFramesRef.current = 0;
      fpsAccRef.current = 0;
    }

    const phase = introPhaseRef.current;

    if (phase !== "complete") {
      introElapsedRef.current += dt;
      const frame = evaluateIntroFrame(introElapsedRef.current);
      garageDoorOpenRef.current = frame.garageDoorOpen;
      garageLightsLitRef.current = frame.garageLightsLit;
      headlightsOnRef.current = frame.headlightsOn;
      introCameraRef.current = { pos: frame.cameraPos, target: frame.cameraTarget };

      vehicleRef.current = {
        ...vehicleRef.current,
        x: frame.truckPos[0],
        y: frame.truckPos[1],
        z: frame.truckPos[2],
        heading: frame.truckHeading,
        wheelSpin: frame.wheelSpin,
      };

      if (frame.phase !== phase) {
        introPhaseRef.current = frame.phase;
        onIntroPhaseChange(frame.phase);
      }

      if (introElapsedRef.current >= INTRO_TOTAL_DURATION_SEC) {
        introPhaseRef.current = "complete";
        onIntroPhaseChange("complete");
      }
    } else {
      garageDoorOpenRef.current = 1;
      garageLightsLitRef.current = 4;
      headlightsOnRef.current = true;

      const rawInput = inputRef.current;
      const manualPressed =
        rawInput.forward ||
        rawInput.backward ||
        rawInput.left ||
        rawInput.right ||
        rawInput.brake ||
        (Math.abs(rawInput.analogX ?? 0) > 0.1 || Math.abs(rawInput.analogY ?? 0) > 0.1);

      let effectiveInput = rawInput;

      if (tourStateRef.current.active && manualPressed) {
        onManualDrive();
      } else if (tourStateRef.current.active && !tourStateRef.current.paused) {
        const zone = TOUR_ZONE_SEQUENCE[tourStateRef.current.currentIndex] ?? null;
        activeTourZoneRef.current = zone;

        if (zone) {
          const steering = computeTourSteeringInput(vehicleRef.current, zone);
          effectiveInput = steering.input;
          if (steering.arrived && !tourStateRef.current.arrived) {
            tourStateRef.current = { ...tourStateRef.current, arrived: true };
            onTourArrived(tourStateRef.current.currentIndex);
          }
        }
      } else {
        activeTourZoneRef.current = null;
      }

      if (manualPressed) {
        onManualDrive();
      }

      vehicleRef.current = stepVehiclePhysics(
        vehicleRef.current,
        effectiveInput,
        dt,
        WORLD_COLLIDERS
      );

      audioRef.current?.updateMotor(Math.abs(vehicleRef.current.speed));
    }

    // Proximity detection + throttled HUD update (~12Hz)
    hudAccRef.current += dt;
    const nearest = findNearestZone(vehicleRef.current.x, vehicleRef.current.z);
    const activeZoneId = nearest.withinRadius ? nearest.zone.id : null;

    if (hudAccRef.current >= 0.08 || activeZoneId !== nearestZoneIdRef.current) {
      hudAccRef.current = 0;
      nearestZoneIdRef.current = activeZoneId;
      onHudUpdate({
        x: vehicleRef.current.x,
        z: vehicleRef.current.z,
        heading: vehicleRef.current.heading,
        speedKmh: Math.round(Math.abs(vehicleRef.current.speed) * 3.2),
        isBoosting: vehicleRef.current.isBoosting,
        nearestZone: nearest.zone,
        withinInteractionRadius: nearest.withinRadius,
        fps: currentFpsRef.current,
      });
    }
  });

  return (
    <>
      <UniverseCamera
        vehicleRef={vehicleRef}
        introPhaseRef={introPhaseRef}
        introCameraRef={introCameraRef}
        tourStateRef={tourStateRef}
        activeTourZoneRef={activeTourZoneRef}
        reducedMotion={reducedMotion}
      />

      <WorldEnvironment
        timeOfDay={timeOfDay}
        quality={quality}
        vehicleRef={vehicleRef}
        turbineSpeedBoostRef={turbineBoostRef}
        onTurbineClick={() => {
          turbineBoostRef.current = 1.5;
        }}
      />

      <Garage doorOpenRef={garageDoorOpenRef} lightsLitRef={garageLightsLitRef} />

      <ElectricPickupTruck
        vehicleRef={vehicleRef}
        headlightsOnRef={headlightsOnRef}
      />

      <IntroPlazaZone
        isActive={activeZoneId === "intro-plaza"}
        onSelect={() => onZoneSelect("intro-plaza")}
      />
      <StreamAlphaZone
        isActive={activeZoneId === "streamalpha"}
        onSelect={() => onZoneSelect("streamalpha")}
      />
      <MCPShieldZone
        isActive={activeZoneId === "mcpshield"}
        onSelect={() => onZoneSelect("mcpshield")}
      />
      <OpenSourceCityZone
        isActive={activeZoneId === "open-source"}
        onSelect={() => onZoneSelect("open-source")}
      />
      <AIAgentLabZone
        isActive={activeZoneId === "ai-agent-lab"}
        onSelect={() => onZoneSelect("ai-agent-lab")}
      />
      <NITCampusZone
        isActive={activeZoneId === "nit-campus"}
        onSelect={() => onZoneSelect("nit-campus")}
      />
      <ContactAirportZone
        isActive={activeZoneId === "contact-airport"}
        onSelect={() => onZoneSelect("contact-airport")}
      />
    </>
  );
}
