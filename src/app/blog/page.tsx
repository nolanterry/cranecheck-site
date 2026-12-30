import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { GuideNote } from "@/components/guide-note";
import { GuideIndex, type GuideRow } from "@/components/guide-index";
import { POSTS } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Guides",
  description: "Crane inspection guides from CraneCheck, grouped by topic. For information only; not legal, safety or engineering advice.",
  alternates: { canonical: "/blog" },
};

/** Index groups, built from each post's existing category. */
const GROUPS: { id: string; label: string; categories: string[] }[] = [
  {
    id: "inspections",
    label: "Inspections and checklists",
    categories: ["Inspection", "Checklists", "Templates", "Maintenance", "Equipment", "Engineering"],
  },
  { id: "rules", label: "Rules, records and certification", categories: ["Compliance", "Regulations", "Certification"] },
  { id: "site-work", label: "Site work and lifting", categories: ["Safety", "Operations", "Rigging", "Planning", "Construction"] },
  { id: "industry", label: "Industry and technology", categories: ["Technology", "Industry", "Business"] },
];

function groupOf(category: string) {
  return GROUPS.find((g) => g.categories.includes(category))?.id ?? "industry";
}

export default function BlogPage() {
  const rows: GuideRow[] = [...POSTS]
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.title.localeCompare(b.title))
    .map((p) => ({ slug: p.slug, title: p.title, date: p.date, group: groupOf(p.category) }));

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://cranecheck.co" },
      { "@type": "ListItem", position: 2, name: "Guides", item: "https://cranecheck.co/blog" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header />
      <main id="main-content" className="max-w-[1200px] mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-16">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end mb-8">
          <div>
            <h1 className="text-[2.4rem] md:text-[3rem] leading-[1.03]" style={{ fontStretch: "80%", fontWeight: 800 }}>
              Guides
            </h1>
            <p className="mt-3 text-[1.1rem] leading-snug">
              <span className="tnum">{rows.length}</span> guides on crane inspections and records, newest first in each
              group.{" "}
              <Link href="/blog/tag" className="link">
                Browse by tag
              </Link>
              .
            </p>
          </div>
          <GuideNote />
        </div>
        <GuideIndex groups={GROUPS.map(({ id, label }) => ({ id, label }))} rows={rows} />
      </main>
      <Footer />
    </>
  );
}
