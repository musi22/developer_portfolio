import { describe, it, expect } from "vitest";
import { CURATED_CONTRIBUTIONS } from "@/data/contributions";
import {
  extractUniqueOrganizations,
  extractUniqueTechnologies,
  filterContributions,
} from "@/lib/contributions-filter";

describe("Open-Source Contribution Filtering", () => {
  const defaultCriteria = {
    status: "all" as const,
    organization: "All",
    category: "all" as const,
    technology: "All",
    query: "",
  };

  it("filters accurately by contribution status", () => {
    const merged = filterContributions(CURATED_CONTRIBUTIONS, {
      ...defaultCriteria,
      status: "merged",
    });
    expect(merged.every((c) => c.status === "merged")).toBe(true);
    expect(merged.some((c) => c.prNumber === 368)).toBe(true);

    const credited = filterContributions(CURATED_CONTRIBUTIONS, {
      ...defaultCriteria,
      status: "credited_upstream",
    });
    expect(credited.map((c) => c.prNumber)).toEqual(
      expect.arrayContaining([3009, 1325])
    );

    const closed = filterContributions(CURATED_CONTRIBUTIONS, {
      ...defaultCriteria,
      status: "closed",
    });
    expect(closed.length).toBeGreaterThan(0);
    expect(closed.every((c) => c.status === "closed")).toBe(true);
  });

  it("filters by organization, category, technology, and search query", () => {
    const security = filterContributions(CURATED_CONTRIBUTIONS, {
      ...defaultCriteria,
      organization: "LiteLLM",
      category: "Security",
      technology: "OAuth",
      query: "42210",
    });

    expect(security).toHaveLength(1);
    expect(security[0].prNumber).toBe(42210);
  });

  it("extracts sorted unique organizations and technologies", () => {
    const orgs = extractUniqueOrganizations(CURATED_CONTRIBUTIONS);
    const techs = extractUniqueTechnologies(CURATED_CONTRIBUTIONS);

    expect(orgs[0]).toBe("All");
    expect(orgs).toContain("NVIDIA");
    expect(orgs).toContain("Temporal");
    expect(techs[0]).toBe("All");
    expect(techs).toContain("Python");
  });
});
