import type { IntroPhase } from "@/lib/world/types";

export const INTRO_SEEN_STORAGE_KEY = "rashmi-universe-intro-seen-v3";

export const INTRO_TOTAL_DURATION_SEC = 7.2;

export interface IntroFrameState {
  phase: IntroPhase;
  elapsed: number;
  garageLightsLit: number; // 0..4 sequential overhead lights
  garageDoorOpen: number; // 0..1 vertical door progress
  headlightsOn: boolean;
  truckPos: [number, number, number];
  truckHeading: number;
  wheelSpin: number;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  showPlazaOverlay: boolean;
  showWorldHud: boolean;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Evaluates deterministic 7.2s 4-scene cinematic opening sequence:
 * - 0.0s .. 2.0s: Scene 1 — Garage awakening (lights 1-4, door opens, headlights on)
 * - 2.0s .. 4.6s: Scene 2 — Journey along Central Avenue
 * - 4.6s .. 6.0s: Scene 3 — Arrival at Introduction Plaza (RASHMI SHAW monument)
 * - 6.0s .. 7.2s: Scene 4 — World reveal zoom-out & control handoff
 */
export function evaluateIntroFrame(elapsedSec: number): IntroFrameState {
  const t = Math.max(0, elapsedSec);

  if (t < 2.0) {
    const p = smoothstep(t / 2.0);
    const garageLightsLit = Math.min(4, Math.floor((t / 1.1) * 4) + 1);
    const garageDoorOpen = smoothstep((t - 0.35) / 1.2);
    const headlightsOn = t >= 0.9;
    const driveOut = smoothstep((t - 1.25) / 0.75);
    const z = lerp(38, 33, driveOut);

    return {
      phase: "garage",
      elapsed: t,
      garageLightsLit,
      garageDoorOpen,
      headlightsOn,
      truckPos: [0, 0, z],
      truckHeading: 0,
      wheelSpin: driveOut * 10,
      cameraPos: [lerp(11, 7.5, p), lerp(5.5, 4.4, p), lerp(23, 25, p)],
      cameraTarget: [0, 1.4, lerp(37, 33, driveOut)],
      showPlazaOverlay: false,
      showWorldHud: false,
    };
  }

  if (t < 4.6) {
    const p = smoothstep((t - 2.0) / 2.6);
    const z = lerp(33, 15.5, p);

    return {
      phase: "journey",
      elapsed: t,
      garageLightsLit: 4,
      garageDoorOpen: 1,
      headlightsOn: true,
      truckPos: [0, 0, z],
      truckHeading: 0,
      wheelSpin: 10 + p * 36,
      cameraPos: [lerp(7.5, 9.5, p), lerp(4.4, 6.2, p), z + lerp(8.5, 11.5, p)],
      cameraTarget: [0, 1.6, z - 6],
      showPlazaOverlay: false,
      showWorldHud: false,
    };
  }

  if (t < 6.0) {
    const p = smoothstep((t - 4.6) / 1.4);
    const z = lerp(15.5, 14, p);

    return {
      phase: "plaza",
      elapsed: t,
      garageLightsLit: 4,
      garageDoorOpen: 1,
      headlightsOn: true,
      truckPos: [0, 0, z],
      truckHeading: 0,
      wheelSpin: 46 + p * 3,
      cameraPos: [lerp(9.5, 12, p), lerp(6.2, 8.5, p), lerp(27, 29, p)],
      cameraTarget: [0, 2.5, 3],
      showPlazaOverlay: true,
      showWorldHud: false,
    };
  }

  if (t < INTRO_TOTAL_DURATION_SEC) {
    const p = smoothstep((t - 6.0) / (INTRO_TOTAL_DURATION_SEC - 6.0));

    return {
      phase: "reveal",
      elapsed: t,
      garageLightsLit: 4,
      garageDoorOpen: 1,
      headlightsOn: true,
      truckPos: [0, 0, 14],
      truckHeading: 0,
      wheelSpin: 49,
      cameraPos: [lerp(12, 16, p), lerp(8.5, 15, p), lerp(29, 32, p)],
      cameraTarget: [0, 1.2, lerp(3, 10, p)],
      showPlazaOverlay: true,
      showWorldHud: p > 0.65,
    };
  }

  return {
    phase: "complete",
    elapsed: t,
    garageLightsLit: 4,
    garageDoorOpen: 1,
    headlightsOn: true,
    truckPos: [0, 0, 14],
    truckHeading: 0,
    wheelSpin: 49,
    cameraPos: [16, 15, 32],
    cameraTarget: [0, 1.2, 14],
    showPlazaOverlay: false,
    showWorldHud: true,
  };
}

export function hasSeenIntro(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(INTRO_SEEN_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function markIntroSeen(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(INTRO_SEEN_STORAGE_KEY, "1");
  } catch {
    // Ignore storage restriction errors
  }
}

export function clearIntroSeen(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(INTRO_SEEN_STORAGE_KEY);
  } catch {
    // Ignore storage restriction errors
  }
}
