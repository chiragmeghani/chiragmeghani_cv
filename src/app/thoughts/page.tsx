import type { Metadata } from "next";
import { ThoughtOfTheDay, type Thought } from "@/components/ThoughtOfTheDay";
import { formatDate } from "@/lib/format";
import thoughts from "../../../content/thoughts.json";

export const metadata: Metadata = { title: "Thoughts of the day", description: "Short ideas on software engineering." };

export default function ThoughtsPage() {
  const all: Thought[] = thoughts;

  return (
    <div className="container-page max-w-3xl py-16">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Thoughts of the day</h1>
      <p className="muted mb-8 mt-2">Short ideas on software engineering.</p>
      <ThoughtOfTheDay />
      <h2 className="mb-4 mt-12 text-xl font-semibold text-slate-900 dark:text-white">All thoughts</h2>
      <ul className="space-y-4">
        {all.map((thought) => (
          <li key={thought.text} className="card">
            <p className="text-slate-900 dark:text-white">“{thought.text}”</p>
            <p className="muted mt-2 text-sm">
              {[thought.author && `— ${thought.author}`, thought.date && formatDate(thought.date)].filter(Boolean).join(" · ")}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
