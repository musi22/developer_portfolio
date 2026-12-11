import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { profile } from "@/data/profile";
import type { GitHubStats } from "@/lib/github/types";
import { GraduationCap, GitMerge, Cpu, Compass } from "lucide-react";

export function HighlightsBento({
  stats,
  flagshipCount,
}: {
  stats: GitHubStats;
  flagshipCount: number;
}) {
  return (
    <section className="border-b border-[var(--border-default)] bg-[var(--bg-secondary)] py-14 sm:py-16">
      <Container>
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Verified Engineering Highlights
          </h2>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Counts reflect verified GitHub PRs and public non-fork repositories
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card interactive className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <GraduationCap className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                <Badge variant="neutral">2026 Graduate</Badge>
              </div>
              <p className="mt-4 text-xl font-semibold text-[var(--text-primary)]">
                {profile.education.shortName}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {profile.education.degree} · CGPA {profile.education.cgpa}
              </p>
            </div>
            <Link
              href="/about"
              className="mt-4 inline-block font-mono text-xs text-[var(--accent-primary)] hover:underline"
            >
              Education & background →
            </Link>
          </Card>

          <Card interactive className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <GitMerge className="h-5 w-5 text-[var(--accent-success)]" aria-hidden="true" />
                <Badge variant="success">Upstream Verified</Badge>
              </div>
              <p className="mt-4 text-xl font-semibold text-[var(--text-primary)]">
                {stats.mergedOrCreditedUpstreamPrs} Merged / Credited
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                NVIDIA Model Optimizer, OpenEnv & Temporal, plus {stats.openPrs} open PRs in review.
              </p>
            </div>
            <Link
              href="/open-source"
              className="mt-4 inline-block font-mono text-xs text-[var(--accent-primary)] hover:underline"
            >
              Inspect PR ledger →
            </Link>
          </Card>

          <Card interactive className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <Cpu className="h-5 w-5 text-[var(--accent-secondary)]" aria-hidden="true" />
                <Badge variant="secondary">Case Studies</Badge>
              </div>
              <p className="mt-4 text-xl font-semibold text-[var(--text-primary)]">
                {flagshipCount} Flagship Systems
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                StreamAlpha, MCPShield, and Enterprise Agent Trust Platform across {stats.publicOriginalRepos} public original repos.
              </p>
            </div>
            <Link
              href="/projects"
              className="mt-4 inline-block font-mono text-xs text-[var(--accent-primary)] hover:underline"
            >
              Explore architecture →
            </Link>
          </Card>

          <Card interactive className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <Compass className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                <Badge variant="accent">Current Focus</Badge>
              </div>
              <p className="mt-4 text-xl font-semibold text-[var(--text-primary)]">
                Reliability & AI Infra
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Async Python cancellation safety, MCP security gateways, bounded queues & deterministic testing.
              </p>
            </div>
            <Link
              href="/journey"
              className="mt-4 inline-block font-mono text-xs text-[var(--accent-primary)] hover:underline"
            >
              Read engineering journal →
            </Link>
          </Card>
        </div>
      </Container>
    </section>
  );
}
