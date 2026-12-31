import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/blog/", "/thoughts/", ...getPosts().map((post) => `/blog/${post.slug}/`)];
  return pages.map((page) => ({ url: `${siteUrl}${page}` }));
}
