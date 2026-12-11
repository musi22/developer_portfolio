import { NextResponse } from "next/server";
import { getGitHubActivitySnapshot } from "@/lib/github/sync";

export const revalidate = 3600;

export async function GET() {
  const snapshot = await getGitHubActivitySnapshot();
  return NextResponse.json(
    {
      profile: snapshot.profile,
      syncedAt: snapshot.syncedAt,
      dataSource: snapshot.dataSource,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
