import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { PROJECTS, ARCHIVED_REPOSITORIES } from "@/data/projects";

export const metadata: Metadata = {
  title: "Engineering Projects",
  description:
    "Architecture-verified case studies across distributed streaming (StreamAlpha), AI agent security (MCPShield), and governed LangGraph workflows (Enterprise Agent Trust Platform).",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="mb-10 max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
            Proof of Work
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Engineering Projects &amp; Case Studies
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Systems audited directly against source repositories, focusing on event-driven backends, AI security gateways, deterministic policy engines, and observability.
          </p>
        </div>

        <ProjectsFilterGrid projects={PROJECTS} archived={ARCHIVED_REPOSITORIES} />
      </Container>
    </section>
  );
}
