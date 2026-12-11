import { z } from "zod";

export const contributionStatusSchema = z.enum([
  "merged",
  "credited_upstream",
  "open",
  "draft",
  "closed",
]);

export type ContributionStatus = z.infer<typeof contributionStatusSchema>;

export const contributionCategorySchema = z.enum([
  "Security",
  "Bug Fix",
  "Infrastructure",
  "Testing",
  "Feature",
  "Documentation",
]);

export type ContributionCategory = z.infer<typeof contributionCategorySchema>;

export const gitHubProfileSchema = z.object({
  login: z.string(),
  name: z.string().nullable(),
  avatarUrl: z.string().url(),
  htmlUrl: z.string().url(),
  bio: z.string().nullable(),
  publicRepos: z.number().int().nonnegative(),
  followers: z.number().int().nonnegative(),
  following: z.number().int().nonnegative(),
});

export type GitHubProfile = z.infer<typeof gitHubProfileSchema>;

export const gitHubRepoSummarySchema = z.object({
  id: z.number().int(),
  name: z.string(),
  fullName: z.string(),
  description: z.string().nullable(),
  htmlUrl: z.string().url(),
  homepage: z.string().nullable(),
  language: z.string().nullable(),
  stargazersCount: z.number().int().nonnegative(),
  forksCount: z.number().int().nonnegative(),
  isFork: z.boolean(),
  pushedAt: z.string(),
  topics: z.array(z.string()),
});

export type GitHubRepoSummary = z.infer<typeof gitHubRepoSummarySchema>;

export interface ContributionRecord {
  id: string;
  organization: string;
  repository: string;
  repoFullName: string;
  prNumber: number;
  title: string;
  status: ContributionStatus;
  category: ContributionCategory;
  featured: boolean;
  date: string;
  mergedAt?: string | null;
  prUrl: string;
  originalPrNumber?: number;
  originalPrUrl?: string;
  issueUrl?: string;
  issueLabel?: string;
  attributionNote?: string;
  problemAddressed: string;
  technicalSolution: string;
  highlights?: string[];
  technologies: string[];
  source: "curated" | "github_sync";
}

export interface GitHubActivityItem {
  id: string;
  type: "pr" | "repo";
  title: string;
  subtitle: string;
  status?: ContributionStatus;
  url: string;
  timestamp: string;
}

export interface GitHubStats {
  publicOriginalRepos: number;
  mergedOrCreditedUpstreamPrs: number;
  openPrs: number;
  draftPrs: number;
  totalTrackedContributions: number;
}

export interface GitHubSyncSnapshot {
  profile: GitHubProfile;
  repos: GitHubRepoSummary[];
  contributions: ContributionRecord[];
  recentActivity: GitHubActivityItem[];
  stats: GitHubStats;
  syncedAt: string;
  dataSource: "live" | "fallback";
}
