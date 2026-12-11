import { describe, it, expect, vi } from "vitest";
import {
  classifyPullRequestStatus,
  fetchLiveGitHubRepos,
  GitHubRateLimitError,
} from "@/lib/github/client";
import {
  getGitHubActivitySnapshot,
  mergeContributionsWithLivePRs,
} from "@/lib/github/sync";
import { CURATED_CONTRIBUTIONS } from "@/data/contributions";
import { GITHUB_PROFILE_FALLBACK } from "@/lib/github/fallback";

describe("GitHub Sync & Status Classification", () => {
  it("never classifies closed-without-merge PRs as merged", () => {
    expect(
      classifyPullRequestStatus({ state: "closed", draft: false, mergedAt: null })
    ).toBe("closed");

    expect(
      classifyPullRequestStatus({
        state: "closed",
        draft: false,
        mergedAt: "2026-09-16T21:18:07Z",
      })
    ).toBe("merged");

    expect(
      classifyPullRequestStatus({ state: "open", draft: true, mergedAt: null })
    ).toBe("draft");

    expect(
      classifyPullRequestStatus({ state: "open", draft: false, mergedAt: null })
    ).toBe("open");
  });

  it("preserves credited_upstream attribution and skips superseded duplicate PRs", () => {
    const merged = mergeContributionsWithLivePRs(CURATED_CONTRIBUTIONS, [
      {
        id: 1,
        number: 2484,
        title: "Original superseded PR",
        state: "closed",
        draft: false,
        html_url: "https://github.com/NVIDIA/Model-Optimizer/pull/2484",
        repository_url: "https://api.github.com/repos/NVIDIA/Model-Optimizer",
        created_at: "2026-09-20T13:11:04Z",
        updated_at: "2026-09-20T13:11:04Z",
        pull_request: { merged_at: null },
      },
      {
        id: 2,
        number: 9999,
        title: "feat: new live synchronized PR",
        state: "open",
        draft: false,
        html_url: "https://github.com/example-org/example-repo/pull/9999",
        repository_url: "https://api.github.com/repos/example-org/example-repo",
        created_at: "2026-12-11T00:00:00Z",
        updated_at: "2026-12-11T00:00:00Z",
        pull_request: { merged_at: null },
      },
    ]);

    expect(merged.some((c) => c.prUrl.endsWith("/2484"))).toBe(false);
    const nvidia = merged.find((c) => c.id === "nvidia-model-optimizer-3009");
    expect(nvidia?.status).toBe("credited_upstream");
    const synced = merged.find((c) => c.prNumber === 9999);
    expect(synced?.source).toBe("github_sync");
    expect(synced?.status).toBe("open");
  });

  it("falls back gracefully on GitHub API 403 rate limits without retrying endlessly", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ message: "API rate limit exceeded" }), {
        status: 403,
        headers: { "x-ratelimit-remaining": "0" },
      })
    );

    const snapshot = await getGitHubActivitySnapshot({
      fetchImpl: fetchMock as unknown as typeof fetch,
      maxRetries: 1,
    });

    expect(snapshot.dataSource).toBe("fallback");
    expect(snapshot.profile.login).toBe(GITHUB_PROFILE_FALLBACK.login);
    expect(snapshot.contributions.length).toBeGreaterThanOrEqual(15);
  });

  it("retries transient 500 errors and succeeds when live API recovers", async () => {
    let userCalls = 0;
    const fetchMock = vi.fn().mockImplementation((url: string) => {
      if (url.includes("/users/musi22/repos")) {
        return Promise.resolve(
          new Response(
            JSON.stringify([
              {
                id: 10,
                name: "StreamAlpha",
                full_name: "musi22/StreamAlpha",
                description: "Market analytics",
                html_url: "https://github.com/musi22/StreamAlpha",
                homepage: null,
                language: "Python",
                stargazers_count: 1,
                forks_count: 0,
                fork: false,
                private: false,
                pushed_at: "2026-08-10T21:29:38Z",
                topics: ["fastapi"],
              },
              {
                id: 11,
                name: "secret-private",
                full_name: "musi22/secret-private",
                description: "Private repo must be excluded",
                html_url: "https://github.com/musi22/secret-private",
                homepage: null,
                language: "Python",
                stargazers_count: 0,
                forks_count: 0,
                fork: false,
                private: true,
                pushed_at: "2026-08-10T21:29:38Z",
                topics: [],
              },
            ]),
            { status: 200 }
          )
        );
      }
      if (url.includes("/search/issues")) {
        return Promise.resolve(
          new Response(JSON.stringify({ total_count: 0, items: [] }), { status: 200 })
        );
      }
      userCalls += 1;
      if (userCalls === 1) {
        return Promise.resolve(new Response("upstream error", { status: 500 }));
      }
      return Promise.resolve(
        new Response(
          JSON.stringify({
            login: "musi22",
            name: "Rashmi Shaw",
            avatar_url: "https://avatars.githubusercontent.com/u/175133036?v=4",
            html_url: "https://github.com/musi22",
            bio: null,
            public_repos: 40,
            followers: 2,
            following: 1,
          }),
          { status: 200 }
        )
      );
    });

    const snapshot = await getGitHubActivitySnapshot({
      fetchImpl: fetchMock as unknown as typeof fetch,
      maxRetries: 2,
      token: "",
    });

    expect(snapshot.dataSource).toBe("live");
    expect(snapshot.profile.followers).toBe(2);
    expect(snapshot.repos.map((r) => r.name)).toEqual(["StreamAlpha"]);
  });

  it("handles repo pagination across multiple 100-item pages and filters private repos", async () => {
    const page1 = Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      name: `repo-${i + 1}`,
      full_name: `musi22/repo-${i + 1}`,
      description: "Public repo",
      html_url: `https://github.com/musi22/repo-${i + 1}`,
      homepage: null,
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      private: false,
      pushed_at: "2026-10-01T00:00:00Z",
      topics: [],
    }));
    const page2 = [
      {
        id: 101,
        name: "repo-101",
        full_name: "musi22/repo-101",
        description: "Page 2 repo",
        html_url: "https://github.com/musi22/repo-101",
        homepage: null,
        language: "TypeScript",
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        private: false,
        pushed_at: "2026-10-02T00:00:00Z",
        topics: [],
      },
    ];

    const fetchMock = vi.fn().mockImplementation((url: string) => {
      if (url.includes("&page=1")) {
        return Promise.resolve(new Response(JSON.stringify(page1), { status: 200 }));
      }
      return Promise.resolve(new Response(JSON.stringify(page2), { status: 200 }));
    });

    const repos = await fetchLiveGitHubRepos("musi22", {
      fetchImpl: fetchMock as unknown as typeof fetch,
      maxRetries: 0,
    });

    expect(repos).toHaveLength(101);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("surfaces GitHubRateLimitError directly in low-level fetch", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("rate limit", { status: 429 }));
    await expect(
      fetchLiveGitHubRepos("musi22", {
        fetchImpl: fetchMock as unknown as typeof fetch,
        maxRetries: 1,
      })
    ).rejects.toBeInstanceOf(GitHubRateLimitError);
  });
});
