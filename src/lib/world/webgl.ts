import type { QualityPreset, ResolvedQuality } from "@/lib/world/types";

export interface QualitySettings {
  tier: ResolvedQuality;
  dpr: [number, number];
  shadows: boolean;
  shadowMapSize: number;
  particleCount: number;
  cloudCount: number;
  antialias: boolean;
}

export function isWebGLAvailable(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function resolveQualityTier(
  preset: QualityPreset,
  viewportWidth: number = typeof window !== "undefined" ? window.innerWidth : 1280,
  deviceMemoryGb: number = 8
): ResolvedQuality {
  if (preset !== "auto") {
    return preset;
  }
  if (viewportWidth < 640 || deviceMemoryGb <= 2) {
    return "low";
  }
  if (viewportWidth < 1024 || deviceMemoryGb <= 4) {
    return "medium";
  }
  return "high";
}

export function getQualitySettings(
  preset: QualityPreset,
  viewportWidth?: number
): QualitySettings {
  const mem =
    typeof navigator !== "undefined" &&
    "deviceMemory" in navigator &&
    typeof (navigator as { deviceMemory?: number }).deviceMemory === "number"
      ? (navigator as { deviceMemory: number }).deviceMemory
      : 8;

  const tier = resolveQualityTier(preset, viewportWidth, mem);

  if (tier === "low") {
    return {
      tier,
      dpr: [1, 1],
      shadows: false,
      shadowMapSize: 512,
      particleCount: 30,
      cloudCount: 5,
      antialias: false,
    };
  }

  if (tier === "medium") {
    return {
      tier,
      dpr: [1, 1.5],
      shadows: true,
      shadowMapSize: 1024,
      particleCount: 70,
      cloudCount: 8,
      antialias: true,
    };
  }

  return {
    tier,
    dpr: [1, 2],
    shadows: true,
    shadowMapSize: 2048,
    particleCount: 120,
    cloudCount: 12,
    antialias: true,
  };
}
