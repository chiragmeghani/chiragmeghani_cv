import type { Metadata } from "next";
import { PostCard } from "@/components/PostCard";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = { title: "Blog", description: "Articles on architecture, cloud and engineering leadership." };

export default function BlogPage() {
  return (
    <div className="container-page max-w-3xl py-16">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Blog</h1>
      <p className="muted mt-2">Articles on architecture, cloud and engineering leadership.</p>
      <div className="mt-8 space-y-4">
        {getPosts().map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
