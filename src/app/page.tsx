import React from "react";
import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { getGitHubActivitySnapshot } from "@/lib/github/sync";
import { UniverseLoader } from "@/components/world/UniverseLoader";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `${profile.name} — Rashmi's Engineering Universe`,
  description: profile.heroDescription,
  alternates: {
    canonical: "/",
  },
};

export default async function HomePage() {
  const snapshot = await getGitHubActivitySnapshot();
  return <UniverseLoader snapshot={snapshot} />;
}
