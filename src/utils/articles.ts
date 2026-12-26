import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ArticleCategory, ArticleDetail, ArticleFrontmatter, ArticleSummary } from "@/types";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInlineMarkdown(text: string): string {
  let out = escapeHtml(text);
  // Links: [label](url) - allow only http(s), mailto, or relative paths
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label: string, url: string) => {
    const trimmed = url.trim();
    const isSafe =
      trimmed.startsWith("https://") ||
      trimmed.startsWith("http://") ||
      trimmed.startsWith("mailto:") ||
      trimmed.startsWith("/");
    if (!isSafe) return label;
    const external = trimmed.startsWith("http");
    return `<a href="${trimmed}"${
      external ? ' target="_blank" rel="noopener noreferrer"' : ""
    }>${label}</a>`;
  });
  // Bold
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // Italic
  out = out.replace(/(^|\s)\*([^*\n]+)\*/g, "$1<em>$2</em>");
  return out;
}

/**
 * Lightweight, safe Markdown-to-HTML converter tailored for static local blog articles.
 * Supports headings, paragraphs, blockquotes, unordered/ordered lists, bold, italic, and safe links.
 */
export function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(`<h3>${renderInlineMarkdown(line.slice(4))}</h3>`);
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(`<h2>${renderInlineMarkdown(line.slice(3))}</h2>`);
      i++;
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(`<h2>${renderInlineMarkdown(line.slice(2))}</h2>`);
      i++;
      continue;
    }

    if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(`<blockquote>${renderInlineMarkdown(quoteLines.join(" "))}</blockquote>`);
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInlineMarkdown(lines[i].trim().replace(/^[-*]\s+/, ""))}</li>`);
        i++;
      }
      blocks.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInlineMarkdown(lines[i].trim().replace(/^\d+\.\s+/, ""))}</li>`);
        i++;
      }
      blocks.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("> ") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push(`<p>${renderInlineMarkdown(paraLines.join(" "))}</p>`);
    }
  }

  return blocks.join("\n");
}

function getArticleFiles(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((file) => /\.(md|mdx)$/.test(file) && file.toLowerCase() !== "readme.md");
}

function parseArticleFrontmatter(data: Record<string, unknown>, slug: string): ArticleFrontmatter {
  return {
    title: typeof data.title === "string" ? data.title : slug,
    excerpt: typeof data.excerpt === "string" ? data.excerpt : "",
    category: (typeof data.category === "string"
      ? data.category
      : "التعريف بالحجامة") as ArticleCategory,
    publishedAt: typeof data.publishedAt === "string" ? data.publishedAt : "2026-01-01",
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : undefined,
    readingTimeMinutes:
      typeof data.readingTimeMinutes === "number" ? data.readingTimeMinutes : 3,
    author: typeof data.author === "string" ? data.author : "فريق مركز نافذ للحجامة",
    coverImage: typeof data.coverImage === "string" ? data.coverImage : undefined,
    coverAlt: typeof data.coverAlt === "string" ? data.coverAlt : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    reviewStatus:
      data.reviewStatus === "approved" ? "approved" : "template-pending-review",
    featured: Boolean(data.featured),
  };
}

export function getAllArticles(): ArticleSummary[] {
  const files = getArticleFiles();
  const articles = files.map((filename) => {
    const slug = filename.replace(/\.(md|mdx)$/, "");
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, filename), "utf8");
    const { data } = matter(raw);
    return {
      slug,
      ...parseArticleFrontmatter(data, slug),
    };
  });

  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getArticleBySlug(slug: string): ArticleDetail | null {
  const mdPath = path.join(ARTICLES_DIR, `${slug}.md`);
  const mdxPath = path.join(ARTICLES_DIR, `${slug}.mdx`);
  const filePath = fs.existsSync(mdPath) ? mdPath : fs.existsSync(mdxPath) ? mdxPath : null;
  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    ...parseArticleFrontmatter(data, slug),
    content,
    htmlContent: markdownToHtml(content),
  };
}

export function getRelatedArticles(currentSlug: string, category: ArticleCategory, limit = 3): ArticleSummary[] {
  const all = getAllArticles().filter((a) => a.slug !== currentSlug);
  const sameCategory = all.filter((a) => a.category === category);
  const others = all.filter((a) => a.category !== category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAllArticleCategories(): ArticleCategory[] {
  const seen = new Set<ArticleCategory>();
  for (const article of getAllArticles()) {
    seen.add(article.category);
  }
  return Array.from(seen);
}
