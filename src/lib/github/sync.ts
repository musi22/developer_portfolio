import { CURATED_CONTRIBUTIONS } from "@/data/contributions";
import { profile as siteProfile } from "@/data/profile";
import {
  fetchLiveGitHubProfile,
  fetchLiveGitHubRepos,
  fetchLivePublicPullRequests,
  classifyPullRequestStatus,
  type GitHubFetchOptions,
  type RawPullIssue,
} from "@/lib/github/client";
import {
  FALLBACK_SYNCED_AT,
  GITHUB_PROFILE_FALLBACK,
  GITHUB_REPOS_FALLBACK,
} from "@/lib/github/fallback";
import type {
  ContributionCategory,
  ContributionRecord,
  GitHubActivityItem,
  GitHubRepoSummary,
  GitHubSyncSnapshot,
} from "@/lib/github/types";

const IGNORED_REPOS_FOR_PR_SHOWCASE = new Set([
  "punkpeye/awesome-mcp-servers",
  "mugenkyou/OpenEnv",
]);

function inferCategoryFromTitle(title: string): ContributionCategory {
  const lower = title.toLowerCase();
  if (lower.includes("oauth") || lower.includes("auth") || lower.includes("security") || lower.includes("ssrf")) {
    return "Security";
  }
  if (lower.startsWith("test") || lower.includes("regression test") || lower.includes("integration test")) {
    return "Testing";
  }
  if (lower.startsWith("docs") || lower.includes("readme")) {
    return "Documentation";
  }
  if (lower.startsWith("feat")) {
    return "Feature";
  }
  if (lower.includes("proxy") || lower.includes("mcp") || lower.includes("scheduler")) {
    return "Infrastructure";
  }
  return "Bug Fix";
}

function formatOrgName(owner: string): string {
  const map: Record<string, string> = {
    NVIDIA: "NVIDIA",
    openenv: "OpenEnv",
    temporalio: "Temporal",
    "pipecat-ai": "Pipecat",
    "agno-agi": "Agno",
    BerriAI: "LiteLLM",
    modelcontextprotocol: "Model Context Protocol",
    "opensearch-project": "OpenSearch",
    google: "Google",
    "confident-ai": "Confident AI",
    "langchain-ai": "LangChain",
  };
  return map[owner] ?? owner;
}

export function mergeContributionsWithLivePRs(
  curated: ContributionRecord[],
  liveItems: RawPullIssue[]
): ContributionRecord[] {
  const byPrUrl = new Map<string, ContributionRecord>();

  for (const item of curated) {
    byPrUrl.set(item.prUrl, { ...item });
  }

  for (const raw of liveItems) {
    const repoFullName = raw.repository_url.replace("https://api.github.com/repos/", "");
    if (IGNORED_REPOS_FOR_PR_SHOWCASE.has(repoFullName)) {
      continue;
    }

    const [owner, repoName] = repoFullName.split("/");
    if (!owner || !repoName) continue;

    // Skip PRs against own forks unless explicitly curated
    if (owner === siteProfile.githubUsername) continue;

    // Do not duplicate superseded original PRs #2484 / #1214 as standalone cards
    if (
      raw.html_url === "https://github.com/NVIDIA/Model-Optimizer/pull/2484" ||
      raw.html_url === "https://github.com/openenv/OpenEnv/pull/1214"
    ) {
      continue;
    }

    const liveStatus = classifyPullRequestStatus({
      state: raw.state,
      draft: raw.draft,
      mergedAt: raw.pull_request?.merged_at ?? null,
    });

    const existing = byPrUrl.get(raw.html_url);
    if (existing) {
      // Preserve curated attribution & descriptions while keeping live status fresh
      // unless it's a credited_upstream entry whose upstream PR merged separately.
      if (existing.status !== "credited_upstream") {
        existing.status = liveStatus;
        existing.mergedAt = raw.pull_request?.merged_at ?? existing.mergedAt;
      }
      existing.title = raw.title || existing.title;
      continue;
    }

    byPrUrl.set(raw.html_url, {
      id: `${owner.toLowerCase()}-${repoName.toLowerCase()}-${raw.number}`,
      organization: formatOrgName(owner),
      repository: repoName,
      repoFullName,
      prNumber: raw.number,
      title: raw.title,
      status: liveStatus,
      category: inferCategoryFromTitle(raw.title),
      featured: false,
      date: raw.created_at.slice(0, 10),
      mergedAt: raw.pull_request?.merged_at ?? null,
      prUrl: raw.html_url,
      problemAddressed: `Public upstream contribution to ${repoFullName} (#${raw.number}).`,
      technicalSolution: "Synchronized directly from GitHub pull request metadata.",
      technologies: ["Python", formatOrgName(owner)],
      source: "github_sync",
    });
  }

  return Array.from(byPrUrl.values()).sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

function buildRecentActivity(
  contributions: ContributionRecord[],
  repos: GitHubRepoSummary[]
): GitHubActivityItem[] {
  const prEvents: GitHubActivityItem[] = contributions.slice(0, 8).map((c) => ({
    id: `pr-${c.id}`,
    type: "pr",
    title: `${c.repoFullName}#${c.prNumber}: ${c.title}`,
    subtitle: `${c.organization} · ${c.category}`,
    status: c.status,
    url: c.prUrl,
    timestamp: c.mergedAt || c.date,
  }));

  const repoEvents: GitHubActivityItem[] = repos
    .filter((r) => !r.isFork)
    .slice(0, 4)
    .map((r) => ({
      id: `repo-${r.id}`,
      type: "repo",
      title: r.fullName,
      subtitle: r.description || `${r.language ?? "Repository"} · Public repository`,
      url: r.htmlUrl,
      timestamp: r.pushedAt,
    }));

  return [...prEvents, ...repoEvents]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 8);
}

