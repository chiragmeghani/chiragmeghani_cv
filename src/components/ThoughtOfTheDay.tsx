"use client";

import { useEffect, useState } from "react";
import thoughts from "../../content/thoughts.json";

export interface Thought {
  text: string;
  author?: string;
  /** YYYY-MM-DD. A thought dated today is featured for that day. */
  date?: string;
}

const all: Thought[] = thoughts;

export function ThoughtOfTheDay() {
  const [thought, setThought] = useState<Thought | null>(null);

  // Picked in the browser: the site is static, so "today" is unknown at build time
  useEffect(() => {
    const now = new Date();
    const dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
    const today = new Date(dayNumber * 86_400_000).toISOString().slice(0, 10);
    setThought(all.find((t) => t.date === today) ?? all[dayNumber % all.length] ?? null);
  }, []);

  return (
    <figure className="card min-h-32 border-l-4 border-l-indigo-500">
      {thought && (
        <>
          <blockquote className="text-lg font-medium text-slate-900 dark:text-white">“{thought.text}”</blockquote>
          {thought.author && <figcaption className="muted mt-3 text-sm">— {thought.author}</figcaption>}
        </>
      )}
    </figure>
  );
}
