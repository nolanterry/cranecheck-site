import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist on cranecheck.co.",
};

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/checklist", label: "Free crane inspection checklist" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Guides" },
];

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="max-w-[1200px] mx-auto px-4 md:px-6 pt-12 pb-20 grid gap-10 md:grid-cols-[1fr_1fr]">
        <div>
          <p className="tnum text-ink-muted font-semibold">Error 404</p>
          <h1 className="mt-2 text-[2.4rem] md:text-[3rem] leading-[1.03]" style={{ fontStretch: "80%", fontWeight: 800 }}>
            Page not found
          </h1>
          <p className="mt-4 text-[1.1rem] leading-snug max-w-[28rem]">
            There&apos;s no page at this address. It may have moved, or the link may be wrong.
          </p>
        </div>
        <nav aria-label="Pages" className="md:pt-8">
          <ul className="border-t-[1.5px] border-ink">
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-rule">
                <Link href={l.href} className="flex items-center min-h-[52px] text-[1.1rem] font-medium hover:underline underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
    </>
  );
}
