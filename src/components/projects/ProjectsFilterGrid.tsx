"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { ProjectCaseStudy, ArchivedRepository } from "@/data/projects";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export function ProjectsFilterGrid({
  projects,
  archived,
}: {
  projects: ProjectCaseStudy[];
  archived: ArchivedRepository[];
}) {
  const [tierFilter, setTierFilter] = useState<"all" | "flagship" | "secondary">("all");
  const [techFilter, setTechFilter] = useState<string>("All");

  const techOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      for (const t of p.techStack) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    const top = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name]) => name);
    return ["All", ...top];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (tierFilter !== "all" && p.tier !== tierFilter) return false;
      if (techFilter !== "All" && !p.techStack.includes(techFilter)) return false;
      return true;
    });
  }, [projects, tierFilter, techFilter]);

  return (
    <div className="space-y-12">
      {/* Filter Controls */}
      <div className="flex flex-col gap-4 rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by project tier">
          {(["all", "flagship", "secondary"] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`min-h-10 rounded-lg px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
                tierFilter === tier
                  ? "bg-[var(--accent-primary)] text-[var(--accent-primary-ink)]"
                  : "border border-[var(--border-default)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tier === "all" ? "All Systems" : `${tier} Systems`}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by technology">
          {techOptions.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => setTechFilter(tech)}
              className={`min-h-9 rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                techFilter === tech
                  ? "border border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                  : "border border-[var(--border-default)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Filtered Projects Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <Card key={project.slug} interactive className="flex flex-col justify-between overflow-hidden p-0">
            <div>
              {project.screenshots[0] && (
                <div className="relative aspect-[16/9] w-full border-b border-[var(--border-default)] bg-[var(--bg-secondary)]">
                  <Image
                    src={project.screenshots[0].src}
                    alt={project.screenshots[0].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              )}

              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant={project.tier === "flagship" ? "accent" : "neutral"}>
                    {project.tier === "flagship" ? "Flagship Case Study" : "Secondary System"}
                  </Badge>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {project.category}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-semibold text-[var(--text-primary)]">
                  {project.title}
                </h2>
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
                {project.techStack.slice(0, 6).map((t) => (
                  <Badge key={t} variant="neutral">
                    {t}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  <span>Read Case Study</span>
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
                    <span>GitHub</span>
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent-success)] hover:underline"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Secondary Prototype & Academic Archive */}
      <section className="border-t border-[var(--border-default)] pt-12">
        <div className="mb-6">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            Repository Archive
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[var(--text-primary)]">
            Early Prototypes &amp; Academic Repositories
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Earlier prototypes, scaffolds, and academic coursework preserved transparently without overstating completion status.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {archived.map((item) => (
            <Card key={item.name} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">{item.category}</span>
                  <h3 className="mt-1 text-base font-semibold text-[var(--text-primary)]">
                    {item.name}
                  </h3>
                </div>
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-primary)] hover:underline"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Repo</span>
                </a>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.statusNote}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.stack.map((s) => (
                  <Badge key={s} variant="neutral">
                    {s}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
