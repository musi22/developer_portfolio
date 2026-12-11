import { describe, it, expect } from "vitest";
import { findNearestZone, WORLD_ZONES } from "@/lib/world/map";
import {
  createInitialVehicleState,
  respawnVehicle,
  stepVehiclePhysics,
  VEHICLE_CONSTANTS,
} from "@/lib/world/physics";
import type { ControlInput } from "@/lib/world/types";

const IDLE_INPUT: ControlInput = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  brake: false,
  boost: false,
  jump: false,
};

describe("3D Vehicle Physics & Collision Controller", () => {
  it("accelerates forward, rotates wheels, and pitches chassis", () => {
    let v = createInitialVehicleState();
    for (let i = 0; i < 20; i++) {
      v = stepVehiclePhysics(v, { ...IDLE_INPUT, forward: true }, 0.03, []);
    }

    expect(v.speed).toBeGreaterThan(5);
    expect(v.z).toBeLessThan(16); // Heading 0 moves along -Z
    expect(v.wheelSpin).toBeGreaterThan(0);
    expect(v.pitch).toBeGreaterThan(0);
  });

  it("applies braking, reverse, boost speed, and steering yaw", () => {
    let v = createInitialVehicleState({ speed: 15 });
    v = stepVehiclePhysics(v, { ...IDLE_INPUT, brake: true }, 0.05, []);
    expect(v.speed).toBeLessThan(15);
    expect(v.isBraking).toBe(true);

    let boosted = createInitialVehicleState({ speed: 20 });
    for (let i = 0; i < 30; i++) {
      boosted = stepVehiclePhysics(
        boosted,
        { ...IDLE_INPUT, forward: true, boost: true },
        0.04,
        []
      );
    }
    expect(boosted.speed).toBeGreaterThan(VEHICLE_CONSTANTS.maxForwardSpeed);
    expect(boosted.speed).toBeLessThanOrEqual(VEHICLE_CONSTANTS.maxBoostSpeed);

    let turning = createInitialVehicleState({ speed: 10, heading: 0 });
    turning = stepVehiclePhysics(turning, { ...IDLE_INPUT, forward: true, left: true }, 0.05, []);
    expect(turning.heading).toBeGreaterThan(0);
    expect(turning.roll).toBeLessThan(0);

    let rev = createInitialVehicleState({ speed: 0 });
    for (let i = 0; i < 20; i++) {
      rev = stepVehiclePhysics(rev, { ...IDLE_INPUT, backward: true }, 0.04, []);
    }
    expect(rev.speed).toBeLessThan(0);
    expect(rev.isReversing).toBe(true);
  });

  it("supports stable jump with gravity and lands cleanly at ground y=0", () => {
    let v = createInitialVehicleState();
    v = stepVehiclePhysics(v, { ...IDLE_INPUT, jump: true }, 0.02, []);
    expect(v.y).toBeGreaterThan(0);
    expect(v.isGrounded).toBe(false);

    for (let i = 0; i < 60; i++) {
      v = stepVehiclePhysics(v, IDLE_INPUT, 0.03, []);
    }
    expect(v.y).toBe(0);
    expect(v.vy).toBe(0);
    expect(v.isGrounded).toBe(true);
  });

  it("resolves AABB building collisions, clamps to world bounds, and respawns cleanly", () => {
    const collider = [{ id: "wall", minX: -2, maxX: 2, minZ: 10, maxZ: 14 }];
    const hit = stepVehiclePhysics(
      createInitialVehicleState({ x: 0, z: 15.2, speed: 15 }),
      { ...IDLE_INPUT, forward: true },
      0.04,
      collider
    );
    expect(hit.z).toBeGreaterThanOrEqual(14 + VEHICLE_CONSTANTS.chassisRadius - 0.01);

    const bounded = stepVehiclePhysics(
      createInitialVehicleState({ x: 100, z: -100, speed: 10 }),
      { ...IDLE_INPUT, forward: true },
      0.04,
      []
    );
    expect(bounded.x).toBeLessThanOrEqual(88);
    expect(bounded.z).toBeGreaterThanOrEqual(-78);

    const respawned = respawnVehicle();
    expect(respawned.x).toBe(0);
    expect(respawned.z).toBe(16);
    expect(respawned.speed).toBe(0);
  });

  it("ensures every zone approachPoint lands strictly inside interactionRadius", () => {
    for (const zone of WORLD_ZONES) {
      const hit = findNearestZone(zone.approachPoint[0], zone.approachPoint[2]);
      expect(hit.zone.id).toBe(zone.id);
      expect(hit.withinRadius).toBe(true);
    }
  });
});
