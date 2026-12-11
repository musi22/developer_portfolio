import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { getAllArticles, getArticleBySlug } from "@/lib/writing";
import { profile } from "@/data/profile";
import { ArrowLeft, Clock } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.summary,
    alternates: {
      canonical: `/writing/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.summary,
      url: `${profile.siteUrl}/writing/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [profile.name],
    },
  };
}

export default async function WritingArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const techArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: profile.name,
      url: profile.siteUrl,
    },
    keywords: article.tags.join(", "),
  };

  return (
    <article className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleJsonLd) }}
      />
      <Container className="max-w-3xl">
        <div className="mb-8">
          <Link
            href="/writing"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to all articles</span>
          </Link>
        </div>

        <header className="mb-10 border-b border-[var(--border-default)] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="accent">{article.category}</Badge>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{article.readingTimeMinutes} min read</span>
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              Published {article.publishedAt}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {article.summary}
          </p>

          <p className="mt-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-secondary)]">
            Attribution scope: {article.attributionScope}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="neutral">
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        <div className="article-prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content}</ReactMarkdown>
        </div>
      </Container>
    </article>
  );
}
