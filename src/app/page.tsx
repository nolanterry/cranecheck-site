import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SampleRecord } from "@/components/record/sample-record";
import { RecordsTable } from "@/components/record/records-table";
import { ChecklistThumb } from "@/components/record/checklist-thumb";
import { EarlyAccessForm } from "@/components/forms/early-access-form";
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

/** Home page link text only; each post keeps its own title. */
const GUIDES = [
  { slug: "29-cfr-1926-1412-explained", label: "What the crane inspection rule, 29 CFR 1926.1412, says" },
  { slug: "crane-inspection-record-retention", label: "How long to keep crane inspection records" },
  { slug: "annual-crane-inspection-requirements", label: "What OSHA and ANSI B30 ask for in an annual inspection" },
  { slug: "crane-inspection-report-template", label: "What a crane inspection report should include" },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        {/* Hero: statement left, the sample record right */}
        <section className="max-w-[1200px] mx-auto px-4 md:px-6 pt-10 md:pt-14 lg:pt-16 pb-12 md:pb-16 grid gap-10 lg:gap-14 lg:grid-cols-[0.82fr_1.18fr] items-start">
          <div className="lg:pt-6 lg:sticky lg:top-6">
            <p className="mb-4 text-[1.08rem] font-semibold leading-snug">For crane rental, rigging and lifting companies.</p>
            <h1 className="text-[2.6rem] sm:text-[3.2rem] lg:text-[3.6rem] leading-[1.02]" style={{ fontStretch: "80%", fontWeight: 800 }}>
              Crane inspection records, kept in order.
            </h1>
            <p className="mt-5 text-[1.2rem] leading-snug max-w-[30rem]">
              CraneCheck is a web app for logging each-shift, monthly and annual crane inspections. Your competent or
              qualified person does the inspection and makes every call.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/checklist" className="btn-main">
                Get the printable checklist
              </Link>
              <a href="#early-access" className="btn-quiet">
                Join the early access list
              </a>
            </div>
            <p className="mt-4 text-[0.95rem] text-ink-muted max-w-[28rem]">
              The checklist is free and needs no email. Sign-ups for CraneCheck aren&apos;t open yet.
            </p>
          </div>
          <div>
            <SampleRecord />
            <p className="mt-3">
              <Link href="/checklist#monthly" className="link font-semibold text-[1.05rem] inline-flex items-center min-h-[44px]">
                Print this monthly sheet
              </Link>
            </p>
          </div>
        </section>

        {/* Free checklist */}
        <section aria-labelledby="checklist-heading" className="bg-tint border-y border-rule">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 md:py-14 grid gap-8 md:grid-cols-[1fr_minmax(0,400px)] md:items-center">
            <div className="max-w-[34rem]">
              <h2 id="checklist-heading" className="text-[1.9rem] md:text-[2.3rem] leading-[1.05]">
                The free checklist
              </h2>
              <p className="mt-4 text-[1.08rem] leading-snug">
                Printable each-shift, monthly and annual sheets for US Letter, with each item in the regulation&apos;s own
                words. No email needed.
              </p>
              <Link href="/checklist" className="btn-main mt-6">
                Get the printable checklist
              </Link>
            </div>
            <ChecklistThumb />
          </div>
        </section>

        {/* Does and doesn't */}
        <section id="how-it-works" aria-labelledby="scope-heading" className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 md:py-20 scroll-mt-4">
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
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 md:py-16">
            <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 mb-8">
              <h2 id="records-heading" className="text-[1.75rem] md:text-[2.2rem] leading-[1.08]">
                What the federal rules ask you to keep
              </h2>
              <div>
                <p className="leading-snug">
                  State rules and manufacturer requirements may ask for more. Under 1926.1412(j), manufacturer inspection
                  procedures that are more comprehensive or more frequent must be followed:
                </p>
                <blockquote className="mt-3 border-l-[3px] border-ink pl-3 text-[0.95rem] leading-snug text-ink-muted">
                  &ldquo;{MANUFACTURER_QUOTE}&rdquo;
                </blockquote>
              </div>
            </div>
            <RecordsTable />
          </div>
        </section>

        {/* Price and early access, then guides */}
        <section className="border-t-[1.5px] border-ink">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 md:py-16 grid gap-10 lg:grid-cols-[1fr_1fr] items-start">
            <div id="early-access" className="scroll-mt-4 border-[1.5px] border-ink max-w-[34rem]" aria-labelledby="price-access-heading" role="region">
              <div className="px-5 md:px-7 pt-6 pb-5 border-b-[1.5px] border-ink">
                <h2 id="price-access-heading" className="sr-only">
                  Price and early access
                </h2>
                <p>
                  <span className="tnum block text-[3.4rem] leading-none" style={{ fontStretch: "78%", fontWeight: 800 }}>
                    $79
                  </span>
                  <span className="block mt-1 font-semibold">a month for up to 5 cranes</span>
                </p>
                <p className="mt-3 text-[1.08rem] leading-snug">
                  Sign-ups aren&apos;t open yet. This will be the price when they open.
                </p>
                <p className="mt-1">
                  <Link href="/pricing" className="link font-semibold inline-flex items-center min-h-[44px]">
                    Pricing details
                  </Link>
                </p>
              </div>
              <div className="px-5 md:px-7 pt-5 pb-6">
                <h3 id="early-access-heading" className="text-[1.4rem] leading-[1.1]">
                  Join the early access list
                </h3>
                <p className="mt-2 leading-snug">
                  Work email and the number of cranes you run. This form isn&apos;t connected yet, so for now nothing you
                  type is sent or stored.
                </p>
                <div className="mt-5">
                  <EarlyAccessForm />
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-[1.4rem]">Guides</h2>
              <ul className="mt-3 border-t-[1.5px] border-ink">
                {GUIDES.map((g) => (
                  <li key={g.slug} className="border-b border-rule">
                    <Link href={`/blog/${g.slug}`} className="block py-3 min-h-[44px] hover:underline underline-offset-4 leading-snug font-medium">
                      {g.label}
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
