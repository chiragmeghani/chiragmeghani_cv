import Link from "next/link";
import type { Post } from "@/lib/blog";
import { formatDate } from "@/lib/format";
import { Tags } from "./Section";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="card">
      <p className="muted text-sm">
        {formatDate(post.date)} · {post.readingMinutes} min read{post.draft && " · Draft"}
      </p>
      <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
        <Link href={`/blog/${post.slug}`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {post.title}
        </Link>
      </h3>
      <p className="muted mb-4 mt-2">{post.summary}</p>
      <Tags items={post.tags} />
    </article>
  );
}
