import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeader({
  eyebrow,
  title,
  description,
  actionHref,
  actionLabel,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-base leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        )}
      </div>

      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] sm:self-auto"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
