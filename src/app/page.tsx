import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SampleRecord } from "@/components/record/sample-record";
import { InspectionTabs } from "@/components/record/inspection-tabs";
import { RecordsTable } from "@/components/record/records-table";
import { ChecklistSheet } from "@/components/record/checklist-sheet";
import { EarlyAccessForm } from "@/components/forms/early-access-form";
import { POSTS } from "@/lib/blog-posts";
import { MANUFACTURER_QUOTE } from "@/lib/cfr";

export const metadata = {
  alternates: { canonical: "/" },
};

const DOES = [
  "Gives your people a form for each-shift, monthly and annual inspections.",
  "Keeps dated entries by crane.",
  "Shows open deficiencies until someone marks them resolved.",
  "Exports a PDF of the records.",
];

const DOESNT = [
  "Inspect a crane.",
  "Decide whether a crane is safe to use. Your competent or qualified person makes that call.",
  "Make a company compliant.",
  "Physically lock out equipment.",
  "Replace the manufacturer's manual or your qualified person.",
];

const GUIDE_SLUGS = [
  "29-cfr-1926-1412-explained",
  "crane-inspection-record-retention",
  "annual-crane-inspection-requirements",
  "crane-inspection-report-template",
];

export default function Home() {
  const guides = GUIDE_SLUGS.map((slug) => POSTS.find((p) => p.slug === slug)).filter(Boolean);

  return (
    <>
      <Header />
      <main id="main-content">
        {/* Hero: statement left, the sample record right and running past the first screen */}
        <section className="max-w-[1200px] mx-auto px-4 md:px-6 pt-10 md:pt-14 lg:pt-16 grid gap-10 lg:gap-14 lg:grid-cols-[0.82fr_1.18fr] items-start">
          <div className="lg:pt-6 lg:sticky lg:top-6">
            <h1 className="text-[2.6rem] sm:text-[3.2rem] lg:text-[3.6rem] leading-[1.02]" style={{ fontStretch: "80%", fontWeight: 800 }}>
              Crane inspection records, kept in order.
            </h1>
            <p className="mt-5 text-[1.2rem] leading-snug max-w-[30rem]">
              CraneCheck is for recording crane inspections. Your competent or qualified person does the inspection and
              makes every call.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/checklist" className="btn-main">
                Get the free checklist
              </Link>
              <a href="#early-access" className="btn-quiet">
                Join the early access list
              </a>
            </div>
            <p className="mt-4 text-[0.95rem] text-ink-muted max-w-[28rem]">
              The checklist is free and needs no email. Sign-ups for CraneCheck aren&apos;t open yet.
            </p>
          </div>
          <div className="lg:mb-[-1px]">
            <SampleRecord />
          </div>
        </section>

        {/* How it works: the form as a working piece */}
        <section id="how-it-works" aria-labelledby="how-heading" className="mt-16 md:mt-20 bg-tint border-y border-rule scroll-mt-4">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-12 md:py-16">
            <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr] lg:items-end mb-8">
              <h2 id="how-heading" className="text-[2rem] md:text-[2.4rem] leading-[1.05]">
                One form for each inspection
              </h2>
              <p className="text-[1.08rem] leading-snug max-w-[36rem]">
                29 CFR 1926.1412 sets three routine inspections for cranes in construction. Pick one to see who inspects,
                what the rule asks you to write down and how long to keep it.
              </p>
            </div>
            <InspectionTabs />
          </div>
        </section>

        {/* Does and doesn't */}
        <section aria-labelledby="scope-heading" className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-20">
          <h2 id="scope-heading" className="text-[2.1rem] md:text-[2.8rem] leading-[1.03] max-w-[40rem]">
            What CraneCheck does, and what it doesn&apos;t
          </h2>
          <div className="mt-8 grid md:grid-cols-2 border-t-[3px] border-ink">
            <div className="py-6 md:pr-10 md:border-r-[1.5px] border-ink">
              <h3 className="text-[1.35rem]">It does</h3>
              <ul className="mt-3">
                {DOES.map((d) => (
                  <li key={d} className="py-3 border-b border-rule text-[1.12rem] leading-snug">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="py-6 md:pl-10 max-md:border-t-[1.5px] border-ink">
              <h3 className="text-[1.35rem]">It doesn&apos;t</h3>
              <ul className="mt-3">
                {DOESNT.map((d) => (
                  <li key={d} className="py-3 border-b border-rule text-[1.12rem] leading-snug">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Record-keeping table */}
        <section aria-labelledby="records-heading" className="border-t-[1.5px] border-ink">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-16 grid gap-8 lg:grid-cols-[0.62fr_1.38fr]">
            <div>
              <h2 id="records-heading" className="text-[1.75rem] md:text-[2rem] leading-[1.08]">
                What the federal rules ask you to keep
              </h2>
              <p className="mt-4 leading-snug">
                State rules and manufacturer requirements may ask for more. Under 1926.1412(j), manufacturer inspection
                procedures that are more comprehensive or more frequent must be followed:
              </p>
              <blockquote className="mt-3 border-l-[3px] border-ink pl-3 text-[0.95rem] leading-snug text-ink-muted">
                &ldquo;{MANUFACTURER_QUOTE}&rdquo;
              </blockquote>
            </div>
            <RecordsTable />
          </div>
        </section>

        {/* Free checklist */}
        <section aria-labelledby="checklist-heading" className="bg-tint border-y border-rule">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-16 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] items-start">
            <div className="order-2 lg:order-1" aria-hidden="true">
              <div className="pointer-events-none select-none">
                <ChecklistSheet kind="monthly" preview />
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:pt-4">
              <h2 id="checklist-heading" className="text-[1.9rem] md:text-[2.3rem] leading-[1.05]">
                The free checklist
              </h2>
              <p className="mt-4 text-[1.08rem] leading-snug">
                Three printable sheets for US Letter: each shift, monthly and annual. Every item is in the regulation&apos;s
                own words with its paragraph number, blank result boxes, and lines for name, signature and date.
              </p>
              <p className="mt-3 text-ink-muted">No email needed. Open it and print.</p>
              <Link href="/checklist" className="btn-main mt-6">
                Get the free checklist
              </Link>
            </div>
          </div>
        </section>

        {/* Price */}
        <section aria-labelledby="price-heading" className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-16">
          <div className="border-[1.5px] border-ink grid md:grid-cols-[auto_1fr_auto] md:items-center">
            <h2 id="price-heading" className="sr-only">
              Price
            </h2>
            <p className="px-5 md:px-8 py-6 md:border-r-[1.5px] border-ink max-md:border-b">
              <span className="tnum block text-[3.4rem] leading-none" style={{ fontStretch: "78%", fontWeight: 800 }}>
                $79
              </span>
              <span className="block mt-1 font-semibold">a month for up to 5 cranes</span>
            </p>
            <p className="px-5 md:px-8 py-5 text-[1.08rem] leading-snug">
              Sign-ups aren&apos;t open yet. When they open, this is the price for up to 5 cranes.
            </p>
            <p className="px-5 md:px-8 pb-6 md:py-5">
              <Link href="/pricing" className="link font-semibold inline-flex items-center min-h-[44px]">
                Pricing details
              </Link>
            </p>
          </div>
        </section>

        {/* Early access and guides */}
        <section className="border-t-[1.5px] border-ink">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-16 grid gap-12 lg:grid-cols-[1fr_1fr]">
            <div id="early-access" className="scroll-mt-4 max-w-[30rem]">
              <h2 id="early-access-heading" className="text-[1.75rem] md:text-[2rem] leading-[1.08]">
                Join the early access list
              </h2>
              <p className="mt-3 leading-snug">
                Work email and the number of cranes you run. This form isn&apos;t connected yet, so for now nothing you
                type is sent or stored.
              </p>
              <div className="mt-6">
                <EarlyAccessForm />
              </div>
            </div>
            <div>
              <h2 className="text-[1.4rem]">Guides</h2>
              <ul className="mt-3 border-t-[1.5px] border-ink">
                {guides.map((g) => (
                  <li key={g!.slug} className="border-b border-rule">
                    <Link href={`/blog/${g!.slug}`} className="block py-3 min-h-[44px] hover:underline underline-offset-4 leading-snug font-medium">
                      {g!.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                <Link href="/blog" className="link inline-flex items-center min-h-[44px]">
                  All guides
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
