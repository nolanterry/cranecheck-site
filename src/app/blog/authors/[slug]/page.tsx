import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AUTHORS, getAuthorBySlug } from "@/lib/authors";
import { getPostsByAuthor } from "@/lib/blog-posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return AUTHORS.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) return {};
  return {
    title: `Guides by ${author.name}`,
    description: author.bio,
    alternates: { canonical: `/blog/authors/${author.slug}` },
  };
}

export default async function AuthorDetailPage({ params }: Props) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) notFound();

  const posts = getPostsByAuthor(author.slug);

  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": author.slug === "cranecheck-team" ? "Organization" : "Person",
      name: author.name,
      url: `https://cranecheck.co/blog/authors/${author.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }} />
      <Header />
      <main id="main-content" className="max-w-[860px] mx-auto px-4 md:px-6 pt-10 pb-16">
        <p className="text-ink-muted">
          <Link href="/blog" className="link inline-flex items-center min-h-[44px]">
            Guides
          </Link>{" "}
          / Authors
        </p>
        <h1 className="mt-3 text-[2.2rem] md:text-[2.6rem] leading-[1.05]" style={{ fontStretch: "80%", fontWeight: 800 }}>
          Guides by {author.name}
        </h1>
        <p className="mt-3 text-[1.08rem]">{author.bio}</p>
        <h2 className="mt-10 text-[1.3rem]">
          <span className="tnum">{posts.length}</span> guides
        </h2>
        <ul className="mt-3 border-t-[1.5px] border-ink">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-rule">
              <Link href={`/blog/${post.slug}`} className="block py-3 leading-snug font-medium hover:underline underline-offset-4">
                {post.title}
              </Link>
              <span className="block pb-3 -mt-1 text-[0.9rem] text-ink-muted tnum">{post.date}</span>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
