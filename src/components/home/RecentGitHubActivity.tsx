import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { GitHubSyncSnapshot } from "@/lib/github/types";
import { ExternalLink, GitPullRequest, BookOpen, RefreshCw } from "lucide-react";

export function RecentGitHubActivity({ snapshot }: { snapshot: GitHubSyncSnapshot }) {
  const syncedLabel = snapshot.syncedAt.slice(0, 16).replace("T", " ") + " UTC";

  return (
    <section className="border-b border-[var(--border-default)] bg-[var(--bg-secondary)] py-16 sm:py-20">
      <Container>
        <SectionHeader
          eyebrow="Live Sync & Telemetry"
          title="Recent GitHub Activity"
          description="Cached server-side synchronization across public pull requests and non-fork engineering repositories for @musi22."
          actionHref="/open-source"
          actionLabel="Open Source Dashboard"
        />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)] px-4 py-3 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant={snapshot.dataSource === "live" ? "success" : "warning"}>
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
              <span>
                {snapshot.dataSource === "live" ? "Live GitHub Sync" : "Verified Static Fallback"}
              </span>
            </Badge>
            <span className="text-[var(--text-secondary)]">
              Last synced: <strong className="text-[var(--text-primary)]">{syncedLabel}</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[var(--text-secondary)]">
            <span>{snapshot.stats.publicOriginalRepos} Original Public Repos</span>
            <span>{snapshot.stats.mergedOrCreditedUpstreamPrs} Merged / Credited</span>
            <span>{snapshot.stats.openPrs} Open PRs</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {snapshot.recentActivity.slice(0, 6).map((item) => (
            <Card key={item.id} interactive className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    {item.type === "pr" ? (
                      <GitPullRequest className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    ) : (
                      <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                    )}
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                    >
                      {item.title}
                    </a>
                  </div>
                  <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  {item.status ? (
                    <StatusBadge status={item.status} />
                  ) : (
                    <Badge variant="neutral">Repository</Badge>
                  )}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${item.title} on GitHub`}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
                  >
                    <span>{item.timestamp.slice(0, 10)}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-6 text-right">
          <Link
            href="/open-source"
            className="font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline"
          >
            Filter all {snapshot.contributions.length} tracked public PRs →
          </Link>
        </div>
      </Container>
    </section>
  );
}
