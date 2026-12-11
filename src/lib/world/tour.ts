import { WORLD_ZONES } from "@/lib/world/map";
import type { ControlInput, VehicleState, WorldZone } from "@/lib/world/types";

export const TOUR_ZONE_SEQUENCE: WorldZone[] = [...WORLD_ZONES].sort(
  (a, b) => a.order - b.order
);

function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/**
 * Generates synthetic ControlInput steering the vehicle smoothly toward the active tour stop's approachPoint.
 * Returns `{ input, arrived }` so the physics controller remains unified across manual and tour driving.
 */
export function computeTourSteeringInput(
  vehicle: VehicleState,
  targetZone: WorldZone
): { input: ControlInput; arrived: boolean; distance: number } {
  const tx = targetZone.approachPoint[0];
  const tz = targetZone.approachPoint[2];
  const dx = tx - vehicle.x;
  const dz = tz - vehicle.z;
  const distance = Math.hypot(dx, dz);

  if (distance <= 2.4) {
    return {
      input: {
        forward: false,
        backward: false,
        left: false,
        right: false,
        brake: Math.abs(vehicle.speed) > 0.3,
        boost: false,
        jump: false,
      },
      arrived: Math.abs(vehicle.speed) <= 1.2,
      distance,
    };
  }

  // Desired heading so forward vector (-sin(h), -cos(h)) points toward (dx, dz)
  const desiredHeading = Math.atan2(-dx, -dz);
  const angleError = normalizeAngle(desiredHeading - vehicle.heading);

  const analogX = Math.max(-1, Math.min(1, -angleError * 1.8));
  const sharpTurn = Math.abs(angleError) > 0.9;
  const slowNearTarget = distance < 8;

  return {
    input: {
      forward: !sharpTurn,
      backward: false,
      left: angleError > 0.08,
      right: angleError < -0.08,
      brake: false,
      boost: distance > 28 && Math.abs(angleError) < 0.25,
      jump: false,
      analogX,
      analogY: slowNearTarget ? 0.55 : sharpTurn ? 0.35 : 0.9,
    },
    arrived: false,
    distance,
  };
}
