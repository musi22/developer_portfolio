"use client";

import React from "react";
import Link from "next/link";
import type { WorldZone } from "@/lib/world/types";
import type { GitHubSyncSnapshot } from "@/lib/github/types";
import { getProjectBySlug } from "@/data/projects";
import { profile } from "@/data/profile";
import { ENGINEERING_CAPABILITY_GROUPS } from "@/data/skills";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  AgentLabSimulator,
  AirportDepartureBoard,
  MCPShieldSimulator,
  StreamAlphaSimulator,
} from "@/components/world/ui/ZoneSimulators";
import { ArrowRight, ExternalLink, FileDown, X } from "lucide-react";

interface ZonePanelModalProps {
  zone: WorldZone | null;
  snapshot: GitHubSyncSnapshot;
  onClose: () => void;
}

export function ZonePanelModal({ zone, snapshot, onClose }: ZonePanelModalProps) {
  if (!zone) return null;

  const streamAlpha = getProjectBySlug("streamalpha");
  const mcpShield = getProjectBySlug("mcpshield");
  const trustPlatform = getProjectBySlug("enterprise-agent-trust-platform");
  const featuredContributions = snapshot.contributions.slice(0, 8);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={zone.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#263244] bg-[#0B1018] p-6 text-[#F8FAFC] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#263244] pb-4">
          <div>
            <span
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: zone.accentColor }}
            >
              {zone.badge}
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight">{zone.title}</h2>
            <p className="mt-1 text-sm text-[#94A3B8]">{zone.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination panel"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#263244] bg-[#111C2C] text-[#94A3B8] hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <p className="text-sm leading-relaxed text-[#CBD5E1]">{zone.description}</p>

          {zone.id === "intro-plaza" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#263244] bg-[#111C2C] p-4">
                <p className="text-sm leading-relaxed text-[#F8FAFC]">
                  {profile.heroDescription}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={profile.resumePath}
                    download="Rashmi_Shaw_Resume.pdf"
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#60A5FA] px-4 py-2 text-xs font-semibold text-[#0B1018]"
                  >
                    <FileDown className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume PDF</span>
                  </a>
                  <Link
                    href="/hire"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#263244] bg-[#0B1018] px-4 py-2 text-xs font-medium text-[#F8FAFC]"
                  >
                    <span>Open Recruiter Mode (/hire)</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {zone.id === "streamalpha" && streamAlpha && (
            <div className="space-y-4">
              <ul className="space-y-1.5 text-xs text-[#94A3B8]">
                {streamAlpha.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
              <StreamAlphaSimulator />
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/projects/streamalpha"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#4ADE80] px-4 py-2 text-xs font-semibold text-[#0B1018]"
                >
                  <span>Full StreamAlpha Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={streamAlpha.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#263244] bg-[#111C2C] px-4 py-2 text-xs font-medium text-[#F8FAFC]"
                >
                  <span>GitHub Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {zone.id === "mcpshield" && mcpShield && (
            <div className="space-y-4">
              <ul className="space-y-1.5 text-xs text-[#94A3B8]">
                {mcpShield.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
              <MCPShieldSimulator />
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/projects/mcpshield"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#A78BFA] px-4 py-2 text-xs font-semibold text-[#0B1018]"
                >
                  <span>Full MCPShield Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={mcpShield.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#263244] bg-[#111C2C] px-4 py-2 text-xs font-medium text-[#F8FAFC]"
                >
                  <span>GitHub Source</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {mcpShield.liveUrl && (
                  <a
                    href={mcpShield.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#263244] bg-[#111C2C] px-4 py-2 text-xs font-medium text-[#4ADE80]"
                  >
                    <span>Hosted Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          )}

          {zone.id === "open-source" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#94A3B8]">
                <span>
                  Synced: {snapshot.syncedAt.slice(0, 16).replace("T", " ")} UTC (
                  {snapshot.dataSource})
                </span>
                <span>
                  {snapshot.stats.mergedOrCreditedUpstreamPrs} Merged/Credited ·{" "}
                  {snapshot.stats.openPrs} Open
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {featuredContributions.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-xl border border-[#263244] bg-[#111C2C] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#60A5FA]">
                        {c.repoFullName} #{c.prNumber}
                      </span>
                      <StatusBadge status={c.status} />
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#F8FAFC]">{c.title}</p>
                    <p className="mt-1 line-clamp-2 text-[11px] text-[#94A3B8]">
                      {c.attributionNote || c.problemAddressed}
                    </p>
                    <a
                      href={c.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-[#60A5FA] hover:underline"
                    >
                      <span>GitHub PR</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>

              <Link
                href="/open-source"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#60A5FA] px-4 py-2 text-xs font-semibold text-[#0B1018]"
              >
                <span>Open Full Filterable Contribution Dashboard</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}

          {zone.id === "ai-agent-lab" && trustPlatform && (
            <div className="space-y-4">
              <ul className="space-y-1.5 text-xs text-[#94A3B8]">
                {trustPlatform.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
              <AgentLabSimulator />
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/projects/enterprise-agent-trust-platform"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#A78BFA] px-4 py-2 text-xs font-semibold text-[#0B1018]"
                >
                  <span>Full Case Study &amp; Synthetic Eval</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={trustPlatform.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#263244] bg-[#111C2C] px-4 py-2 text-xs font-medium text-[#F8FAFC]"
                >
                  <span>GitHub Source</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {zone.id === "nit-campus" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#263244] bg-[#111C2C] p-4">
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  {profile.education.institution}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  {profile.education.degree} · {profile.education.period} · CGPA{" "}
                  {profile.education.cgpa}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {ENGINEERING_CAPABILITY_GROUPS.slice(0, 4).map((g) => (
                    <div
                      key={g.id}
                      className="rounded-lg border border-[#263244] bg-[#0B1018] p-2.5"
                    >
                      <p className="font-mono text-[11px] font-semibold text-[#FBBF24]">
                        {g.title}
                      </p>
                      <p className="mt-1 text-[11px] text-[#94A3B8]">
                        {g.items.map((i) => i.name).join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#FBBF24] px-4 py-2 text-xs font-semibold text-[#0B1018]"
                >
                  <span>About &amp; Full Resume</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/journey"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#263244] bg-[#111C2C] px-4 py-2 text-xs font-medium text-[#F8FAFC]"
                >
                  <span>The Open Source Journey</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}

          {zone.id === "contact-airport" && (
            <div className="space-y-4">
              <AirportDepartureBoard />
              <div className="flex flex-wrap gap-3">
                <a
                  href={profile.resumePath}
                  download="Rashmi_Shaw_Resume.pdf"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#4ADE80] px-4 py-2 text-xs font-semibold text-[#0B1018]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#263244] bg-[#111C2C] px-4 py-2 text-xs font-medium text-[#F8FAFC]"
                >
                  <span>{profile.email}</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#263244] bg-[#111C2C] px-4 py-2 text-xs font-medium text-[#60A5FA]"
                >
                  <span>Contact Page</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
