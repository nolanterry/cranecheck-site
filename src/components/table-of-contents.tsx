"use client";

import { useEffect, useState } from "react";
import { GuideNote } from "@/components/guide-note";

interface TocItem {
  id: string;
  text: string;
}

/**
 * Rendered at the top of every guide: the shared note, then a list of the
 * article's sections built from its h2 headings.
 */
export function TableOfContents() {
  const [items, setItems] = useState<TocItem[]>([]);

  useEffect(() => {
    const article = document.querySelector("main article") || document.querySelector("main");
    if (!article) return;
    const found: TocItem[] = [];
    article.querySelectorAll("h2").forEach((heading, index) => {
      if (heading.closest("[data-toc-skip]")) return;
      const text = heading.textContent?.trim() || "";
      if (!text) return;
      const id =
        heading.id ||
        text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") ||
        `section-${index}`;
      if (!heading.id) heading.id = id;
      found.push({ id, text });
    });
    setItems(found);

    // Wide tables scroll sideways; make that region reachable by keyboard.
    article.querySelectorAll("table").forEach((table) => {
      const wrap = table.parentElement;
      if (wrap && wrap !== article && wrap.scrollWidth > wrap.clientWidth && !wrap.hasAttribute("tabindex")) {
        wrap.setAttribute("tabindex", "0");
        wrap.setAttribute("role", "region");
        wrap.setAttribute("aria-label", "Table, scrolls sideways");
      }
    });
  }, []);

  return (
    <div className="not-prose mb-8">
      <GuideNote />
      {items.length >= 3 && (
        <nav aria-label="In this guide" className="guide-toc mt-6 border-t-[1.5px] border-ink pt-3">
          <p className="font-semibold text-ink">In this guide</p>
          <ol className="mt-2 grid gap-0.5 list-decimal pl-6 text-[0.98rem] marker:text-ink-muted marker:tnum">
            {items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="inline-block py-2.5 leading-snug text-ink underline-offset-4">
                  {item.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}
