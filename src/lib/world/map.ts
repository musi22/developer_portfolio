import type { AABBCollider, RoadSegment, WorldZone, ZoneId } from "@/lib/world/types";

export const WORLD_BOUNDS = {
  minX: -88,
  maxX: 88,
  minZ: -78,
  maxZ: 82,
} as const;

export const GARAGE_ORIGIN = {
  position: [0, 0, 38] as [number, number, number],
  heading: 0, // Facing North (-Z) toward Central Avenue & Intro Plaza
} as const;

export const DEFAULT_SPAWN = {
  x: 0,
  z: 16,
  heading: 0,
} as const;

export const BOOST_PADS: Array<{ id: string; x: number; z: number; radius: number }> = [
  { id: "central-boost", x: 0, z: 24, radius: 3.0 },
  { id: "north-boost", x: 0, z: -26, radius: 3.0 },
];

export const WORLD_ZONES: WorldZone[] = [
  {
    id: "intro-plaza",
    order: 1,
    title: "Introduction Plaza",
    shortTitle: "Intro Plaza",
    subtitle: "Rashmi Shaw — Backend · Distributed Systems · AI Infrastructure",
    description:
      "Central landmark featuring the RASHMI SHAW monument, RS monolith, Resume Kiosk, and directional signposts linking the entire engineering city.",
    position: [0, 0, 2],
    approachPoint: [0, 0, 12],
    approachHeading: 0,
    cameraOffset: [12, 9, 15],
    interactionRadius: 12.5,
    accentColor: "#60A5FA",
    routeHref: "/about",
    badge: "Zone 01",
  },
  {
    id: "streamalpha",
    order: 2,
    title: "StreamAlpha Data Factory",
    shortTitle: "StreamAlpha",
    subtitle: "Event-Driven Market Analytics & Bounded Backpressure",
    description:
      "Miniature processing factory with Kafka/Redpanda towers, moving packet conveyors, Redis cache station, PostgreSQL OHLCV silo, FastAPI hub, and WebSocket tower.",
    position: [-46, 0, -6],
    approachPoint: [-34, 0, -6],
    approachHeading: Math.PI / 2,
    cameraOffset: [-14, 11, 14],
    interactionRadius: 15,
    accentColor: "#4ADE80",
    routeHref: "/projects/streamalpha",
    badge: "Flagship 01",
  },
  {
    id: "mcpshield",
    order: 3,
    title: "MCPShield Security Fortress",
    shortTitle: "MCPShield",
    subtitle: "Zero-Trust AI Agent Security Gateway & SARIF Scanner",
    description:
      "Security checkpoint with armored walls, animated access gates, glowing Shield monument, Policy Engine control room, and SHA-256 chained Audit Ledger terminal.",
    position: [46, 0, -6],
    approachPoint: [34, 0, -6],
    approachHeading: -Math.PI / 2,
    cameraOffset: [14, 11, 14],
    interactionRadius: 15,
    accentColor: "#A78BFA",
    routeHref: "/projects/mcpshield",
    badge: "Flagship 02",
  },
  {
    id: "open-source",
    order: 4,
    title: "Open Source City",
    shortTitle: "Open Source",
    subtitle: "Verified Upstream Contributions & Live GitHub Sync",
    description:
      "Engineering district housing distinct towers for NVIDIA Model Optimizer, OpenEnv, Temporal, LiteLLM, MCP Python SDK, Agno, Pipecat, and OpenSearch.",
    position: [0, 0, -48],
    approachPoint: [0, 0, -35],
    approachHeading: 0,
    cameraOffset: [13, 12, 16],
    interactionRadius: 16,
    accentColor: "#60A5FA",
    routeHref: "/open-source",
    badge: "Zone 04",
  },
  {
    id: "ai-agent-lab",
    order: 5,
    title: "AI Agent Laboratory",
    shortTitle: "AI Agent Lab",
    subtitle: "Enterprise Agent Trust Platform — 9-Node LangGraph",
    description:
      "Research dome visualizing a 9-node LangGraph execution graph, RBAC/tenant isolation pillars, human approval gates, bounded retries, and a SHA-256 hash-chain ledger.",
    position: [-46, 0, -48],
    approachPoint: [-34, 0, -38],
    approachHeading: Math.PI / 4,
    cameraOffset: [-13, 11, 14],
    interactionRadius: 18,
    accentColor: "#A78BFA",
    routeHref: "/projects/enterprise-agent-trust-platform",
    badge: "Flagship 03",
  },
  {
    id: "nit-campus",
    order: 6,
    title: "NIT Kurukshetra Campus",
    shortTitle: "NIT Campus",
    subtitle: "B.Tech. Information Technology (2022–2026) · CGPA 8.0/10",
    description:
      "Academic quad featuring arched main hall, clock tower, engineering capability pillars, and open-source engineering journal highlights.",
    position: [46, 0, -48],
    approachPoint: [34, 0, -38],
    approachHeading: -Math.PI / 4,
    cameraOffset: [13, 11, 14],
    interactionRadius: 18,
    accentColor: "#FBBF24",
    routeHref: "/about",
    badge: "Education",
  },
  {
    id: "contact-airport",
    order: 7,
    title: "Contact Airport",
    shortTitle: "Contact Airport",
    subtitle: "Resume, Target Engineering Roles & Direct Collaboration",
    description:
      "Illuminated runway, ATC radar tower, hangar, and animated Departure Board featuring verified Resume PDF, GitHub, LinkedIn, and Email terminals.",
    position: [0, 0, 62],
    approachPoint: [0, 0, 50],
    approachHeading: Math.PI,
    cameraOffset: [14, 10, -14],
    interactionRadius: 15,
    accentColor: "#4ADE80",
    routeHref: "/contact",
    badge: "Zone 07",
  },
];

