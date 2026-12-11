import { z } from "zod";
import type { ContributionStatus, GitHubProfile, GitHubRepoSummary } from "@/lib/github/types";

const rawUserSchema = z.object({
  login: z.string(),
  name: z.string().nullable().optional(),
  avatar_url: z.string().url(),
  html_url: z.string().url(),
  bio: z.string().nullable().optional(),
  public_repos: z.number().int().nonnegative(),
  followers: z.number().int().nonnegative(),
  following: z.number().int().nonnegative(),
});

const rawRepoSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  full_name: z.string(),
  description: z.string().nullable().optional(),
  html_url: z.string().url(),
  homepage: z.string().nullable().optional(),
  language: z.string().nullable().optional(),
  stargazers_count: z.number().int().nonnegative(),
  forks_count: z.number().int().nonnegative(),
  fork: z.boolean(),
  private: z.boolean().optional(),
  pushed_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
  topics: z.array(z.string()).optional(),
});

const rawPullIssueSchema = z.object({
  id: z.number().int(),
  number: z.number().int().positive(),
  title: z.string(),
  state: z.enum(["open", "closed"]),
  draft: z.boolean().optional(),
  html_url: z.string().url(),
  repository_url: z.string().url(),
  created_at: z.string(),
  updated_at: z.string(),
  pull_request: z
    .object({
      merged_at: z.string().nullable().optional(),
      html_url: z.string().url().optional(),
    })
    .optional(),
});

export type RawPullIssue = z.infer<typeof rawPullIssueSchema>;

export interface GitHubFetchOptions {
  token?: string;
  timeoutMs?: number;
  maxRetries?: number;
  revalidateSeconds?: number;
  fetchImpl?: typeof fetch;
}

export class GitHubRateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GitHubRateLimitError";
  }
}

export function classifyPullRequestStatus(input: {
  state: "open" | "closed";
  draft?: boolean;
  mergedAt?: string | null;
}): ContributionStatus {
  if (input.mergedAt) {
    return "merged";
  }
  if (input.state === "open") {
    return input.draft ? "draft" : "open";
  }
  return "closed";
}

function buildHeaders(token?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "RashmiShaw-Portfolio-V2",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token && token.trim().length > 0) {
    headers.Authorization = `Bearer ${token.trim()}`;
  }
  return headers;
}

export async function fetchGitHubJson<T>(
  url: string,
  schema: z.ZodType<T>,
  options: GitHubFetchOptions = {}
): Promise<T> {
  const timeoutMs = options.timeoutMs ?? 8000;
  const maxRetries = options.maxRetries ?? 2;
  const revalidate = options.revalidateSeconds ?? 3600;
  const fetchFn = options.fetchImpl ?? fetch;
  const token = options.token ?? process.env.GITHUB_TOKEN;

  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const res = await fetchFn(url, {
        headers: buildHeaders(token),
        signal: controller.signal,
        next: { revalidate },
      } as RequestInit);

      clearTimeout(timer);

      if (res.status === 403 || res.status === 429) {
        const remaining = res.headers.get("x-ratelimit-remaining");
        throw new GitHubRateLimitError(
          `GitHub API rate limit or forbidden (${res.status}, remaining=${remaining ?? "unknown"})`
        );
      }

      if (res.status >= 500 && attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 150 * (attempt + 1)));
        continue;
      }

      if (!res.ok) {
        throw new Error(`GitHub API HTTP ${res.status}`);
      }

      const json = await res.json();
      return schema.parse(json);
    } catch (error) {
      clearTimeout(timer);
      lastError = error;
      if (error instanceof GitHubRateLimitError) {
        throw error;
      }
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 150 * (attempt + 1)));
        continue;
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error("GitHub API request failed");
}

export async function fetchLiveGitHubProfile(
  username: string,
  options: GitHubFetchOptions = {}
): Promise<GitHubProfile> {
  const safeUser = encodeURIComponent(username);
  const raw = await fetchGitHubJson(
    `https://api.github.com/users/${safeUser}`,
    rawUserSchema,
    options
  );

  return {
    login: raw.login,
    name: raw.name ?? "Rashmi Shaw",
    avatarUrl: raw.avatar_url,
    htmlUrl: raw.html_url,
    bio: raw.bio ?? null,
    publicRepos: raw.public_repos,
    followers: raw.followers,
    following: raw.following,
  };
}

export async function fetchLiveGitHubRepos(
  username: string,
  options: GitHubFetchOptions = {}
): Promise<GitHubRepoSummary[]> {
  const safeUser = encodeURIComponent(username);
  const allRepos: GitHubRepoSummary[] = [];

  for (let page = 1; page <= 3; page++) {
    const rawList = await fetchGitHubJson(
      `https://api.github.com/users/${safeUser}/repos?type=owner&sort=pushed&per_page=100&page=${page}`,
      z.array(rawRepoSchema),
      options
    );

    for (const r of rawList) {
      if (r.private) continue;
      allRepos.push({
        id: r.id,
        name: r.name,
        fullName: r.full_name,
        description: r.description ?? null,
        htmlUrl: r.html_url,
        homepage: r.homepage && r.homepage.trim().length > 0 ? r.homepage : null,
        language: r.language ?? null,
        stargazersCount: r.stargazers_count,
        forksCount: r.forks_count,
        isFork: r.fork,
        pushedAt: r.pushed_at ?? r.updated_at ?? new Date().toISOString(),
        topics: Array.isArray(r.topics) ? r.topics : [],
      });
    }

    if (rawList.length < 100) {
      break;
    }
  }

  return allRepos;
}

export async function fetchLivePublicPullRequests(
  username: string,
  options: GitHubFetchOptions = {}
): Promise<RawPullIssue[]> {
  const safeUser = encodeURIComponent(username);
  const searchSchema = z.object({
    total_count: z.number().int().nonnegative(),
    items: z.array(rawPullIssueSchema),
  });

  const collected: RawPullIssue[] = [];
  for (let page = 1; page <= 2; page++) {
    const result = await fetchGitHubJson(
      `https://api.github.com/search/issues?q=author:${safeUser}+type:pr+is:public&per_page=100&sort=updated&order=desc&page=${page}`,
      searchSchema,
      options
    );

    collected.push(...result.items);
    if (result.items.length < 100 || collected.length >= result.total_count) {
      break;
    }
  }

  return collected;
}
