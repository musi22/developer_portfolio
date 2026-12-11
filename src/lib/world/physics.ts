import {
  BOOST_PADS,
  DEFAULT_SPAWN,
  WORLD_BOUNDS,
  WORLD_COLLIDERS,
} from "@/lib/world/map";
import type { AABBCollider, ControlInput, VehicleState } from "@/lib/world/types";

export const VEHICLE_CONSTANTS = {
  maxForwardSpeed: 22,
  maxBoostSpeed: 31,
  maxReverseSpeed: 10,
  acceleration: 24,
  boostAcceleration: 36,
  brakeDeceleration: 38,
  naturalDrag: 8.5,
  steerSpeed: 2.5,
  maxVisualSteer: 0.45,
  wheelRadius: 0.48,
  chassisRadius: 1.55,
  jumpVelocity: 7.2,
  gravity: 20,
} as const;

export function createInitialVehicleState(
  overrides: Partial<VehicleState> = {}
): VehicleState {
  return {
    x: DEFAULT_SPAWN.x,
    y: 0,
    z: DEFAULT_SPAWN.z,
    vy: 0,
    heading: DEFAULT_SPAWN.heading,
    speed: 0,
    steerAngle: 0,
    wheelSpin: 0,
    pitch: 0,
    roll: 0,
    isGrounded: true,
    isBraking: false,
    isBoosting: false,
    isReversing: false,
    hornPulse: 0,
    ...overrides,
  };
}

