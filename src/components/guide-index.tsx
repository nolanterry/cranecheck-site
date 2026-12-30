"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export interface GuideRow {
  slug: string;
  title: string;
  date: string;
  group: string;
}

export function GuideIndex({ groups, rows }: { groups: { id: string; label: string }[]; rows: GuideRow[] }) {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const shown = useMemo(() => (q ? rows.filter((r) => r.title.toLowerCase().includes(q)) : rows), [rows, q]);

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-[1fr_20rem] md:items-end border-b-[1.5px] border-ink pb-5">
        <nav aria-label="Guide groups">
          <ul className="flex flex-wrap gap-x-5">
            {groups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="inline-flex items-center min-h-[44px] font-medium underline underline-offset-4">
                  {g.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <label htmlFor="guide-filter" className="field-label">
            Filter by title
          </label>
          <input
            id="guide-filter"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="field-input"
            autoComplete="off"
          />
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {q ? `${shown.length} guides match` : ""}
      </p>

      {groups.map((g) => {
        const list = shown.filter((r) => r.group === g.id);
        if (list.length === 0) return null;
        return (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="pt-10 scroll-mt-4">
            <h2 id={`${g.id}-h`} className="text-[1.5rem] md:text-[1.7rem] flex items-baseline gap-3">
              {g.label}
              <span className="text-[1rem] font-normal text-ink-muted tnum">{list.length}</span>
            </h2>
            <ul className="mt-3 border-t-[1.5px] border-ink lg:columns-2 lg:gap-12">
              {list.map((r) => (
                <li key={r.slug} className="break-inside-avoid border-b border-rule">
                  <Link href={`/blog/${r.slug}`} className="group flex justify-between gap-4 py-2.5 min-h-[44px]">
                    <span className="leading-snug font-medium group-hover:underline underline-offset-4">{r.title}</span>
                    <span className="shrink-0 text-[0.88rem] text-ink-muted tnum pt-0.5">{r.date}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {shown.length === 0 && <p className="pt-10">No guide titles match &ldquo;{query}&rdquo;.</p>}
    </div>
  );
}
