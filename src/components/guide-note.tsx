import Link from "next/link";
import { GUIDE_NOTE } from "@/lib/cfr";

export function GuideNote({ className = "" }: { className?: string }) {
  return (
    <aside aria-label="Note" className={`not-prose border-l-[3px] border-ink bg-tint px-4 py-3 text-[0.95rem] leading-snug text-ink ${className}`}>
      {GUIDE_NOTE}
    </aside>
  );
}

/** One calm link to the printable checklist; used at the end of every guide. */
export function ChecklistLink({ className = "" }: { className?: string }) {
  return (
    <p className={`not-prose text-[1rem] ${className}`}>
      <Link href="/checklist" className="link font-semibold">
        Printable crane inspection checklist: each shift, monthly and annual
      </Link>
      <span className="text-ink-muted"> · free, no email needed</span>
    </p>
  );
}
