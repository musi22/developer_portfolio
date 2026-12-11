import { permanentRedirect } from "next/navigation";
import { LEGACY_SLUG_REDIRECTS } from "@/data/projects";

export default async function LegacyWorkRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const target = LEGACY_SLUG_REDIRECTS[slug];
  if (target) {
    permanentRedirect(`/projects/${target}`);
  }
  permanentRedirect("/projects");
}
