import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getAllTags, getPostsByTag, TAG_LABELS } from "@/lib/blog-posts";

type Props = { params: Promise<{ tag: string }> };

function tagLabel(tag: string) {
  return TAG_LABELS[tag] || tag.charAt(0).toUpperCase() + tag.slice(1).replace(/-/g, " ");
}

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const posts = getPostsByTag(tag);
  return {
    title: `${tagLabel(tag)} guides`,
    description: `${posts.length} CraneCheck guide${posts.length !== 1 ? "s" : ""} tagged ${tagLabel(tag).toLowerCase()}.`,
    alternates: { canonical: `/blog/tag/${tag}` },
  };
}

export default async function TagArchivePage({ params }: Props) {
  const { tag } = await params;
  const posts = getPostsByTag(tag);
  if (posts.length === 0) notFound();

  return (
    <>
      <Header />
      <main id="main-content" className="max-w-[860px] mx-auto px-4 md:px-6 pt-10 pb-16">
        <p className="text-ink-muted">
          <Link href="/blog" className="link inline-flex items-center min-h-[44px]">
            Guides
          </Link>{" "}
          /{" "}
          <Link href="/blog/tag" className="link inline-flex items-center min-h-[44px]">
            Tags
          </Link>
        </p>
        <h1 className="mt-3 text-[2.2rem] md:text-[2.6rem] leading-[1.05]" style={{ fontStretch: "80%", fontWeight: 800 }}>
          {tagLabel(tag)}
        </h1>
        <p className="mt-2 text-ink-muted tnum">
          {posts.length} guide{posts.length !== 1 ? "s" : ""}
        </p>
        <ul className="mt-6 border-t-[1.5px] border-ink">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-rule py-3">
              <Link href={`/blog/${post.slug}`} className="font-semibold leading-snug underline-offset-4 hover:underline">
                {post.title}
              </Link>
              <p className="mt-1 text-[0.9rem] text-ink-muted tnum">{post.date}</p>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
