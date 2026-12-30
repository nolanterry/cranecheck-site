import Link from "next/link";
import { POSTS } from "@/lib/blog-posts";
import { ChecklistLink, GuideNote } from "@/components/guide-note";

/** Words too common in guide titles to say anything about the topic. */
const COMMON = new Set(["crane", "cranes", "inspection", "inspections", "the", "and", "for", "what", "how", "you", "your", "guide", "complete", "requirements", "osha", "with", "vs"]);

function titleWords(title: string) {
  return new Set(
    title
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 2 && !COMMON.has(w)),
  );
}

/**
 * Shared title words count 3 points each, shared tags 2 each, the same category 1;
 * ties go to the title order.
 */
function related(slug: string, count: number) {
  const current = POSTS.find((p) => p.slug === slug);
  if (!current) return [];
  const words = titleWords(current.title);
  return POSTS.filter((p) => p.slug !== slug)
    .map((p) => ({
      post: p,
      score:
        [...titleWords(p.title)].filter((w) => words.has(w)).length * 3 +
        p.tags.filter((t) => current.tags.includes(t)).length * 2 +
        (p.category === current.category ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || a.post.title.localeCompare(b.post.title))
    .slice(0, count)
    .map((r) => r.post);
}

/** Rendered after every guide: the shared note, the checklist link and three related guides. */
export function RelatedPosts({ currentSlug }: { currentSlug: string }) {
  const posts = related(currentSlug, 3);

  return (
    <section data-toc-skip className="not-prose max-w-[42rem] mx-auto px-4 pt-4 pb-14 text-ink">
      <GuideNote />
      <ChecklistLink className="mt-6" />
      {posts.length > 0 && (
        <nav aria-labelledby="related-heading" className="mt-10">
          <h2 id="related-heading" className="text-[1.3rem]">
            Related guides
          </h2>
          <ul className="mt-3 border-t-[1.5px] border-ink">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-rule">
                <Link href={`/blog/${post.slug}`} className="block py-3 leading-snug font-medium hover:underline underline-offset-4">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </section>
  );
}
