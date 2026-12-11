import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { getFlagshipProjects } from "@/data/projects";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export function SelectedProjects() {
  const flagships = getFlagshipProjects();

  return (
    <section className="border-b border-[var(--border-default)] bg-[var(--bg-secondary)] py-16 sm:py-20">
      <Container>
        <SectionHeader
          eyebrow="Engineering Systems"
          title="Selected Engineering Projects"
          description="Deep-dive backend, distributed systems, and AI security infrastructure projects verified directly against their public source repositories."
          actionHref="/projects"
          actionLabel="View All Projects"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {flagships.map((project, index) => (
            <Card key={project.slug} interactive className="flex flex-col justify-between p-0 overflow-hidden">
              <div>
                {project.screenshots[0] ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-default)] bg-[var(--bg-primary)]">
                    <Image
                      src={project.screenshots[0].src}
                      alt={project.screenshots[0].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/9] w-full flex-col justify-between border-b border-[var(--border-default)] bg-[var(--bg-primary)] p-5">
                    <span className="font-mono text-xs text-[var(--accent-secondary)]">
                      ARCHITECTURE · 9-NODE LANGGRAPH + SHA-256 LEDGER
                    </span>
                    <div className="grid grid-cols-3 gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
                      <span className="rounded border border-[var(--border-default)] bg-[var(--bg-card)] px-2 py-1.5 text-center">
                        classify_intent
                      </span>
                      <span className="rounded border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] px-2 py-1.5 text-center text-[var(--accent-primary)]">
                        authorize_plan
                      </span>
                      <span className="rounded border border-[var(--accent-success)]/40 bg-[var(--accent-success-soft)] px-2 py-1.5 text-center text-[var(--accent-success)]">
                        evidence_ledger
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      Synthetic eval (20 scenarios): 60% → 100% · UAR 0.0%
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[var(--accent-primary)]">
                      0{index + 1} · {project.category}
                    </span>
                  </div>

                  <h3 className="mt-2 text-xl font-semibold text-[var(--text-primary)]">
                    {project.shortTitle}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)]">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-success)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-[var(--border-default)] px-6 py-4">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <Badge key={tech} variant="neutral">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-3 font-mono text-xs">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent-success)] hover:underline"
                      >
                        <span>Demo</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
