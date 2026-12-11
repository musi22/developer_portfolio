import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { ContributionRecord } from "@/lib/github/types";
import { ExternalLink, GitPullRequest } from "lucide-react";

export function FeaturedOpenSource({
  contributions,
}: {
  contributions: ContributionRecord[];
}) {
  const featured = contributions.filter((c) => c.featured);

  return (
    <section className="border-b border-[var(--border-default)] py-16 sm:py-20">
      <Container>
        <SectionHeader
          eyebrow="Open Source Proof of Work"
          title="Featured Upstream Contributions"
          description="Production bug fixes, protocol routing, deterministic testing, and code-review collaboration across AI infrastructure and distributed systems ecosystems—with exact attribution."
          actionHref="/open-source"
          actionLabel="All Contributions"
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {featured.map((item) => (
            <Card key={item.id} interactive className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                    {item.organization} · {item.repository}
                  </span>
                  <StatusBadge status={item.status} />
                </div>

                <h3 className="mt-3 text-lg font-semibold leading-snug text-[var(--text-primary)]">
                  {item.title}
                </h3>

                <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                  PR #{item.prNumber}
                  {item.originalPrNumber ? ` (original PR #${item.originalPrNumber})` : ""} · {item.date}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.problemAddressed}
                </p>

                {item.attributionNote && (
                  <p className="mt-3 rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <strong className="font-semibold text-[var(--text-primary)]">Attribution: </strong>
                    {item.attributionNote}
                  </p>
                )}

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-5 border-t border-[var(--border-default)] pt-4">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {item.technologies.slice(0, 4).map((tech) => (
                    <Badge key={tech} variant="neutral">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                  <a
                    href={item.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] hover:underline"
                  >
                    <GitPullRequest className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>PR #{item.prNumber}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>

                  {item.originalPrUrl && item.originalPrNumber && (
                    <a
                      href={item.originalPrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <span>Original #{item.originalPrNumber}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}

                  {item.issueUrl && (
                    <a
                      href={item.issueUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <span>Issue</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
