import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { GuideNote } from "@/components/guide-note";
import { ChecklistTabs } from "./checklist-tabs";
import { CHECKED_ON, SOURCES } from "@/lib/cfr";

const TITLE = "Crane inspection checklist: each shift, monthly and annual (29 CFR 1926.1412)";
const DESCRIPTION =
  "Free printable crane inspection record checklist for US Letter. Items in the words of 29 CFR 1926.1412 with paragraph numbers, blank result boxes, and name, signature and date lines. No email needed.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/checklist" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/checklist" },
};

export default function ChecklistPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="max-w-[920px] mx-auto px-4 md:px-6 pt-10 pb-16">
        <div className="no-print">
          <h1 className="text-[2.2rem] md:text-[2.8rem] leading-[1.04]" style={{ fontStretch: "80%", fontWeight: 800 }}>
            Crane inspection checklist
          </h1>
          <p className="mt-4 text-[1.1rem] leading-snug max-w-[40rem]">
            Printable sheets for the each-shift, monthly and annual inspections in 29 CFR 1926.1412. Items use the
            regulation&apos;s own words and paragraph numbers. Free, no email needed.
          </p>
          <p className="mt-2 text-[0.95rem] text-ink-muted">
            Item text checked {CHECKED_ON} against{" "}
            <a href={SOURCES.s1412} className="link">
              eCFR, 29 CFR 1926.1412
            </a>
            . Prints on US Letter.
          </p>
          <GuideNote className="mt-6 mb-8" />
        </div>
        <ChecklistTabs />
      </main>
      <Footer />
    </>
  );
}
