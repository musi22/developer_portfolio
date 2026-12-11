import type { AchievementDefinition, AchievementId, ZoneId } from "@/lib/world/types";

export const ACHIEVEMENTS_STORAGE_KEY = "rashmi-universe-achievements-v3";

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  {
    id: "first-drive",
    title: "First Drive",
    description: "Took manual control of the electric pickup truck.",
    triggerHint: "Drive anywhere in the Engineering Universe",
  },
  {
    id: "distributed-systems",
    title: "Distributed Systems Explorer",
    description: "Visited the StreamAlpha Data Factory.",
    triggerHint: "Explore Zone 2 (StreamAlpha)",
  },
  {
    id: "security-investigator",
    title: "Security Investigator",
    description: "Inspected the MCPShield Security Fortress.",
    triggerHint: "Explore Zone 3 (MCPShield)",
  },
  {
    id: "open-source-explorer",
    title: "Open Source Explorer",
    description: "Visited Open Source City and its upstream contribution towers.",
    triggerHint: "Explore Zone 4 (Open Source City)",
  },
  {
    id: "ai-infra-explorer",
    title: "AI Infrastructure Explorer",
    description: "Explored the AI Agent Laboratory.",
    triggerHint: "Explore Zone 5 (AI Agent Lab)",
  },
  {
    id: "universe-completed",
    title: "Engineering Universe Completed",
    description: "Visited all 7 engineering destinations across the city.",
    triggerHint: "Discover all 7 destinations",
  },
];

export const ZONE_ACHIEVEMENT_MAP: Partial<Record<ZoneId, AchievementId>> = {
  streamalpha: "distributed-systems",
  mcpshield: "security-investigator",
  "open-source": "open-source-explorer",
  "ai-agent-lab": "ai-infra-explorer",
};

export function loadUnlockedAchievements(): AchievementId[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AchievementId[]) : [];
  } catch {
    return [];
  }
}

export function saveUnlockedAchievements(ids: AchievementId[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage restrictions
  }
}
