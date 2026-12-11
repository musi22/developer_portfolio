"use client";

import React from "react";
import Link from "next/link";
import { WORLD_ZONES } from "@/lib/world/map";
import type { ZoneId } from "@/lib/world/types";
import { profile } from "@/data/profile";
import { ArrowRight, FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export function WebGLFallbackView({
  reason,
  onSelectZone,
}: {
  reason?: string;
  onSelectZone: (zoneId: ZoneId) => void;
}) {
  return (
    <div
      data-testid="webgl-fallback-view"
      className="min-h-screen bg-[#0B1018] px-4 py-12 text-[#F8FAFC] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <div className="rounded-2xl border border-[#263244] bg-[#111C2C] p-6 sm:p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
            2D Engineering Universe Map
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {profile.name} — Engineering Universe
          </h1>
          <p className="mt-2 font-mono text-sm text-[#94A3B8]">
            {profile.heroSubheadline}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
            {profile.heroDescription}
          </p>
          {reason && (
            <p className="mt-3 rounded-lg border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-3 py-2 font-mono text-xs text-[#FBBF24]">
              3D WebGL view unavailable ({reason}). Showing interactive 2D destination directory and full HTML routes.
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/hire"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#60A5FA] px-4 py-2 text-sm font-semibold text-[#0B1018]"
            >
              <span>Recruiter Mode (/hire)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={profile.resumePath}
              download="Rashmi_Shaw_Resume.pdf"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#263244] bg-[#0B1018] px-4 py-2 text-sm font-medium text-[#F8FAFC]"
            >
              <FileDown className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#263244] bg-[#0B1018] px-3.5 py-2 text-sm text-[#94A3B8] hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#263244] bg-[#0B1018] px-3.5 py-2 text-sm text-[#94A3B8] hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#263244] bg-[#0B1018] px-3.5 py-2 text-sm text-[#94A3B8] hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {WORLD_ZONES.map((zone) => (
            <div
              key={zone.id}
              className="flex flex-col justify-between rounded-xl border border-[#263244] bg-[#111C2C] p-5"
            >
              <div>
                <span className="font-mono text-xs font-semibold" style={{ color: zone.accentColor }}>
                  {zone.badge}
                </span>
                <h2 className="mt-1.5 text-lg font-semibold text-[#F8FAFC]">{zone.title}</h2>
                <p className="mt-1 text-xs text-[#94A3B8]">{zone.subtitle}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#CBD5E1]">
                  {zone.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#263244] pt-3">
                <button
                  type="button"
                  onClick={() => onSelectZone(zone.id)}
                  className="font-mono text-xs font-semibold text-[#60A5FA] hover:underline"
                >
                  Open Interactive Zone
                </button>
                <Link
                  href={zone.routeHref}
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#94A3B8] hover:text-white"
                >
                  <span>Full Page</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
