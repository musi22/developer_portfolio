import React from "react";
import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { getFlagshipProjects } from "@/data/projects";
import { getGitHubActivitySnapshot } from "@/lib/github/sync";
import { HeroSection } from "@/components/home/HeroSection";
import { HighlightsBento } from "@/components/home/HighlightsBento";
import { FeaturedOpenSource } from "@/components/home/FeaturedOpenSource";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { EngineeringExpertise } from "@/components/home/EngineeringExpertise";
import { RecentGitHubActivity } from "@/components/home/RecentGitHubActivity";
import { JourneyPreview } from "@/components/home/JourneyPreview";
import { EducationSection } from "@/components/home/EducationSection";
import { HomeContactCta } from "@/components/home/HomeContactCta";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: profile.headlineTitle,
  description: profile.heroDescription,
  alternates: {
    canonical: "/",
  },
};

export default async function HomePage() {
  const snapshot = await getGitHubActivitySnapshot();
  const flagshipCount = getFlagshipProjects().length;

  return (
    <>
      <HeroSection />
      <HighlightsBento stats={snapshot.stats} flagshipCount={flagshipCount} />
      <FeaturedOpenSource contributions={snapshot.contributions} />
      <SelectedProjects />
      <EngineeringExpertise />
      <RecentGitHubActivity snapshot={snapshot} />
      <JourneyPreview />
      <EducationSection />
      <HomeContactCta />
    </>
  );
}
