export type ZoneId =
  | "intro-plaza"
  | "streamalpha"
  | "mcpshield"
  | "open-source"
  | "ai-agent-lab"
  | "nit-campus"
  | "contact-airport";

export type QualityPreset = "auto" | "low" | "medium" | "high";
export type ResolvedQuality = "low" | "medium" | "high";
export type TimeOfDay = "night" | "day";

export type IntroPhase =
  | "loading"
  | "garage"
  | "journey"
  | "plaza"
  | "reveal"
  | "complete";

export interface WorldZone {
  id: ZoneId;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  position: [number, number, number];
  /** Position where the truck should park when fast-traveling or touring */
  approachPoint: [number, number, number];
  /** Heading in radians (0 = facing -Z / North) */
  approachHeading: number;
  /** Camera framing offset during tour stop */
  cameraOffset: [number, number, number];
  interactionRadius: number;
  accentColor: string;
  routeHref: string;
  badge: string;
}

export interface RoadSegment {
  id: string;
  center: [number, number];
  width: number;
  length: number;
}

export interface AABBCollider {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface VehicleState {
  x: number;
  y: number;
  z: number;
  vy: number;
  heading: number; // radians; 0 points along -Z (North)
  speed: number; // signed forward speed (m/s)
  steerAngle: number; // visual front wheel angle (radians)
  wheelSpin: number; // cumulative wheel rotation (radians)
  pitch: number; // chassis pitch (accel/brake suspension)
  roll: number; // chassis roll (cornering suspension)
  isGrounded: boolean;
  isBraking: boolean;
  isBoosting: boolean;
  isReversing: boolean;
  hornPulse: number; // decays 1 -> 0 for headlight/wave easter egg
}

export interface ControlInput {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  brake: boolean;
  boost: boolean;
  jump: boolean;
  /** Optional analog joystick X (-1 left .. 1 right) and Y (-1 back .. 1 forward) */
  analogX?: number;
  analogY?: number;
}

export interface TourState {
  active: boolean;
  paused: boolean;
  currentIndex: number;
  arrived: boolean;
}

export type AchievementId =
  | "first-drive"
  | "distributed-systems"
  | "security-investigator"
  | "open-source-explorer"
  | "ai-infra-explorer"
  | "universe-completed";

export interface AchievementDefinition {
  id: AchievementId;
  title: string;
  description: string;
  triggerHint: string;
}
