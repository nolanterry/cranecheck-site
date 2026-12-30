import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const AS_OF = "Dec 30, 2026";
const DESCRIPTION =
  "How CraneCheck handles inspection records today: which services the app uses, what this website collects, and what isn't done yet. CraneCheck is a preview product.";

export const metadata: Metadata = {
  title: "How your records are handled",
  description: DESCRIPTION,
  alternates: { canonical: "/security" },
  openGraph: { title: "How your records are handled | CraneCheck", description: DESCRIPTION, url: "/security" },
};

const APP_SERVICES = [
  { what: "Sign-in", how: "Clerk handles accounts and sign-in." },
  { what: "Inspection records", how: "Stored in a Postgres database hosted by Neon." },
  { what: "Signature images and files", how: "Stored in Vercel Blob." },
  { what: "Payments", how: "Stripe, when sign-ups open." },
  { what: "Error reports", how: "Sent to Sentry." },
  { what: "Product usage", how: "Sent to PostHog." },
];

const NOT_DONE = [
  "Records that lock once signed. A completed record can still be changed, and changes aren't logged yet.",
  "Access-controlled file storage for signature images and files.",
  "A way to delete an account or its records from inside the app.",
];

export default function SecurityPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="max-w-[1200px] mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-10 grid gap-8 lg:grid-cols-[1fr_1fr] items-end">
          <div>
            <h1 className="text-[2.3rem] md:text-[3rem] leading-[1.03]" style={{ fontStretch: "80%", fontWeight: 800 }}>
              How your records are handled
            </h1>
          </div>
          <div className="border-l-[3px] border-ink pl-4">
            <p className="text-[1.12rem] leading-snug font-semibold">CraneCheck is a preview product.</p>
            <p className="mt-2 leading-snug">
              Sign-ups aren&apos;t open. This page describes what the code does as of{" "}
              <span className="tnum">{AS_OF}</span>, and it will change before sign-ups open.
            </p>
          </div>
        </section>

        <section aria-labelledby="site-heading" className="border-t-[1.5px] border-ink">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 grid gap-6 lg:grid-cols-[0.6fr_1.4fr]">
            <h2 id="site-heading" className="text-[1.5rem] md:text-[1.7rem] leading-tight">
              This website
            </h2>
            <ul className="text-[1.06rem]">
              <li className="py-3 border-b border-rule leading-snug">It sets no tracking or analytics cookies and loads no analytics scripts.</li>
              <li className="py-3 border-b border-rule leading-snug">
                Its forms aren&apos;t connected yet. Nothing you type in them is sent or stored.
              </li>
              <li className="py-3 border-b border-rule leading-snug">It is hosted on Vercel.</li>
            </ul>
          </div>
        </section>

        <section aria-labelledby="app-heading" className="bg-tint border-y border-rule">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 grid gap-6 lg:grid-cols-[0.6fr_1.4fr]">
            <div>
              <h2 id="app-heading" className="text-[1.5rem] md:text-[1.7rem] leading-tight">
                The CraneCheck app
              </h2>
              <p className="mt-2 text-ink-muted leading-snug">The outside services the app&apos;s code uses.</p>
            </div>
            <table className="w-full border-collapse bg-white text-[1.02rem]">
              <caption className="sr-only">Services used by the CraneCheck app</caption>
              <thead>
                <tr className="bg-ink text-white text-left">
                  <th scope="col" className="px-3 py-2 font-semibold w-[38%]">What</th>
                  <th scope="col" className="px-3 py-2 font-semibold">Where it goes</th>
                </tr>
              </thead>
              <tbody>
                {APP_SERVICES.map((s, i) => (
                  <tr key={s.what} className={`border-b border-rule align-top ${i % 2 === 1 ? "bg-tint" : ""}`}>
                    <th scope="row" className="text-left px-3 py-2.5 font-semibold">
                      {s.what}
                    </th>
                    <td className="px-3 py-2.5 leading-snug">{s.how}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="notyet-heading">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 grid gap-6 lg:grid-cols-[0.6fr_1.4fr]">
            <h2 id="notyet-heading" className="text-[1.5rem] md:text-[1.7rem] leading-tight">
              Not done yet
            </h2>
            <ul className="text-[1.06rem]">
              {NOT_DONE.map((n) => (
                <li key={n} className="py-3 border-b border-rule leading-snug">
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t-[1.5px] border-ink">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-10 grid gap-6 lg:grid-cols-[0.6fr_1.4fr]">
            <h2 className="text-[1.5rem] md:text-[1.7rem] leading-tight">What this page doesn&apos;t say</h2>
            <div className="text-[1.06rem] leading-snug max-w-[44rem]">
              <p>
                This page makes no claim about certifications, outside reviews, uptime or backups. It only lists what can
                be seen in the code today.
              </p>
              <p className="mt-3">
                Questions? Use the{" "}
                <Link href="/contact" className="link">
                  contact page
                </Link>
                . The{" "}
                <Link href="/privacy" className="link">
                  privacy policy
                </Link>{" "}
                is a separate document.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