export function respawnVehicle(): VehicleState {
  return createInitialVehicleState();
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function resolveAABBCollision(
  x: number,
  z: number,
  radius: number,
  collider: AABBCollider
): { x: number; z: number; collided: boolean } {
  const closestX = clamp(x, collider.minX, collider.maxX);
  const closestZ = clamp(z, collider.minZ, collider.maxZ);
  const dx = x - closestX;
  const dz = z - closestZ;
  const distSq = dx * dx + dz * dz;

  if (distSq >= radius * radius) {
    return { x, z, collided: false };
  }

  if (distSq > 1e-6) {
    const dist = Math.sqrt(distSq);
    const overlap = radius - dist;
    return {
      x: x + (dx / dist) * overlap,
      z: z + (dz / dist) * overlap,
      collided: true,
    };
  }

  // Fallback if center is inside box: push out along nearest edge
  const left = Math.abs(x - collider.minX);
  const right = Math.abs(collider.maxX - x);
  const top = Math.abs(z - collider.minZ);
  const bottom = Math.abs(collider.maxZ - z);
  const minPen = Math.min(left, right, top, bottom);

  if (minPen === left) return { x: collider.minX - radius, z, collided: true };
  if (minPen === right) return { x: collider.maxX + radius, z, collided: true };
  if (minPen === top) return { x, z: collider.minZ - radius, collided: true };
  return { x, z: collider.maxZ + radius, collided: true };
}

export function stepVehiclePhysics(
  prev: VehicleState,
  input: ControlInput,
  rawDt: number,
  colliders: AABBCollider[] = WORLD_COLLIDERS
): VehicleState {
  const dt = Math.min(Math.max(rawDt, 0.001), 0.05);

  const throttleInput =
    typeof input.analogY === "number" && Math.abs(input.analogY) > 0.05
      ? clamp(input.analogY, -1, 1)
      : (input.forward ? 1 : 0) - (input.backward ? 1 : 0);

  const steerInput =
    typeof input.analogX === "number" && Math.abs(input.analogX) > 0.05
      ? clamp(input.analogX, -1, 1)
      : (input.right ? 1 : 0) - (input.left ? 1 : 0);

  const onBoostPad = BOOST_PADS.some(
    (pad) => Math.hypot(prev.x - pad.x, prev.z - pad.z) <= pad.radius
  );
  const isBoosting = (input.boost || onBoostPad) && throttleInput > 0 && !input.brake;

  const maxSpeed = isBoosting
    ? VEHICLE_CONSTANTS.maxBoostSpeed
    : VEHICLE_CONSTANTS.maxForwardSpeed;
  const accelRate = isBoosting
    ? VEHICLE_CONSTANTS.boostAcceleration
    : VEHICLE_CONSTANTS.acceleration;

  let speed = prev.speed;

  if (input.brake) {
    if (Math.abs(speed) <= VEHICLE_CONSTANTS.brakeDeceleration * dt) {
      speed = 0;
    } else {
      speed -= Math.sign(speed) * VEHICLE_CONSTANTS.brakeDeceleration * dt;
    }
  } else if (throttleInput > 0) {
    speed = Math.min(maxSpeed, speed + accelRate * throttleInput * dt);
  } else if (throttleInput < 0) {
    speed = Math.max(
      -VEHICLE_CONSTANTS.maxReverseSpeed,
      speed + VEHICLE_CONSTANTS.acceleration * throttleInput * dt
    );
  } else {
    const drag = VEHICLE_CONSTANTS.naturalDrag * dt;
    if (Math.abs(speed) <= drag) {
      speed = 0;
    } else {
      speed -= Math.sign(speed) * drag;
    }
  }

  // Smooth steering proportional to motion direction
  const speedRatio = clamp(Math.abs(speed) / 6, 0, 1);
  const directionSign = speed >= -0.2 ? 1 : -1;
  // Note: left turns increase heading (CCW around +Y), right turns decrease heading
  const headingDelta =
    -steerInput * VEHICLE_CONSTANTS.steerSpeed * speedRatio * directionSign * dt;
  const heading = prev.heading + headingDelta;

  const targetVisualSteer = -steerInput * VEHICLE_CONSTANTS.maxVisualSteer;
  const steerAngle = prev.steerAngle + (targetVisualSteer - prev.steerAngle) * Math.min(1, dt * 12);

  // Move along heading (heading = 0 points along -Z)
  const forwardX = -Math.sin(heading);
  const forwardZ = -Math.cos(heading);

  let nextX = prev.x + forwardX * speed * dt;
  let nextZ = prev.z + forwardZ * speed * dt;

  // World boundary clamping
  nextX = clamp(nextX, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX);
  nextZ = clamp(nextZ, WORLD_BOUNDS.minZ, WORLD_BOUNDS.maxZ);

  // Building / obstacle collision resolution with smooth wall slide
  let collidedAny = false;
  for (const col of colliders) {
    const res = resolveAABBCollision(nextX, nextZ, VEHICLE_CONSTANTS.chassisRadius, col);
    if (res.collided) {
      nextX = res.x;
      nextZ = res.z;
      collidedAny = true;
    }
  }

  if (collidedAny) {
    speed *= 0.72;
  }

  // Optional stable jump + gravity
  let y = prev.y;
  let vy = prev.vy;
  let isGrounded = prev.isGrounded;

  if (input.jump && isGrounded) {
    vy = VEHICLE_CONSTANTS.jumpVelocity;
    isGrounded = false;
  }

  if (!isGrounded || y > 0) {
    vy -= VEHICLE_CONSTANTS.gravity * dt;
    y += vy * dt;
    if (y <= 0) {
      y = 0;
      vy = 0;
      isGrounded = true;
    }
  }

  // Suspension pitch & roll
  const accelEffort = throttleInput - (input.brake ? Math.sign(prev.speed) * 1.4 : 0);
  const targetPitch = clamp(accelEffort * 0.045, -0.06, 0.06);
  const targetRoll = clamp(steerInput * speedRatio * 0.065, -0.08, 0.08);
  const pitch = prev.pitch + (targetPitch - prev.pitch) * Math.min(1, dt * 10);
  const roll = prev.roll + (targetRoll - prev.roll) * Math.min(1, dt * 10);

  const wheelSpin = prev.wheelSpin + (speed * dt) / VEHICLE_CONSTANTS.wheelRadius;
  const hornPulse = Math.max(0, prev.hornPulse - dt * 2.5);

  return {
    x: nextX,
    y,
    z: nextZ,
    vy,
    heading,
    speed,
    steerAngle,
    wheelSpin,
    pitch,
    roll,
    isGrounded,
    isBraking: input.brake || (throttleInput < 0 && speed > 0.5),
    isBoosting,
    isReversing: speed < -0.3,
    hornPulse,
  };
}