export const ROAD_SEGMENTS: RoadSegment[] = [
  // Central North-South Boulevard (Contact Airport <-> Garage <-> Intro Plaza <-> Open Source City)
  { id: "central-ns", center: [0, 6], width: 10, length: 98 },
  // East-West Innovation Corridor (StreamAlpha <-> Intro Plaza <-> MCPShield)
  { id: "mid-ew", center: [0, -6], width: 82, length: 9 },
  // Northern District Avenue (AI Agent Lab <-> Open Source City <-> NIT Campus)
  { id: "north-ew", center: [0, -36], width: 82, length: 9 },
  // West Loop Connector (StreamAlpha <-> AI Agent Lab)
  { id: "west-ns", center: [-32, -21], width: 8, length: 39 },
  // East Loop Connector (MCPShield <-> NIT Campus)
  { id: "east-ns", center: [32, -21], width: 8, length: 39 },
  // Southern Airport Apron
  { id: "south-ew", center: [0, 50], width: 26, length: 10 },
];

export const WORLD_COLLIDERS: AABBCollider[] = [
  // Garage shell behind start (leaves south/north entry clear except back & side walls)
  { id: "garage-west", minX: -5.5, maxX: -3.6, minZ: 34.5, maxZ: 43.0 },
  { id: "garage-east", minX: 3.6, maxX: 5.5, minZ: 34.5, maxZ: 43.0 },
  { id: "garage-back", minX: -5.5, maxX: 5.5, minZ: 41.5, maxZ: 43.5 },
  // Intro Plaza central monument pedestal (north of approach point at z=14)
  { id: "intro-monument", minX: -7.5, maxX: 7.5, minZ: -1.5, maxZ: 5.5 },
  // StreamAlpha core buildings
  { id: "streamalpha-core", minX: -55, maxX: -39, minZ: -14, maxZ: 2 },
  // MCPShield fortress core
  { id: "mcpshield-core", minX: 39, maxX: 55, minZ: -14, maxZ: 2 },
  // Open Source City towers cluster
  { id: "opensource-core", minX: -12, maxX: 12, minZ: -57, maxZ: -43 },
  // AI Agent Lab dome
  { id: "ai-lab-core", minX: -55, maxX: -40, minZ: -57, maxZ: -42 },
  // NIT Campus quad building
  { id: "nit-campus-core", minX: 40, maxX: 55, minZ: -57, maxZ: -42 },
  // Contact Airport ATC & Hangar (south of approach point z=50)
  { id: "airport-core", minX: -14, maxX: 14, minZ: 58, maxZ: 70 },
];

export function getZoneById(id: ZoneId): WorldZone {
  const found = WORLD_ZONES.find((z) => z.id === id);
  if (!found) {
    throw new Error(`Unknown world zone: ${id}`);
  }
  return found;
}

export function findNearestZone(
  x: number,
  z: number
): { zone: WorldZone; distance: number; withinRadius: boolean } {
  let bestZone = WORLD_ZONES[0];
  let bestDist = Infinity;

  for (const zone of WORLD_ZONES) {
    const dx = x - zone.position[0];
    const dz = z - zone.position[2];
    const dist = Math.hypot(dx, dz);
    if (dist < bestDist) {
      bestDist = dist;
      bestZone = zone;
    }
  }

  return {
    zone: bestZone,
    distance: bestDist,
    withinRadius: bestDist <= bestZone.interactionRadius,
  };
}
