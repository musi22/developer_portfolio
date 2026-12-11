import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { profile } from "@/data/profile";
import { getFlagshipProjects } from "@/data/projects";
import { ENGINEERING_CAPABILITY_GROUPS } from "@/data/skills";
import { getGitHubActivitySnapshot } from "@/lib/github/sync";
import { ArrowRight, ExternalLink, FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Recruiter Mode — Fast Executive Overview",
  description:
    "Fast, animation-free engineering summary of Rashmi Shaw: verified open-source upstream PRs, flagship distributed systems and AI security projects, NIT Kurukshetra B.Tech. IT, and resume download.",
  alternates: {
    canonical: "/hire",
  },
};

export default async function HirePage() {
  const snapshot = await getGitHubActivitySnapshot();
  const featuredContributions = snapshot.contributions.filter((c) => c.featured);
  const flagships = getFlagshipProjects();

  return (
    <div className="py-12 sm:py-16">
      <Container>
        {/* Fast Recruiter Summary Header */}
        <section className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="success">Recruiter Mode · Zero-Animation Executive View</Badge>
            <Link
              href="/"
              className="font-mono text-xs text-[var(--accent-primary)] hover:underline"
            >
              Launch 3D Engineering Universe →
            </Link>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-1 font-mono text-sm text-[var(--accent-primary)]">
            {profile.positioning}
          </p>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
            {profile.heroDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={profile.resumePath}
              download="Rashmi_Shaw_Resume.pdf"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-primary-ink)]"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{profile.email}</span>
            </a>

            <CopyEmailButton email={profile.email} />

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[var(--border-default)] pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">Education</p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {profile.education.institution}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {profile.education.degree} ({profile.education.period}) · CGPA {profile.education.cgpa}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">Upstream Open Source</p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {snapshot.stats.mergedOrCreditedUpstreamPrs} Merged / Credited Upstream PRs
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                NVIDIA Model Optimizer, OpenEnv, Temporal + {snapshot.stats.openPrs} open PRs
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">Target Roles</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {profile.targetRoles.join(" · ")}
              </p>
            </div>
          </div>
        </section>

        {/* Verified Upstream Contributions */}
        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
              Verified Upstream Contributions
            </h2>
            <Link
              href="/open-source"
              className="font-mono text-xs text-[var(--accent-primary)] hover:underline"
            >
              All {snapshot.contributions.length} PRs →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {featuredContributions.map((item) => (
              <Card key={item.id}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                    {item.repoFullName} #{item.prNumber}
                  </span>
                  <StatusBadge status={item.status} />
                </div>
                <h3 className="mt-2.5 text-base font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.attributionNote || item.problemAddressed}
                </p>
                <a
                  href={item.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-primary)] hover:underline"
                >
                  <span>Inspect PR</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </Card>
            ))}
          </div>
        </section>

        {/* Flagship Engineering Projects */}
        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
              Flagship Engineering Projects
            </h2>
            <Link
              href="/projects"
              className="font-mono text-xs text-[var(--accent-primary)] hover:underline"
            >
              All Projects →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {flagships.map((p) => (
              <Card key={p.slug} className="flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs text-[var(--accent-primary)]">
                    {p.category}
                  </span>
                  <h3 className="mt-1.5 text-lg font-semibold text-[var(--text-primary)]">
                    {p.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {p.summary}
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-[var(--text-secondary)]">
                    {p.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-default)] pt-3">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    Source
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Capabilities Matrix */}
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-semibold text-[var(--text-primary)]">
            Technical Capabilities
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ENGINEERING_CAPABILITY_GROUPS.map((group) => (
              <Card key={group.id} className="p-4">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {group.items.map((i) => i.name).join(" · ")}
                </p>
              </Card>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
