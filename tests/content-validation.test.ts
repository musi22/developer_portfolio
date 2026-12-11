import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { PROJECTS, getFlagshipProjects, ARCHIVED_REPOSITORIES } from "@/data/projects";
import { profile } from "@/data/profile";
import { JOURNAL_ENTRIES } from "@/content/journey/entries";
import { getAllArticles, getArticleBySlug } from "@/lib/writing";
import { calculateReadingTime, formatDate, slugify } from "@/lib/utils";

describe("Portfolio Content & Resume Verification", () => {
  it("keeps public/resume.pdf present and a valid PDF binary", () => {
    const resumePath = path.join(process.cwd(), "public", "resume.pdf");
    expect(fs.existsSync(resumePath)).toBe(true);
    const header = fs.readFileSync(resumePath).subarray(0, 5).toString("ascii");
    expect(header).toBe("%PDF-");
  });

  it("exposes verified NIT Kurukshetra B.Tech Information Technology credentials", () => {
    expect(profile.education.institution).toContain("Kurukshetra");
    expect(profile.education.degree).toBe("B.Tech. in Information Technology");
    expect(profile.education.period).toBe("2022–2026");
    expect(profile.education.cgpa).toBe("8.0/10");
  });

  it("includes all 3 flagship engineering case studies with valid source URLs", () => {
    const flagships = getFlagshipProjects();
    expect(flagships.map((p) => p.slug)).toEqual([
      "streamalpha",
      "mcpshield",
      "enterprise-agent-trust-platform",
    ]);

    for (const project of PROJECTS) {
      expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/musi22\//);
      expect(project.componentResponsibilities.length).toBeGreaterThan(0);
      expect(project.knownLimitations.length).toBeGreaterThan(0);
    }

    // Ensure dead Railway demo URL is NOT promoted as an active liveUrl
    const trust = PROJECTS.find((p) => p.slug === "enterprise-agent-trust-platform");
    expect(trust?.liveUrl).toBeUndefined();
    expect(ARCHIVED_REPOSITORIES.some((r) => r.name.includes("nexus_ai"))).toBe(true);
  });

  it("loads and validates all Markdown writing articles and journal entries", () => {
    const articles = getAllArticles();
    expect(articles.length).toBe(4);
    for (const meta of articles) {
      const full = getArticleBySlug(meta.slug);
      expect(full).not.toBeNull();
      expect(full?.content.length).toBeGreaterThan(200);
    }

    expect(JOURNAL_ENTRIES.length).toBeGreaterThanOrEqual(4);
    for (const entry of JOURNAL_ENTRIES) {
      expect(entry.prUrl).toMatch(/^https:\/\/github\.com\//);
    }
  });

  it("formats dates, slugs, and reading time cleanly", () => {
    expect(slugify("StreamAlpha — Event Driven!")).toBe("streamalpha-event-driven");
    expect(calculateReadingTime("word ".repeat(400))).toBe(2);
    expect(formatDate("2026-10-26")).toContain("2026");
  });
});
