import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { JOURNAL_ENTRIES, JOURNEY_DESCRIPTION } from "@/content/journey/entries";
import { ExternalLink } from "lucide-react";

export function JourneyPreview() {
  const latestEntries = JOURNAL_ENTRIES.slice(0, 3);

  return (
    <section className="border-b border-[var(--border-default)] py-16 sm:py-20">
      <Container>
        <SectionHeader
          eyebrow="Building in Public"
          title="The Open Source Journey"
          description={JOURNEY_DESCRIPTION}
          actionHref="/journey"
          actionLabel="Full Engineering Journal"
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {latestEntries.map((entry) => (
            <Card key={entry.id} interactive className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {entry.date}
                  </span>
                  <StatusBadge status={entry.status} />
                </div>

                <p className="mt-3 font-mono text-xs font-medium text-[var(--accent-primary)]">
                  {entry.repository} · PR #{entry.prNumber}
                </p>

                <h3 className="mt-1.5 text-lg font-semibold leading-snug text-[var(--text-primary)]">
                  {entry.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {entry.engineeringProblem}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-default)] pt-4 font-mono text-xs">
                <a
                  href={entry.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline"
                >
                  <span>Inspect PR</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <Link
                  href="/journey"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  Read notes →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
