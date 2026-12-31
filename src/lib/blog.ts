import fs from "node:fs";
import path from "node:path";
import { markdownToHtml } from "./markdown";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface Post {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
  html: string;
}

// Supports simple `key: value` front matter between `---` lines
function parse(slug: string, raw: string): Post {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`content/blog/${slug}.md is missing front matter`);

  const [, head, body] = match;
  const meta: Record<string, string> = {};
  for (const line of head.split(/\r?\n/)) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    meta[line.slice(0, colon).trim()] = line.slice(colon + 1).trim().replace(/^(["'])(.*)\1$/, "$2");
  }

  return {
    slug,
    title: meta.title || slug,
    date: meta.date || "",
    summary: meta.summary || "",
    tags: (meta.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
    draft: meta.draft === "true",
    readingMinutes: Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200)),
    html: markdownToHtml(body),
  };
}

/** Newest first. Drafts are visible in `npm run dev` only. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => parse(file.replace(/\.md$/, ""), fs.readFileSync(path.join(BLOG_DIR, file), "utf8")))
    .filter((post) => !post.draft || process.env.NODE_ENV !== "production")
    .sort((a, b) => b.date.localeCompare(a.date));
}
