import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { getGitHubActivitySnapshot } from "@/lib/github/sync";
import { OpenSourceDashboard } from "@/components/open-source/OpenSourceDashboard";
import { RefreshCw } from "lucide-react";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Open Source Contributions",
  description:
    "Verified upstream open-source pull requests across NVIDIA Model Optimizer, OpenEnv, Temporal, Pipecat, Agno, LiteLLM, MCP Python SDK, OpenSearch, and Google.",
  alternates: {
    canonical: "/open-source",
  },
};

export default async function OpenSourcePage() {
  const snapshot = await getGitHubActivitySnapshot();
  const syncedLabel = snapshot.syncedAt.slice(0, 16).replace("T", " ") + " UTC";

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="mb-8 max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
            Upstream Engineering
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Open-Source Contributions
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Public pull requests, upstream co-authored fixes, protocol integrations, and regression tests verified directly from GitHub merge and PR metadata. Closed PRs without merge are never labeled as merged.
          </p>
        </div>

        {/* Summary & Sync Status */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card className="p-4">
            <p className="font-mono text-xs text-[var(--text-muted)]">Merged / Credited</p>
            <p className="mt-1 text-2xl font-bold text-[var(--accent-success)]">
              {snapshot.stats.mergedOrCreditedUpstreamPrs}
            </p>
          </Card>
          <Card className="p-4">
            <p className="font-mono text-xs text-[var(--text-muted)]">Open in Review</p>
            <p className="mt-1 text-2xl font-bold text-[var(--accent-primary)]">
              {snapshot.stats.openPrs}
            </p>
          </Card>
          <Card className="p-4">
            <p className="font-mono text-xs text-[var(--text-muted)]">Draft PRs</p>
            <p className="mt-1 text-2xl font-bold text-[var(--accent-warning)]">
              {snapshot.stats.draftPrs}
            </p>
          </Card>
          <Card className="p-4">
            <p className="font-mono text-xs text-[var(--text-muted)]">Sync Status</p>
            <div className="mt-1.5 flex items-center gap-2">
              <Badge variant={snapshot.dataSource === "live" ? "success" : "warning"}>
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                <span>{snapshot.dataSource === "live" ? "Live" : "Fallback"}</span>
              </Badge>
            </div>
            <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">{syncedLabel}</p>
          </Card>
        </div>

        <OpenSourceDashboard contributions={snapshot.contributions} />
      </Container>
    </section>
  );
}
