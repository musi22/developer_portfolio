import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { profile } from "@/data/profile";
import { ProjectArchitectureDiagram } from "@/components/projects/diagrams/ProjectArchitectureDiagram";
import { ArrowLeft, ArrowRight, ExternalLink, Package } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${profile.name}`,
      description: project.summary,
      url: `${profile.siteUrl}/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.summary,
    codeRepository: project.repoUrl,
    programmingLanguage: project.techStack,
    author: {
      "@type": "Person",
      name: profile.name,
      url: profile.siteUrl,
    },
  };

  return (
    <article className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container>
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to all projects</span>
          </Link>
        </div>

        {/* Header */}
        <header className="mb-10 rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={project.tier === "flagship" ? "accent" : "neutral"}>
              {project.tier === "flagship" ? "Flagship Case Study" : "Engineering System"}
            </Badge>
            <Badge variant="neutral">{project.category}</Badge>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.overview}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="neutral">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-default)] pt-6">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--accent-primary-ink)] transition-opacity hover:opacity-90"
            >
              <GithubIcon className="h-4 w-4" />
              <span>Source Code</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-success)]" aria-hidden="true" />
              </a>
            )}

            {project.packageUrl && (
              <a
                href={project.packageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <Package className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>npm CLI Package</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {project.liveStatusNote && (
            <p className="mt-3 font-mono text-xs text-[var(--text-muted)]">
              Status note: {project.liveStatusNote}
            </p>
          )}
        </header>

        {/* Architecture Diagram + Authentic Screenshots */}
        <div className="mb-10 space-y-6">
          <ProjectArchitectureDiagram project={project} />

          {project.screenshots.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)]"
                >
                  <div className="relative aspect-[16/10] w-full border-b border-[var(--border-default)] bg-[var(--bg-secondary)]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="p-3.5 text-xs text-[var(--text-secondary)]">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>

        {/* Structured Case Study Sections */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                01. Problem Statement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.problemStatement}
              </p>
            </Card>

            <Card>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                02. Engineering Motivation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.motivation}
              </p>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                03. Functional Requirements
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {project.functionalRequirements.map((req) => (
                  <li key={req} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                04. Non-Functional Requirements
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {project.nonFunctionalRequirements.map((req) => (
                  <li key={req} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-success)]" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              05. System Architecture &amp; Component Responsibilities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.architectureSummary}
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {project.componentResponsibilities.map((item) => (
                <div
                  key={item.component}
                  className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-4"
                >
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.component}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.responsibility}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                06. Data Flow
              </h2>
              <ol className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {project.dataFlowSteps.map((step) => (
                  <li key={step} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
            </Card>

            <Card>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                07. API &amp; Database Design
              </h2>
              <div className="mt-3 space-y-2">
                {project.apiDesign.map((api) => (
                  <div
                    key={api.endpoint}
                    className="rounded-md border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
                  >
                    <span className="font-mono font-semibold text-[var(--accent-primary)]">
                      {api.method} {api.endpoint}
                    </span>
                    <p className="mt-0.5 text-[var(--text-secondary)]">{api.purpose}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)]">
                {project.databaseDesign.map((db) => (
                  <li key={db} className="leading-relaxed">
                    • {db}
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                08. Security Considerations
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {project.securityConsiderations.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </Card>

            <Card>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                09. Reliability &amp; Failure Handling
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {project.reliabilityAndFailureHandling.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </Card>
          </div>

          <Card>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              10. Engineering Trade-offs
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.engineeringTradeoffs.map((t) => (
                <div
                  key={t.decision}
                  className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-4"
                >
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">{t.decision}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Rationale: </strong>
                    {t.rationale}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--accent-warning)]">
                    <strong>Trade-off: </strong>
                    {t.tradeoff}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              11. Testing Strategy &amp; Verified Evaluation
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
              {project.testingStrategy.map((t) => (
                <li key={t}>• {t}</li>
              ))}
            </ul>

            <p className="mt-4 rounded-lg border border-[var(--accent-warning)]/30 bg-[var(--accent-warning-soft)] p-3 text-xs leading-relaxed text-[var(--text-primary)]">
              {project.evaluationResults.disclaimer}
            </p>

            <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--border-default)]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-default)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]">
                    <th className="p-3 font-mono">Dimension</th>
                    <th className="p-3 font-mono">Baseline</th>
                    <th className="p-3 font-mono">Verified / Observed</th>
                    <th className="p-3 font-mono">Context</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-default)]">
                  {project.evaluationResults.rows.map((row) => (
                    <tr key={row.metric}>
                      <td className="p-3 font-medium text-[var(--text-primary)]">{row.metric}</td>
                      <td className="p-3 text-[var(--text-secondary)]">{row.baseline ?? "—"}</td>
                      <td className="p-3 font-mono font-semibold text-[var(--accent-success)]">
                        {row.observed}
                      </td>
                      <td className="p-3 text-[var(--text-secondary)]">{row.context}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                12. Deployment Architecture
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.deploymentArchitecture}
              </p>
            </Card>

            <Card>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-warning)]">
                13. Known Limitations
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {project.knownLimitations.map((lim) => (
                  <li key={lim}>• {lim}</li>
                ))}
              </ul>
            </Card>

            <Card>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-success)]">
                14. Future Improvements
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {project.futureImprovements.map((imp) => (
                  <li key={imp}>• {imp}</li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        {/* Next Case Study */}
        <div className="mt-12 flex items-center justify-between border-t border-[var(--border-default)] pt-6 font-mono text-xs">
          <Link href="/projects" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
            ← All Projects
          </Link>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-primary)] hover:underline"
          >
            <span>Next: {nextProject.shortTitle}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </article>
  );
}
