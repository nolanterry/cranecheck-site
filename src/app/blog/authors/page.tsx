import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AUTHORS } from "@/lib/authors";
import { getPostsByAuthor } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Guide authors",
  description: "Who wrote the CraneCheck guides.",
  alternates: { canonical: "/blog/authors" },
};

export default function AuthorsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="max-w-[860px] mx-auto px-4 md:px-6 pt-10 pb-16">
        <p className="text-ink-muted">
          <Link href="/blog" className="link inline-flex items-center min-h-[44px]">
            Guides
          </Link>
        </p>
        <h1 className="mt-3 text-[2.2rem] md:text-[2.6rem] leading-[1.05]" style={{ fontStretch: "80%", fontWeight: 800 }}>
          Guide authors
        </h1>
        <ul className="mt-8 border-t-[1.5px] border-ink">
          {AUTHORS.map((author) => (
            <li key={author.slug} className="border-b border-rule py-4">
              <Link href={`/blog/authors/${author.slug}`} className="text-[1.2rem] font-semibold underline underline-offset-4">
                {author.name}
              </Link>
              <p className="mt-1">{author.bio}</p>
              <p className="mt-1 text-ink-muted tnum">{getPostsByAuthor(author.slug).length} guides</p>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
