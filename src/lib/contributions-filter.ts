import type {
  ContributionCategory,
  ContributionRecord,
  ContributionStatus,
} from "@/lib/github/types";

export interface ContributionFilterCriteria {
  status: "all" | ContributionStatus;
  organization: string;
  category: "all" | ContributionCategory;
  technology: string;
  query: string;
}

export function filterContributions(
  items: ContributionRecord[],
  criteria: ContributionFilterCriteria
): ContributionRecord[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  return items.filter((item) => {
    if (criteria.status !== "all" && item.status !== criteria.status) {
      return false;
    }
    if (
      criteria.organization !== "All" &&
      item.organization !== criteria.organization
    ) {
      return false;
    }
    if (criteria.category !== "all" && item.category !== criteria.category) {
      return false;
    }
    if (
      criteria.technology !== "All" &&
      !item.technologies.some(
        (t) => t.toLowerCase() === criteria.technology.toLowerCase()
      )
    ) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = [
        item.organization,
        item.repository,
        item.repoFullName,
        item.title,
        `#${item.prNumber}`,
        item.problemAddressed,
        item.technicalSolution,
        ...item.technologies,
      ]
        .join(" ")
        .toLowerCase();

      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function extractUniqueOrganizations(items: ContributionRecord[]): string[] {
  return ["All", ...Array.from(new Set(items.map((i) => i.organization))).sort()];
}

export function extractUniqueTechnologies(items: ContributionRecord[]): string[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    for (const tech of item.technologies) {
      counts.set(tech, (counts.get(tech) ?? 0) + 1);
    }
  }
  const sorted = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([t]) => t);
  return ["All", ...sorted];
}
