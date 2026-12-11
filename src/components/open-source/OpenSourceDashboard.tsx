"use client";

import React, { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  extractUniqueOrganizations,
  extractUniqueTechnologies,
  filterContributions,
} from "@/lib/contributions-filter";
import type {
  ContributionCategory,
  ContributionRecord,
  ContributionStatus,
} from "@/lib/github/types";
import { ExternalLink, GitPullRequest, Search, RotateCcw } from "lucide-react";

const STATUS_OPTIONS: Array<{ value: "all" | ContributionStatus; label: string }> = [
  { value: "all", label: "All Statuses" },
  { value: "merged", label: "Merged" },
  { value: "credited_upstream", label: "Credited Upstream" },
  { value: "open", label: "Open" },
  { value: "draft", label: "Draft" },
  { value: "closed", label: "Closed without merge" },
];

const CATEGORY_OPTIONS: Array<"all" | ContributionCategory> = [
  "all",
  "Security",
  "Bug Fix",
  "Infrastructure",
  "Testing",
  "Feature",
  "Documentation",
];

export function OpenSourceDashboard({
  contributions,
}: {
  contributions: ContributionRecord[];
}) {
  const [status, setStatus] = useState<"all" | ContributionStatus>("all");
  const [organization, setOrganization] = useState<string>("All");
  const [category, setCategory] = useState<"all" | ContributionCategory>("all");
  const [technology, setTechnology] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const organizations = useMemo(
    () => extractUniqueOrganizations(contributions),
    [contributions]
  );
  const technologies = useMemo(
    () => extractUniqueTechnologies(contributions),
    [contributions]
  );

  const filtered = useMemo(
    () =>
      filterContributions(contributions, {
        status,
        organization,
        category,
        technology,
        query,
      }),
    [contributions, status, organization, category, technology, query]
  );

  const resetFilters = () => {
    setStatus("all");
    setOrganization("All");
    setCategory("all");
    setTechnology("All");
    setQuery("");
  };

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <Card className="p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="os-search"
              className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
            >
              Search PRs
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                id="os-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Repo, PR #, or keyword..."
                className="min-h-11 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="os-status"
              className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
            >
              PR Status
            </label>
            <select
              id="os-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as "all" | ContributionStatus)}
              className="min-h-11 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)]"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="os-org"
              className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
            >
              Organization
            </label>
            <select
              id="os-org"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)]"
            >
              {organizations.map((org) => (
                <option key={org} value={org}>
                  {org}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="os-tech"
              className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
            >
              Technology
            </label>
            <select
              id="os-tech"
              value={technology}
              onChange={(e) => setTechnology(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)]"
            >
              {technologies.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-default)] pt-4">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by contribution category">
            {CATEGORY_OPTIONS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-9 rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                  category === cat
                    ? "bg-[var(--accent-primary)] font-semibold text-[var(--accent-primary-ink)]"
                    : "border border-[var(--border-default)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {cat === "all" ? "All Types" : cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-secondary)]">
            <span>
              Showing <strong className="text-[var(--text-primary)]">{filtered.length}</strong> of{" "}
              {contributions.length} PRs
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-9 items-center gap-1 rounded-md border border-[var(--border-default)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </Card>

      {/* Contribution Cards */}
      {filtered.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-base font-medium text-[var(--text-primary)]">
            No pull requests match the selected filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 inline-flex min-h-10 items-center rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--accent-primary-ink)]"
          >
            Clear Filters
          </button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filtered.map((item) => (
            <Card key={item.id} interactive className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="font-semibold text-[var(--accent-primary)]">
                      {item.organization}
                    </span>
                    <span className="text-[var(--text-muted)]">/</span>
                    <span className="text-[var(--text-primary)]">{item.repository}</span>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <h3 className="mt-3 text-lg font-semibold leading-snug text-[var(--text-primary)]">
                  {item.title}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                  <span>PR #{item.prNumber}</span>
                  {item.originalPrNumber && (
                    <span>(Original PR #{item.originalPrNumber})</span>
                  )}
                  <span>·</span>
                  <Badge variant="neutral">{item.category}</Badge>
                  <span>·</span>
                  <span>{item.date}</span>
                </div>

                <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <p>
                    <strong className="font-medium text-[var(--text-primary)]">Problem: </strong>
                    {item.problemAddressed}
                  </p>
                  <p>
                    <strong className="font-medium text-[var(--text-primary)]">Solution: </strong>
                    {item.technicalSolution}
                  </p>
                  {item.attributionNote && (
                    <p className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-2.5 text-xs">
                      <strong className="text-[var(--text-primary)]">Attribution: </strong>
                      {item.attributionNote}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--border-default)] pt-4">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <Badge key={tech} variant="neutral">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                  <a
                    href={item.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    <GitPullRequest className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View PR #{item.prNumber}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>

                  {item.originalPrUrl && item.originalPrNumber && (
                    <a
                      href={item.originalPrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <span>Original #{item.originalPrNumber}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}

                  {item.issueUrl && (
                    <a
                      href={item.issueUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <span>{item.issueLabel || "Linked Issue"}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
