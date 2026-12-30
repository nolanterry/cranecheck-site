import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getAllTags, TAG_LABELS } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Guides by tag",
  description: "Browse the CraneCheck crane inspection guides by tag.",
  alternates: { canonical: "/blog/tag" },
};

function tagLabel(tag: string) {
  return TAG_LABELS[tag] || tag.charAt(0).toUpperCase() + tag.slice(1).replace(/-/g, " ");
}

export default function TagIndexPage() {
  const tags = [...getAllTags()].sort((a, b) => tagLabel(a.tag).localeCompare(tagLabel(b.tag)));

  return (
    <>
      <Header />
      <main id="main-content" className="max-w-[1200px] mx-auto px-4 md:px-6 pt-10 pb-16">
        <p className="text-ink-muted">
          <Link href="/blog" className="link inline-flex items-center min-h-[44px]">
            Guides
          </Link>
        </p>
        <h1 className="mt-3 text-[2.2rem] md:text-[2.6rem] leading-[1.05]" style={{ fontStretch: "80%", fontWeight: 800 }}>
          Guides by tag
        </h1>
        <ul className="mt-8 border-t-[1.5px] border-ink sm:columns-2 lg:columns-3 sm:gap-10">
          {tags.map(({ tag, count }) => (
            <li key={tag} className="break-inside-avoid border-b border-rule">
              <Link href={`/blog/tag/${tag}`} className="flex justify-between gap-4 py-2.5 min-h-[44px] hover:underline underline-offset-4">
                <span className="font-medium">{tagLabel(tag)}</span>
                <span className="text-ink-muted tnum">{count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
