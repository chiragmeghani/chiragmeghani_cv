import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts } from "@/lib/blog";
import { formatDate } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

// A static export needs at least one published post
export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="container-page max-w-3xl py-16">
      <Link href="/blog" className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
        ← All articles
      </Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{post.title}</h1>
      <p className="muted mt-3 text-sm">
        {formatDate(post.date)} · {post.readingMinutes} min read{post.draft && " · Draft"}
      </p>
      {/* Markdown comes only from files committed to this repository */}
      <div className="prose-post mt-8" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
