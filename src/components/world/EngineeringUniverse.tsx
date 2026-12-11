"use client";

import React, { Component, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import type { GitHubSyncSnapshot } from "@/lib/github/types";
import { profile } from "@/data/profile";
import { getZoneById, WORLD_ZONES } from "@/lib/world/map";
import { createInitialVehicleState, respawnVehicle } from "@/lib/world/physics";
import {
  clearIntroSeen,
  hasSeenIntro,
  markIntroSeen,
} from "@/lib/world/cinematic";
import { TOUR_ZONE_SEQUENCE } from "@/lib/world/tour";
import {
  ACHIEVEMENT_DEFINITIONS,
  loadUnlockedAchievements,
  saveUnlockedAchievements,
  ZONE_ACHIEVEMENT_MAP,
} from "@/lib/world/achievements";
import { WorldAudioEngine } from "@/lib/world/audio";
import { getQualitySettings, isWebGLAvailable } from "@/lib/world/webgl";
import type {
  AchievementId,
  ControlInput,
  IntroPhase,
  QualityPreset,
  TimeOfDay,
  TourState,
  VehicleState,
  WorldZone,
  ZoneId,
} from "@/lib/world/types";
import { UniverseScene, type HudSnapshot } from "@/components/world/UniverseScene";
import { useVehicleControls } from "@/components/world/controls/useVehicleControls";
import { MobileTouchControls } from "@/components/world/controls/MobileTouchControls";
import { UniverseMiniMap } from "@/components/world/minimap/UniverseMiniMap";
import { ZonePanelModal } from "@/components/world/ui/ZonePanelModal";
import { WebGLFallbackView } from "@/components/world/ui/WebGLFallbackView";
import {
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileDown,
  Map as MapIcon,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Route,
  SkipForward,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function EngineeringUniverse({ snapshot }: { snapshot: GitHubSyncSnapshot }) {
  const [webglStatus, setWebglStatus] = useState<"checking" | "supported" | "unsupported">(
    "checking"
  );
  const [reducedMotion, setReducedMotion] = useState(false);
  const [introPhase, setIntroPhase] = useState<IntroPhase>("garage");
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("night");
  const [qualityPreset, setQualityPreset] = useState<QualityPreset>("auto");
  const [viewportWidth, setViewportWidth] = useState(1280);
  const [mapExpanded, setMapExpanded] = useState(false);
  const [selectedZoneId, setSelectedZoneId] = useState<ZoneId | null>(null);
  const [visitedZones, setVisitedZones] = useState<ZoneId[]>(["intro-plaza"]);
  const [achievements, setAchievements] = useState<AchievementId[]>([]);
  const [achievementDrawerOpen, setAchievementDrawerOpen] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [audioVolume, setAudioVolume] = useState(0.35);

  const [tourUi, setTourUi] = useState<TourState>({
    active: false,
    paused: false,
    currentIndex: 0,
    arrived: false,
  });

  const [hud, setHud] = useState<HudSnapshot>({
    x: 0,
    z: 16,
    heading: 0,
    speedKmh: 0,
    isBoosting: false,
    nearestZone: WORLD_ZONES[0],
    withinInteractionRadius: false,
    fps: 60,
  });

  const vehicleRef = useRef<VehicleState>(createInitialVehicleState());
  const inputRef = useRef<ControlInput>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    brake: false,
    boost: false,
    jump: false,
  });
  const introPhaseRef = useRef<IntroPhase>("garage");
  const tourStateRef = useRef<TourState>({
    active: false,
    paused: false,
    currentIndex: 0,
    arrived: false,
  });
  const audioRef = useRef<WorldAudioEngine | null>(null);
  const manualDriveAwardedRef = useRef(false);

  const unlockAchievement = useCallback((id: AchievementId) => {
    setAchievements((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      saveUnlockedAchievements(next);
      const def = ACHIEVEMENT_DEFINITIONS.find((a) => a.id === id);
      if (def) {
        setToastText(`Unlocked: ${def.title}`);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (!toastText) return;
    const timer = setTimeout(() => setToastText(null), 3200);
    return () => clearTimeout(timer);
  }, [toastText]);

  useEffect(() => {
    audioRef.current = new WorldAudioEngine();
    const timer = setTimeout(() => {
      const supported = isWebGLAvailable();
      setWebglStatus(supported ? "supported" : "unsupported");
      setViewportWidth(window.innerWidth);

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setReducedMotion(prefersReduced);

      const seen = hasSeenIntro();
      if (prefersReduced || seen) {
        introPhaseRef.current = "complete";
        setIntroPhase("complete");
        vehicleRef.current = createInitialVehicleState();
      } else {
        introPhaseRef.current = "garage";
        setIntroPhase("garage");
      }

      setAchievements(loadUnlockedAchievements());
    }, 0);

    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      audioRef.current?.dispose();
    };
  }, []);

  const qualitySettings = useMemo(
    () => getQualitySettings(qualityPreset, viewportWidth),
    [qualityPreset, viewportWidth]
  );

  const handleIntroPhaseChange = useCallback((phase: IntroPhase) => {
    introPhaseRef.current = phase;
    setIntroPhase(phase);
    if (phase === "complete") {
      markIntroSeen();
    }
  }, []);

  const skipIntro = useCallback(() => {
    introPhaseRef.current = "complete";
    setIntroPhase("complete");
    vehicleRef.current = createInitialVehicleState();
    markIntroSeen();
  }, []);

  const replayIntro = useCallback(() => {
    clearIntroSeen();
    setSelectedZoneId(null);
    setMapExpanded(false);
    tourStateRef.current = { active: false, paused: false, currentIndex: 0, arrived: false };
    setTourUi({ active: false, paused: false, currentIndex: 0, arrived: false });
    vehicleRef.current = createInitialVehicleState({ x: 0, z: 38, heading: 0, speed: 0 });
    introPhaseRef.current = "garage";
    setIntroPhase("garage");
  }, []);

  const handleOpenZone = useCallback(
    (zoneId: ZoneId) => {
      audioRef.current?.playChime();
      setSelectedZoneId(zoneId);
      setVisitedZones((prev) => {
        const next = prev.includes(zoneId) ? prev : [...prev, zoneId];
        if (next.length >= WORLD_ZONES.length) {
          unlockAchievement("universe-completed");
        }
        return next;
      });
      const ach = ZONE_ACHIEVEMENT_MAP[zoneId];
      if (ach) unlockAchievement(ach);
    },
    [unlockAchievement]
  );

  const handleFastTravel = useCallback(
    (zoneId: ZoneId) => {
      const zone = getZoneById(zoneId);
      skipIntro();
      tourStateRef.current = { active: false, paused: false, currentIndex: 0, arrived: false };
      setTourUi({ active: false, paused: false, currentIndex: 0, arrived: false });
      vehicleRef.current = createInitialVehicleState({
        x: zone.approachPoint[0],
        z: zone.approachPoint[2],
        heading: zone.approachHeading,
        speed: 0,
      });
      setVisitedZones((prev) => {
        const next = prev.includes(zoneId) ? prev : [...prev, zoneId];
        if (next.length >= WORLD_ZONES.length) {
          unlockAchievement("universe-completed");
        }
        return next;
      });
      const ach = ZONE_ACHIEVEMENT_MAP[zoneId];
      if (ach) unlockAchievement(ach);
      audioRef.current?.playChime();
    },
    [skipIntro, unlockAchievement]
  );

  const startOrJumpTour = useCallback(
    (index: number) => {
      skipIntro();
      setSelectedZoneId(null);
      const bounded = ((index % TOUR_ZONE_SEQUENCE.length) + TOUR_ZONE_SEQUENCE.length) % TOUR_ZONE_SEQUENCE.length;
      const next: TourState = {
        active: true,
        paused: false,
        currentIndex: bounded,
        arrived: false,
      };
      tourStateRef.current = next;
      setTourUi(next);
    },
    [skipIntro]
  );

  const toggleTourPause = useCallback(() => {
    const next: TourState = {
      ...tourStateRef.current,
      paused: !tourStateRef.current.paused,
    };
    tourStateRef.current = next;
    setTourUi(next);
  }, []);

  const stopTour = useCallback(() => {
    const next: TourState = {
      active: false,
      paused: false,
      currentIndex: 0,
      arrived: false,
    };
    tourStateRef.current = next;
    setTourUi(next);
  }, []);

  const handleTourArrived = useCallback(
    (zoneIndex: number) => {
      const zone = TOUR_ZONE_SEQUENCE[zoneIndex];
      const next: TourState = { ...tourStateRef.current, arrived: true };
      tourStateRef.current = next;
      setTourUi(next);
      if (zone) {
        setVisitedZones((prev) => (prev.includes(zone.id) ? prev : [...prev, zone.id]));
        const ach = ZONE_ACHIEVEMENT_MAP[zone.id];
        if (ach) unlockAchievement(ach);
      }
    },
    [unlockAchievement]
  );

  const handleManualDrive = useCallback(() => {
    if (!manualDriveAwardedRef.current) {
      manualDriveAwardedRef.current = true;
      unlockAchievement("first-drive");
    }
    if (tourStateRef.current.active) {
      stopTour();
    }
  }, [stopTour, unlockAchievement]);

  const handleHudUpdate = useCallback(
    (nextHud: HudSnapshot) => {
      setHud(nextHud);
      if (nextHud.withinInteractionRadius && nextHud.nearestZone) {
        const zId = nextHud.nearestZone.id;
        setVisitedZones((prev) => {
          if (prev.includes(zId)) return prev;
          const updated = [...prev, zId];
          if (updated.length >= WORLD_ZONES.length) {
            unlockAchievement("universe-completed");
          }
          return updated;
        });
        const ach = ZONE_ACHIEVEMENT_MAP[zId];
        if (ach) unlockAchievement(ach);
      }
    },
    [unlockAchievement]
  );

  const handleRespawn = useCallback(() => {
    stopTour();
    vehicleRef.current = respawnVehicle();
    audioRef.current?.playChime();
  }, [stopTour]);

  const handleHorn = useCallback(() => {
    vehicleRef.current.hornPulse = 1;
    audioRef.current?.playHorn();
  }, []);

  useVehicleControls({
    inputRef,
    enabled: webglStatus === "supported" && introPhase === "complete",
    hasActiveModal: Boolean(selectedZoneId || mapExpanded || achievementDrawerOpen),
    onInteract: () => {
      if (hud.withinInteractionRadius && hud.nearestZone) {
        handleOpenZone(hud.nearestZone.id);
      }
    },
    onToggleMap: () => setMapExpanded((prev) => !prev),
    onRespawn: handleRespawn,
    onHorn: handleHorn,
    onEscape: () => {
      if (selectedZoneId) {
        setSelectedZoneId(null);
      } else if (mapExpanded) {
        setMapExpanded(false);
      } else if (achievementDrawerOpen) {
        setAchievementDrawerOpen(false);
      } else if (tourStateRef.current.active) {
        toggleTourPause();
      }
    },
  });

  // Expose observational state for deterministic Playwright testing
  useEffect(() => {
    const win = window as unknown as {
      __UNIVERSE_TEST_API__?: {
        getState: () => {
          webglStatus: string;
          introPhase: IntroPhase;
          x: number;
          z: number;
          heading: number;
          speed: number;
          nearestZoneId: string | null;
          withinInteractionRadius: boolean;
          tourActive: boolean;
          tourIndex: number;
          fps: number;
        };
      };
    };
    win.__UNIVERSE_TEST_API__ = {
      getState: () => ({
        webglStatus,
        introPhase: introPhaseRef.current,
        x: Number(vehicleRef.current.x.toFixed(2)),
        z: Number(vehicleRef.current.z.toFixed(2)),
        heading: Number(vehicleRef.current.heading.toFixed(2)),
        speed: Number(vehicleRef.current.speed.toFixed(2)),
        nearestZoneId: hud.nearestZone?.id ?? null,
        withinInteractionRadius: hud.withinInteractionRadius,
        tourActive: tourStateRef.current.active,
        tourIndex: tourStateRef.current.currentIndex,
        fps: hud.fps,
      }),
    };
  }, [webglStatus, hud]);

  const selectedZone = useMemo(
    () => (selectedZoneId ? getZoneById(selectedZoneId) : null),
    [selectedZoneId]
  );

  const fallbackElement = (
    <>
      <WebGLFallbackView
        reason="WebGL context unavailable"
        onSelectZone={(id) => handleOpenZone(id)}
      />
      <ZonePanelModal
        zone={selectedZone}
        snapshot={snapshot}
        onClose={() => setSelectedZoneId(null)}
      />
    </>
  );

  if (webglStatus === "unsupported") {
    return fallbackElement;
  }

  const activeTourZone: WorldZone | undefined = tourUi.active
    ? TOUR_ZONE_SEQUENCE[tourUi.currentIndex]
    : undefined;

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#090D16] text-[#F8FAFC]">
      {/* Accessible Skip Link to Recruiter Mode */}
      <Link href="/hire" className="skip-link">
        Open Recruiter Mode (/hire)
      </Link>

      {/* Isolated Client 3D Canvas */}
      <CanvasErrorBoundary fallback={fallbackElement}>
        {webglStatus === "supported" && (
          <Canvas
            shadows={qualitySettings.shadows}
            dpr={qualitySettings.dpr}
            camera={{ position: [16, 15, 32], fov: 48, near: 0.2, far: 300 }}
            gl={{
              antialias: qualitySettings.antialias,
              powerPreference: "high-performance",
            }}
          >
            <UniverseScene
              vehicleRef={vehicleRef}
              inputRef={inputRef}
              introPhaseRef={introPhaseRef}
              tourStateRef={tourStateRef}
              activeZoneId={
                hud.withinInteractionRadius && hud.nearestZone
                  ? hud.nearestZone.id
                  : null
              }
              timeOfDay={timeOfDay}
              quality={qualitySettings}
              reducedMotion={reducedMotion}
              audioEngine={audioRef.current ?? new WorldAudioEngine()}
              onIntroPhaseChange={handleIntroPhaseChange}
              onHudUpdate={handleHudUpdate}
              onZoneSelect={handleOpenZone}
              onTourArrived={handleTourArrived}
              onManualDrive={handleManualDrive}
            />
          </Canvas>
        )}
      </CanvasErrorBoundary>

      {/* Persistent Recruiter-First Navigation Overlay */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 p-3 sm:p-4">
        <div className="pointer-events-auto mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 rounded-xl border border-[#263244] bg-[#0B1018]/90 px-3 py-2 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#263244] bg-[#111C2C] font-mono text-xs font-bold text-[#60A5FA]">
              RS
            </span>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-[#F8FAFC]">
                Rashmi&apos;s Engineering Universe
              </p>
              <p className="font-mono text-[10px] text-[#94A3B8]">
                Drive. Explore. Discover.
              </p>
            </div>
          </div>

          <nav aria-label="Portfolio navigation" className="hidden items-center gap-1 lg:flex">
            <Link href="/projects" className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#CBD5E1] hover:bg-[#111C2C] hover:text-white">
              Projects
            </Link>
            <Link href="/open-source" className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#CBD5E1] hover:bg-[#111C2C] hover:text-white">
              Open Source
            </Link>
            <Link href="/about" className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#CBD5E1] hover:bg-[#111C2C] hover:text-white">
              About
            </Link>
            <Link href="/contact" className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#CBD5E1] hover:bg-[#111C2C] hover:text-white">
              Contact
            </Link>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[#263244] bg-[#111C2C] px-2.5 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#60A5FA]"
            >
              <FileDown className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-1.5">
            <Link
              href="/hire"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#60A5FA] px-3 py-1.5 text-xs font-semibold text-[#0B1018] hover:opacity-90"
            >
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Recruiter Mode</span>
            </Link>

            <button
              type="button"
              onClick={() => setMapExpanded(true)}
              aria-label="Open world map"
              className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[#263244] bg-[#111C2C] px-2.5 py-1.5 text-xs text-[#F8FAFC] hover:border-[#60A5FA]"
            >
              <MapIcon className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
              <span className="hidden sm:inline">Map</span>
            </button>

            <button
              type="button"
              onClick={() => (tourUi.active ? stopTour() : startOrJumpTour(0))}
              aria-label={tourUi.active ? "Stop guided tour" : "Start guided tour"}
              className={`inline-flex min-h-9 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs ${
                tourUi.active
                  ? "border-[#A78BFA] bg-[#A78BFA]/20 text-[#E9D5FF]"
                  : "border-[#263244] bg-[#111C2C] text-[#F8FAFC]"
              }`}
            >
              <Route className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              <span className="hidden sm:inline">{tourUi.active ? "Exit Tour" : "Guided Tour"}</span>
            </button>

            <button
              type="button"
              onClick={() => setTimeOfDay((t) => (t === "night" ? "day" : "night"))}
              aria-label={timeOfDay === "night" ? "Switch to day lighting" : "Switch to night lighting"}
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-[#263244] bg-[#111C2C] text-[#F8FAFC]"
            >
              {timeOfDay === "night" ? (
                <Sun className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              )}
            </button>

            <select
              aria-label="Graphics quality"
              value={qualityPreset}
              onChange={(e) => setQualityPreset(e.target.value as QualityPreset)}
              className="hidden min-h-9 rounded-lg border border-[#263244] bg-[#111C2C] px-2 font-mono text-[11px] text-[#F8FAFC] md:block"
            >
              <option value="auto">Quality: Auto ({qualitySettings.tier})</option>
              <option value="low">Quality: Low</option>
              <option value="medium">Quality: Medium</option>
              <option value="high">Quality: High</option>
            </select>

            <button
              type="button"
              onClick={() => {
                const enabled = audioRef.current?.toggle() ?? false;
                setAudioEnabled(enabled);
              }}
              aria-label={audioEnabled ? "Mute audio" : "Enable audio"}
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-[#263244] bg-[#111C2C] text-[#F8FAFC]"
            >
              {audioEnabled ? (
                <Volume2 className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
              )}
            </button>

            {audioEnabled && (
              <input
                type="range"
                aria-label="Audio volume"
                min={0}
                max={1}
                step={0.05}
                value={audioVolume}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setAudioVolume(val);
                  audioRef.current?.setVolume(val);
                }}
                className="hidden w-16 accent-[#4ADE80] md:block"
              />
            )}

            <button
              type="button"
              onClick={() => setAchievementDrawerOpen((p) => !p)}
              aria-label="View visitor achievements"
              className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[#263244] bg-[#111C2C] px-2.5 py-1.5 font-mono text-xs text-[#FBBF24]"
            >
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {achievements.length}/{ACHIEVEMENT_DEFINITIONS.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Intro Overlay (Immediate HTML intro + Skip Intro + Scene 3 Card) */}
      {introPhase !== "complete" && (
        <div
          data-testid="cinematic-intro-overlay"
          className="pointer-events-none fixed inset-0 z-40 flex flex-col justify-between p-4 pt-20 sm:p-8 sm:pt-24"
        >
          <div className="pointer-events-auto flex justify-end">
            <button
              type="button"
              onClick={skipIntro}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#263244] bg-[#0B1018]/90 px-4 py-2 font-mono text-xs font-semibold text-[#F8FAFC] shadow-lg backdrop-blur-md hover:border-[#60A5FA]"
            >
              <SkipForward className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <span>Skip Intro</span>
            </button>
          </div>

          <div className="pointer-events-auto mx-auto mb-4 w-full max-w-xl rounded-2xl border border-[#263244] bg-[#0B1018]/88 p-5 shadow-2xl backdrop-blur-md sm:p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
              {introPhase === "garage"
                ? "Scene 1 · Garage Awakening"
                : introPhase === "journey"
                ? "Scene 2 · Entering Engineering City"
                : "Scene 3 · Introduction Plaza"}
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
              {profile.name}
            </h1>
            <p className="mt-1 font-mono text-xs text-[#94A3B8]">
              Software Engineer · {profile.heroSubheadline}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
              “I build secure, observable backend systems, event-driven architectures and governed AI infrastructure.”
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={skipIntro}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#60A5FA] px-4 py-2 text-xs font-semibold text-[#0B1018]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Explore World</span>
              </button>
              <button
                type="button"
                onClick={() => startOrJumpTour(0)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#263244] bg-[#111C2C] px-3.5 py-2 text-xs font-medium text-[#F8FAFC]"
              >
                <Route className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                <span>Guided Tour</span>
              </button>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#263244] bg-[#111C2C] px-3.5 py-2 text-xs font-medium text-[#F8FAFC]"
              >
                <FileDown className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                <span>View Resume</span>
              </a>
              <Link
                href="/hire"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#263244] bg-[#111C2C] px-3.5 py-2 text-xs font-medium text-[#94A3B8] hover:text-white"
              >
                <span>Recruiter Mode</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Active Interactive World HUD */}
      {introPhase === "complete" && (
        <>
          {/* Proximity Interaction Floating Prompt */}
          {hud.withinInteractionRadius && hud.nearestZone && !selectedZoneId && (
            <div className="pointer-events-none fixed inset-x-0 bottom-28 z-30 flex justify-center px-4 md:bottom-8">
              <div className="pointer-events-auto flex flex-wrap items-center gap-3 rounded-full border border-[#60A5FA]/50 bg-[#0B1018]/92 px-5 py-2.5 shadow-2xl backdrop-blur-md">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4ADE80]" aria-hidden="true" />
                <span className="text-xs font-medium text-[#F8FAFC]">
                  Near <strong>{hud.nearestZone.title}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenZone(hud.nearestZone!.id)}
                  className="rounded-full bg-[#60A5FA] px-3.5 py-1 font-mono text-xs font-semibold text-[#0B1018]"
                >
                  Enter / Open
                </button>
              </div>
            </div>
          )}

          {/* Guided Tour Overlay Controls */}
          {tourUi.active && activeTourZone && (
            <div
              data-testid="guided-tour-bar"
              className="fixed inset-x-0 top-20 z-30 mx-auto w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-[#A78BFA]/50 bg-[#0B1018]/92 p-4 shadow-2xl backdrop-blur-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#A78BFA]">
                    GUIDED TOUR · STOP {tourUi.currentIndex + 1} / {TOUR_ZONE_SEQUENCE.length}
                  </p>
                  <h2 className="text-base font-bold text-[#F8FAFC]">
                    {activeTourZone.title}
                  </h2>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => startOrJumpTour(tourUi.currentIndex - 1)}
                    aria-label="Previous tour stop"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#263244] bg-[#111C2C] text-[#F8FAFC]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={toggleTourPause}
                    aria-label={tourUi.paused ? "Resume tour" : "Pause tour"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#263244] bg-[#111C2C] text-[#F8FAFC]"
                  >
                    {tourUi.paused ? (
                      <Play className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => startOrJumpTour(tourUi.currentIndex + 1)}
                    aria-label="Next tour stop"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#263244] bg-[#111C2C] text-[#F8FAFC]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={stopTour}
                    className="rounded-lg border border-[#263244] bg-[#111C2C] px-2.5 py-1.5 font-mono text-xs text-[#94A3B8] hover:text-white"
                  >
                    Drive Manually
                  </button>
                </div>
              </div>
              <p className="mt-1.5 text-xs text-[#CBD5E1]">{activeTourZone.description}</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenZone(activeTourZone.id)}
                  className="rounded-lg bg-[#60A5FA] px-3 py-1.5 font-mono text-xs font-semibold text-[#0B1018]"
                >
                  Inspect Interactive Panel
                </button>
                <Link
                  href={activeTourZone.routeHref}
                  className="rounded-lg border border-[#263244] bg-[#111C2C] px-3 py-1.5 font-mono text-xs text-[#F8FAFC]"
                >
                  Open Full Case Study
                </Link>
              </div>
            </div>
          )}

          {/* Bottom-Left Controls Hint & Speed Telemetry (Desktop) */}
          <div className="pointer-events-none fixed bottom-4 left-4 z-20 hidden flex-col gap-2 md:flex">
            <div className="pointer-events-auto rounded-xl border border-[#263244] bg-[#0B1018]/88 px-3.5 py-2.5 font-mono text-[11px] text-[#94A3B8] backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-[#F8FAFC]">
                  {hud.speedKmh} km/h
                </span>
                {hud.isBoosting && <span className="text-[#38BDF8]">BOOST</span>}
                <span className="text-[#64748B]">{hud.fps} FPS</span>
              </div>
              <p className="mt-1 text-[10px]">
                WASD/Arrows: Drive · Space: Brake · Shift: Boost · Enter: Open · M: Map · R: Respawn
              </p>
              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRespawn}
                  className="inline-flex items-center gap-1 rounded border border-[#263244] bg-[#111C2C] px-2 py-0.5 text-[10px] text-[#CBD5E1] hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Respawn</span>
                </button>
                <button
                  type="button"
                  onClick={replayIntro}
                  className="rounded border border-[#263244] bg-[#111C2C] px-2 py-0.5 text-[10px] text-[#CBD5E1] hover:text-white"
                >
                  Replay Intro
                </button>
              </div>
            </div>
          </div>

          {/* Bottom-Right Interactive Mini-Map */}
          <div className="fixed bottom-4 right-4 z-20">
            <UniverseMiniMap
              truckX={hud.x}
              truckZ={hud.z}
              visitedZones={visitedZones}
              tourZoneId={activeTourZone?.id}
              expanded={mapExpanded}
              onToggleExpanded={() => setMapExpanded((p) => !p)}
              onFastTravel={handleFastTravel}
            />
          </div>

          {/* Mobile Touch Controls */}
          <MobileTouchControls
            inputRef={inputRef}
            canInteract={Boolean(hud.withinInteractionRadius && hud.nearestZone)}
            activeZoneTitle={hud.nearestZone?.shortTitle}
            onInteract={() => {
              if (hud.withinInteractionRadius && hud.nearestZone) {
                handleOpenZone(hud.nearestZone.id);
              }
            }}
            onToggleMap={() => setMapExpanded((p) => !p)}
            onToggleTour={() => (tourUi.active ? stopTour() : startOrJumpTour(0))}
          />
        </>
      )}

      {/* Achievement Toast */}
      {toastText && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 z-40 -translate-x-1/2 rounded-full border border-[#FBBF24]/50 bg-[#0B1018]/95 px-4 py-2 font-mono text-xs font-semibold text-[#FBBF24] shadow-xl"
        >
          {toastText}
        </div>
      )}

      {/* Visitor Achievements Modal */}
      {achievementDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visitor Exploration Achievements"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#263244] bg-[#0B1018] p-6 text-[#F8FAFC]">
            <div className="flex items-center justify-between border-b border-[#263244] pb-3">
              <h2 className="text-lg font-bold">Visitor Exploration Progress</h2>
              <button
                type="button"
                onClick={() => setAchievementDrawerOpen(false)}
                className="rounded-lg border border-[#263244] bg-[#111C2C] px-3 py-1 text-xs"
              >
                Close
              </button>
            </div>
            <p className="mt-2 text-xs text-[#94A3B8]">
              Stored locally in your browser as you explore destinations in Rashmi&apos;s Engineering Universe.
            </p>
            <div className="mt-4 space-y-2.5">
              {ACHIEVEMENT_DEFINITIONS.map((ach) => {
                const unlocked = achievements.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    className={`rounded-xl border p-3 ${
                      unlocked
                        ? "border-[#4ADE80]/40 bg-[#4ADE80]/10"
                        : "border-[#263244] bg-[#111C2C]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{ach.title}</span>
                      <span className="font-mono text-[11px] text-[#94A3B8]">
                        {unlocked ? "Unlocked" : "Locked"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#94A3B8]">{ach.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Accessible Zone Inspection Drawer */}
      <ZonePanelModal
        zone={selectedZone}
        snapshot={snapshot}
        onClose={() => setSelectedZoneId(null)}
      />
    </div>
  );
}
