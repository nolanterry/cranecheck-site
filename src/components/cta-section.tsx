import Link from "next/link";

export function CTASection() {
  return (
    <section className="bg-tint border-y-[1.5px] border-ink">
      <div className="max-w-[860px] mx-auto px-4 md:px-6 py-12">
        <h2 className="text-[1.6rem] md:text-[2rem] leading-tight">A printable crane inspection checklist</h2>
        <p className="mt-3 text-[1.08rem] leading-snug text-ink">
          Each shift, monthly and annual, with the rule&apos;s paragraph numbers. Free, no email needed.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/checklist" className="btn-main">
            Get the free checklist
          </Link>
          <Link href="/#early-access" className="btn-quiet">
            Join the early access list
          </Link>
        </div>
      </div>
    </section>
  );
}
