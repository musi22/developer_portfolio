import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { calculateReadingTime } from "@/lib/utils";

const WRITING_DIR = path.join(process.cwd(), "src", "content", "writing");

const frontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: z.string().min(1),
  attributionScope: z.string().min(1),
  tags: z.array(z.string()).min(1),
});

export interface TechnicalArticleMeta {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  category: string;
  attributionScope: string;
  tags: string[];
  readingTimeMinutes: number;
}

export interface TechnicalArticle extends TechnicalArticleMeta {
  content: string;
}

export function parseMarkdownArticle(raw: string, expectedSlug?: string): TechnicalArticle {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    throw new Error(`Invalid frontmatter block${expectedSlug ? ` in ${expectedSlug}` : ""}`);
  }

  const [, header, body] = match;
  const parsedMap: Record<string, string | string[]> = {};

  for (const line of header.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) continue;
    const key = trimmed.slice(0, colonIdx).trim();
    const rawVal = trimmed.slice(colonIdx + 1).trim();

    if (rawVal.startsWith("[") && rawVal.endsWith("]")) {
      parsedMap[key] = rawVal
        .slice(1, -1)
        .split(",")
        .map((v) => v.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      parsedMap[key] = rawVal.replace(/^["']|["']$/g, "");
    }
  }

  const meta = frontmatterSchema.parse(parsedMap);
  if (expectedSlug && meta.slug !== expectedSlug) {
    throw new Error(`Slug mismatch: expected ${expectedSlug}, found ${meta.slug}`);
  }

  const content = body.trim();
  return {
    ...meta,
    readingTimeMinutes: calculateReadingTime(content),
    content,
  };
}

export function getAllArticles(): TechnicalArticleMeta[] {
  if (!fs.existsSync(WRITING_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(WRITING_DIR)
    .filter((file) => file.endsWith(".md"));

  const articles = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(WRITING_DIR, file), "utf8");
    const parsed = parseMarkdownArticle(raw, slug);
    return {
      slug: parsed.slug,
      title: parsed.title,
      summary: parsed.summary,
      publishedAt: parsed.publishedAt,
      category: parsed.category,
      attributionScope: parsed.attributionScope,
      tags: parsed.tags,
      readingTimeMinutes: parsed.readingTimeMinutes,
    };
  });

  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getArticleBySlug(slug: string): TechnicalArticle | null {
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return null;
  }
  const filePath = path.join(WRITING_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const raw = fs.readFileSync(filePath, "utf8");
  return parseMarkdownArticle(raw, slug);
}
