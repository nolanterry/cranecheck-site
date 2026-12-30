import Link from "next/link";
import { Logo } from "@/components/logo";

const SITE_LINKS = [
  { label: "Free checklist", href: "/checklist" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Guides", href: "/blog" },
  { label: "How your records are handled", href: "/security" },
  { label: "Contact", href: "/contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of service", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
];

export function Footer() {
  return (
    <footer className="no-print on-blue bg-ink text-white" role="contentinfo">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 pt-12 pb-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_0.8fr]">
          <div className="max-w-md">
            <Logo className="text-white" />
            <p className="mt-4 text-[0.98rem] leading-relaxed text-[#dbe5f0]">
              CraneCheck is for recording crane inspections. Your competent or qualified person does the
              inspection and makes every call.
            </p>
          </div>

          <nav aria-label="Site">
            <h2 className="text-[0.95rem] mb-2 text-white">Site</h2>
            <ul className="border-t border-white/30">
              {SITE_LINKS.map((link) => (
                <li key={link.href} className="border-b border-white/30">
                  <Link href={link.href} className="flex items-center min-h-[44px] text-[#e6edf5] hover:text-white hover:underline underline-offset-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h2 className="text-[0.95rem] mb-2 text-white">Legal</h2>
            <ul className="border-t border-white/30">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href} className="border-b border-white/30">
                  <Link href={link.href} className="flex items-center min-h-[44px] text-[#e6edf5] hover:text-white hover:underline underline-offset-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 pt-5 border-t border-white/30 flex flex-col md:flex-row md:justify-between md:items-center gap-2 text-[0.9rem] text-[#c9d6e5]">
          <p className="tnum">&copy; {new Date().getFullYear()} CraneCheck</p>
          <p>
            Set in Archivo,{" "}
            <a href="/fonts/archivo/OFL.txt" className="underline underline-offset-4 hover:text-white inline-flex items-center min-h-[44px]">
              SIL Open Font License
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
