import { describe, it, expect, beforeEach } from "vitest";
import {
  clearIntroSeen,
  evaluateIntroFrame,
  hasSeenIntro,
  INTRO_TOTAL_DURATION_SEC,
  markIntroSeen,
} from "@/lib/world/cinematic";
import { findNearestZone, getZoneById, WORLD_ZONES } from "@/lib/world/map";
import { computeTourSteeringInput, TOUR_ZONE_SEQUENCE } from "@/lib/world/tour";
import { createInitialVehicleState } from "@/lib/world/physics";
import { getQualitySettings } from "@/lib/world/webgl";
import {
  ACHIEVEMENT_DEFINITIONS,
  loadUnlockedAchievements,
  saveUnlockedAchievements,
} from "@/lib/world/achievements";

describe("3D World Systems (Cinematic, Map, Tour, Quality, Achievements)", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("evaluates all 4 cinematic intro scenes and persists skip preference", () => {
    expect(evaluateIntroFrame(0.5).phase).toBe("garage");
    expect(evaluateIntroFrame(1.4).headlightsOn).toBe(true);
    expect(evaluateIntroFrame(3.0).phase).toBe("journey");
    expect(evaluateIntroFrame(5.2).phase).toBe("plaza");
    expect(evaluateIntroFrame(5.2).showPlazaOverlay).toBe(true);
    expect(evaluateIntroFrame(6.5).phase).toBe("reveal");
    expect(evaluateIntroFrame(INTRO_TOTAL_DURATION_SEC + 0.5).phase).toBe("complete");

    expect(hasSeenIntro()).toBe(false);
    markIntroSeen();
    expect(hasSeenIntro()).toBe(true);
    clearIntroSeen();
    expect(hasSeenIntro()).toBe(false);
  });

  it("locates nearest destination zones and interaction radii accurately", () => {
    expect(WORLD_ZONES).toHaveLength(7);

    const sa = getZoneById("streamalpha");
    const nearSA = findNearestZone(sa.approachPoint[0], sa.approachPoint[2]);
    expect(nearSA.zone.id).toBe("streamalpha");

    const insideSA = findNearestZone(sa.position[0] + 4, sa.position[2]);
    expect(insideSA.withinRadius).toBe(true);
  });

  it("steers guided tour waypoints and stops upon arrival", () => {
    expect(TOUR_ZONE_SEQUENCE.map((z) => z.id)).toEqual([
      "intro-plaza",
      "streamalpha",
      "mcpshield",
      "open-source",
      "ai-agent-lab",
      "nit-campus",
      "contact-airport",
    ]);

    const target = TOUR_ZONE_SEQUENCE[1];
    const far = computeTourSteeringInput(createInitialVehicleState(), target);
    expect(far.arrived).toBe(false);
    expect(far.input.forward || far.input.left || far.input.right).toBe(true);

    const parked = computeTourSteeringInput(
      createInitialVehicleState({
        x: target.approachPoint[0],
        z: target.approachPoint[2],
        speed: 0.2,
      }),
      target
    );
    expect(parked.arrived).toBe(true);
  });

  it("resolves quality tiers and persists visitor achievements locally", () => {
    expect(getQualitySettings("low").shadows).toBe(false);
    expect(getQualitySettings("high").shadowMapSize).toBe(2048);
    expect(getQualitySettings("auto", 390).tier).toBe("low");
    expect(getQualitySettings("auto", 1440).tier).toBe("high");

    expect(ACHIEVEMENT_DEFINITIONS.length).toBeGreaterThanOrEqual(6);
    saveUnlockedAchievements(["first-drive", "distributed-systems"]);
    expect(loadUnlockedAchievements()).toEqual(["first-drive", "distributed-systems"]);
  });
});
