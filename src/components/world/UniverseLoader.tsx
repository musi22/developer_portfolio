"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { GitHubSyncSnapshot } from "@/lib/github/types";
import { profile } from "@/data/profile";

const EngineeringUniverse = dynamic(
  () =>
    import("@/components/world/EngineeringUniverse").then(
      (mod) => mod.EngineeringUniverse
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B1018] px-6 text-center text-[#F8FAFC]">
        <p className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
          Initializing 3D Engineering Universe
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-2 font-mono text-sm text-[#94A3B8]">
          {profile.heroSubheadline}
        </p>
        <p className="mt-3 max-w-xl text-sm text-[#CBD5E1]">
          {profile.heroDescription}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/hire"
            className="rounded-lg bg-[#60A5FA] px-4 py-2 text-sm font-semibold text-[#0B1018]"
          >
            Recruiter Mode (/hire)
          </Link>
          <a
            href={profile.resumePath}
            download="Rashmi_Shaw_Resume.pdf"
            className="rounded-lg border border-[#263244] bg-[#111C2C] px-4 py-2 text-sm text-[#F8FAFC]"
          >
            Download Resume
          </a>
        </div>
      </div>
    ),
  }
);

export function UniverseLoader({ snapshot }: { snapshot: GitHubSyncSnapshot }) {
  return <EngineeringUniverse snapshot={snapshot} />;
}
