import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const DESCRIPTION = "CraneCheck is $79 a month for up to 5 cranes. Sign-ups aren't open yet.";

export const metadata: Metadata = {
  title: "Pricing",
  description: DESCRIPTION,
  alternates: { canonical: "/pricing" },
  openGraph: { title: "Pricing | CraneCheck", description: DESCRIPTION, url: "/pricing" },
};

const INCLUDED = [
  "A form for each-shift, monthly and annual inspections, used in a phone or computer web browser.",
  "A note is required when an item is marked with a deficiency.",
  "Dated entries by crane, with a drawn signature on each entry.",
  "A list of open deficiencies that can be assigned and marked resolved.",
  "PDF export.",
];

const NOT_INCLUDED = [
  "Photos attached to records.",
  "Email, text or push notifications.",
  "Phone apps from an app store. CraneCheck runs in the browser.",
  "Connections to other software, or an API.",
  "Single sign-on.",
  "Records that lock once signed, with dated amendments.",
  "Access-controlled file storage.",
];

const FAQ = [
  {
    q: "When do sign-ups open?",
    a: "There's no date yet.",
  },
  {
    q: "What if we run more than 5 cranes?",
    a: "The plan covers up to 5 cranes. For more, use the contact page and tell us how many you run.",
  },
  {
    q: "Does using CraneCheck meet the inspection rules for us?",
    a: "No. CraneCheck is for recording inspections. Your competent or qualified person does the inspection and makes every call, and you are still responsible for the rules that apply to your equipment, including state rules and the manufacturer's requirements.",
  },
  {
    q: "Is the checklist really free?",
    a: "Yes. Open it, print it and use it. No email needed.",
  },
  {
    q: "Does it work on a phone?",
    a: "Yes, in the phone's web browser. There's no app to install.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />
      <main id="main-content">
        <section className="max-w-[860px] mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-12">
          <div>
            <h1 className="text-[2.4rem] md:text-[3rem] leading-[1.03]" style={{ fontStretch: "80%", fontWeight: 800 }}>
              Pricing
            </h1>
            <p className="mt-4 text-[1.15rem] leading-snug max-w-[28rem]">
              One plan. Sign-ups aren&apos;t open yet, so nothing can be bought today.
            </p>
          </div>

          <div className="mt-8 border-[1.5px] border-ink">
            <div className="h-[6px] bg-ink" aria-hidden="true" />
            <div className="px-5 md:px-7 py-6 border-b-[1.5px] border-ink">
              <h2 className="text-[1.3rem]">CraneCheck</h2>
              <p className="mt-3">
                <span className="tnum text-[3.6rem] leading-none" style={{ fontStretch: "78%", fontWeight: 800 }}>
                  $79
                </span>
                <span className="ml-2 text-[1.1rem] font-semibold">a month for up to 5 cranes</span>
              </p>
              <p className="mt-3 font-semibold">Sign-ups aren&apos;t open yet.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/#early-access" className="btn-quiet">
                  Join the early access list
                </Link>
                <Link href="/checklist" className="btn-main">
                  Get the free checklist
                </Link>
              </div>
            </div>
            <div className="grid md:grid-cols-2">
              <div className="px-5 md:px-7 py-5 md:border-r border-rule">
                <h3 className="text-[1.1rem]">Included today</h3>
                <ul className="mt-2">
                  {INCLUDED.map((i) => (
                    <li key={i} className="py-2 border-b border-rule leading-snug">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-5 md:px-7 py-5 bg-tint max-md:border-t border-rule">
                <h3 className="text-[1.1rem]">Not included yet</h3>
                <ul className="mt-2">
                  {NOT_INCLUDED.map((i) => (
                    <li key={i} className="py-2 border-b border-rule leading-snug">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="border-t-[1.5px] border-ink">
          <div className="max-w-[860px] mx-auto px-4 md:px-6 py-12 md:py-16">
            <h2 id="faq-heading" className="text-[1.8rem] md:text-[2.1rem]">
              Questions
            </h2>
            <dl className="mt-6 border-t-[1.5px] border-ink">
              {FAQ.map((f) => (
                <div key={f.q} className="py-5 border-b border-rule grid md:grid-cols-[0.9fr_1.1fr] gap-2 md:gap-8">
                  <dt className="font-semibold text-[1.08rem] leading-snug">{f.q}</dt>
                  <dd className="leading-snug">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
