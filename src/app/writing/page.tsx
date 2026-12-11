import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { getAllArticles } from "@/lib/writing";
import { ArrowRight, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Technical Writing",
  description:
    "Engineering notes on backpressure in streaming systems, secure MCP gateways, deterministic AI workflow testing, and KV-cache estimation.",
  alternates: {
    canonical: "/writing",
  },
};

export default function WritingIndexPage() {
  const articles = getAllArticles();

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="mb-10 max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
            Engineering Articles
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Technical Writing
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Deep dives written directly from verified source implementations and upstream open-source work, clearly distinguishing personal engineering projects from collaborative upstream fixes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {articles.map((article) => (
            <Card key={article.slug} interactive className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="accent">{article.category}</Badge>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{article.readingTimeMinutes} min read · {article.publishedAt}</span>
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-semibold leading-snug text-[var(--text-primary)]">
                  <Link href={`/writing/${article.slug}`} className="hover:text-[var(--accent-primary)]">
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {article.summary}
                </p>

                <p className="mt-3 font-mono text-[11px] text-[var(--text-muted)]">
                  Scope: {article.attributionScope}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-default)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.slice(0, 4).map((tag) => (
                    <Badge key={tag} variant="neutral">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <Link
                  href={`/writing/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  <span>Read</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
