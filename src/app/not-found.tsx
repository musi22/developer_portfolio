import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="py-24">
      <Container className="max-w-2xl text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
          HTTP 404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-base text-[var(--text-secondary)]">
          The route you requested does not exist or has moved to a verified portfolio section.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-primary-ink)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]"
          >
            Projects
          </Link>
          <Link
            href="/open-source"
            className="inline-flex min-h-11 items-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]"
          >
            Open Source
          </Link>
        </div>
      </Container>
    </section>
  );
}
