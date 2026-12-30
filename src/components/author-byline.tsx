import Link from "next/link";
import { getAuthorBySlug } from "@/lib/authors";

/**
 * Byline for a guide. The name comes from the author list, not from the post,
 * so every post shows the same plain name. `name` and `role` are accepted for
 * the existing post markup but not displayed.
 */
export function AuthorByline({ slug }: { name?: string; slug: string; role?: string }) {
  const author = getAuthorBySlug(slug);
  const name = author?.name ?? "CraneCheck";
  return (
    <p className="byline text-[0.95rem] text-ink-muted">
      By{" "}
      <Link href={`/blog/authors/${author?.slug ?? "cranecheck-team"}`} className="text-ink underline underline-offset-4 font-medium">
        {name}
      </Link>
    </p>
  );
}
