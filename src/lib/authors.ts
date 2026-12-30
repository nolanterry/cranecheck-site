export interface Author {
  slug: string;
  name: string;
  bio: string;
}

export const AUTHORS: Author[] = [
  {
    slug: "nolan-terry",
    name: "Nolan Terry",
    bio: "Guides written by Nolan Terry of CraneCheck.",
  },
  {
    slug: "cranecheck-team",
    name: "CraneCheck",
    bio: "Guides published by CraneCheck without a named author.",
  },
];

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find((a) => a.slug === slug);
}
