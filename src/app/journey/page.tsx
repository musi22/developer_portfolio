import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { JOURNAL_ENTRIES, JOURNEY_DESCRIPTION } from "@/content/journey/entries";
import { profile } from "@/data/profile";
import { ExternalLink, Share2 } from "lucide-react";

export const metadata: Metadata = {
  title: "The Open Source Journey",
  description: JOURNEY_DESCRIPTION,
  alternates: {
    canonical: "/journey",
  },
};

export default function JourneyPage() {
  const journeyUrl = `${profile.siteUrl}/journey`;

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="mb-10 max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
            Building in Public
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            The Open Source Journey
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {JOURNEY_DESCRIPTION}
          </p>
        </div>

        <div className="space-y-6">
          {JOURNAL_ENTRIES.map((entry) => {
            const shareText = encodeURIComponent(
              `${entry.title} (${entry.repository} #${entry.prNumber}) — engineering notes by Rashmi Shaw`
            );
            const shareUrl = encodeURIComponent(`${journeyUrl}#${entry.id}`);
            const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`;
            const xShare = `https://x.com/intent/tweet?text=${shareText}&url=${shareUrl}`;

            return (
              <Card key={entry.id} id={entry.id} className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="text-[var(--text-muted)]">{entry.date}</span>
                    <span className="text-[var(--border-strong)]">·</span>
                    <a
                      href={entry.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      {entry.repository}
                    </a>
                    <span className="text-[var(--text-muted)]">PR #{entry.prNumber}</span>
                  </div>
                  <StatusBadge status={entry.status} />
                </div>

                <h2 className="mt-3 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                  {entry.title}
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-4">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      Engineering Problem
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {entry.engineeringProblem}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-4">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      Investigation
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {entry.investigation}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-4">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      Implementation
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {entry.implementation}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-4">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      Testing &amp; Verification
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {entry.testing}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Lessons Learned
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-secondary)]">
                    {entry.lessonsLearned.map((lesson) => (
                      <li key={lesson} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-success)]" />
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-default)] pt-4 font-mono text-xs">
                  <a
                    href={entry.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    <span>Pull Request #{entry.prNumber}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Share:</span>
                    </span>
                    <a
                      href={linkedinShare}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--text-primary)] hover:underline"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={xShare}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--text-primary)] hover:underline"
                    >
                      X
                    </a>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