export async function getGitHubActivitySnapshot(
  options: GitHubFetchOptions = {}
): Promise<GitHubSyncSnapshot> {
  const username = siteProfile.githubUsername;

  try {
    const [liveProfile, liveRepos, livePRs] = await Promise.all([
      fetchLiveGitHubProfile(username, options),
      fetchLiveGitHubRepos(username, options),
      fetchLivePublicPullRequests(username, options),
    ]);

    const originalRepos = liveRepos.filter((r) => !r.isFork);
    const contributions = mergeContributionsWithLivePRs(CURATED_CONTRIBUTIONS, livePRs);
    const mergedCount = contributions.filter(
      (c) => c.status === "merged" || c.status === "credited_upstream"
    ).length;
    const openCount = contributions.filter((c) => c.status === "open").length;
    const draftCount = contributions.filter((c) => c.status === "draft").length;

    return {
      profile: liveProfile,
      repos: originalRepos.length > 0 ? originalRepos : GITHUB_REPOS_FALLBACK,
      contributions,
      recentActivity: buildRecentActivity(contributions, originalRepos),
      stats: {
        publicOriginalRepos: originalRepos.length,
        mergedOrCreditedUpstreamPrs: mergedCount,
        openPrs: openCount,
        draftPrs: draftCount,
        totalTrackedContributions: contributions.length,
      },
      syncedAt: new Date().toISOString(),
      dataSource: "live",
    };
  } catch {
    const contributions = [...CURATED_CONTRIBUTIONS];
    const mergedCount = contributions.filter(
      (c) => c.status === "merged" || c.status === "credited_upstream"
    ).length;
    const openCount = contributions.filter((c) => c.status === "open").length;
    const draftCount = contributions.filter((c) => c.status === "draft").length;

    return {
      profile: GITHUB_PROFILE_FALLBACK,
      repos: GITHUB_REPOS_FALLBACK,
      contributions,
      recentActivity: buildRecentActivity(contributions, GITHUB_REPOS_FALLBACK),
      stats: {
        publicOriginalRepos: GITHUB_REPOS_FALLBACK.length,
        mergedOrCreditedUpstreamPrs: mergedCount,
        openPrs: openCount,
        draftPrs: draftCount,
        totalTrackedContributions: contributions.length,
      },
      syncedAt: FALLBACK_SYNCED_AT,
      dataSource: "fallback",
    };
  }
}
