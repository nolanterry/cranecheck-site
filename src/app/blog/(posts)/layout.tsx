/** Shared wrapper for every guide. Article styling lives under .post-page in globals.css. */
export default function PostLayout({ children }: { children: React.ReactNode }) {
  return <div className="post-page">{children}</div>;
}
