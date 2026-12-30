import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactForm } from "./contact-form";

const DESCRIPTION = "Contact CraneCheck. The contact form isn't connected yet, so messages can't be sent from this site for now.";

export const metadata: Metadata = {
  title: "Contact",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | CraneCheck", description: DESCRIPTION, url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-16 grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <h1 className="text-[2.4rem] md:text-[3rem] leading-[1.03]" style={{ fontStretch: "80%", fontWeight: 800 }}>
              Contact
            </h1>
            <div className="mt-6 border-t-[1.5px] border-ink">
              <p className="py-4 border-b border-rule leading-snug">
                <span className="font-semibold">This form isn&apos;t connected yet.</span> Messages can&apos;t be sent from
                this site for now, and nothing you type is stored.
              </p>
              <p className="py-4 border-b border-rule leading-snug">Sign-ups for CraneCheck aren&apos;t open yet.</p>
              <p className="py-4 border-b border-rule leading-snug">
                Looking for the inspection checklist?{" "}
                <Link href="/checklist" className="link">
                  It&apos;s free, with no email needed
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="border-[1.5px] border-ink">
            <div className="h-[6px] bg-ink" aria-hidden="true" />
            <div className="px-5 md:px-7 py-6">
              <h2 className="type-form text-[1.4rem]">Message</h2>
              <div className="mt-5">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
