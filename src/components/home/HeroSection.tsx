import React from "react";
import Link from "next/link";
import { ArrowRight, FileDown, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { profile } from "@/data/profile";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-default)] bg-infra-grid py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent-success)]/30 bg-[var(--accent-success-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-success)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-success)]" aria-hidden="true" />
            <span>{profile.availabilityLabel}</span>
          </div>

          <p className="font-mono text-sm font-medium text-[var(--accent-primary)]">
            {profile.name}
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {profile.heroHeadline}
          </h1>

          <p className="mt-4 font-mono text-sm text-[var(--text-secondary)] sm:text-base">
            {profile.heroSubheadline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {profile.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-primary-ink)] transition-opacity hover:opacity-90"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={profile.resumePath}
              download="Rashmi_Shaw_Resume.pdf"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
            >
              <FileDown className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
            >
              <Mail className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
              <span>Contact</span>
            </Link>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rashmi Shaw on GitHub"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rashmi Shaw on LinkedIn"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
