import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "What has been checked on the CraneCheck website for accessibility, and what hasn't.",
  alternates: { canonical: "/accessibility" },
};

const CHECKED = [
  "They can be used with a keyboard, with a visible focus outline and a link to skip to the content.",
  "Body text and buttons meet a contrast ratio of at least 4.5:1.",
  "Buttons, menu items and form fields are at least 44 pixels tall.",
  "They don't scroll sideways at 390, 768 or 1280 pixels wide.",
  "Form fields have labels, and errors are named next to the field.",
  "Nothing on them animates on scroll.",
];

const NOT_CHECKED = [
  "Testing with screen readers or speech recognition software.",
  "A review by an outside accessibility specialist.",
  "Pages that aren't linked from the menu or footer.",
];

export default function AccessibilityPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="max-w-[760px] mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-16">
        <h1 className="text-[2.4rem] md:text-[3rem] leading-[1.03]" style={{ fontStretch: "80%", fontWeight: 800 }}>
          Accessibility
        </h1>
        <p className="mt-4 text-[1.12rem] leading-snug">
          The aim is for this website to meet the{" "}
          <a href="https://www.w3.org/TR/WCAG21/" className="link" target="_blank" rel="noopener noreferrer">
            Web Content Accessibility Guidelines 2.1
          </a>{" "}
          at level AA. This page says what has been checked so far. It was last updated on Dec 30, 2026.
        </p>

        <h2 className="mt-10 text-[1.4rem]">Checked</h2>
        <p className="mt-2 leading-snug">
          On the pages linked from the menu and footer, and on the guides:
        </p>
        <ul className="mt-3 border-t-[1.5px] border-ink">
          {CHECKED.map((c) => (
            <li key={c} className="py-3 border-b border-rule leading-snug">
              {c}
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-[1.4rem]">Not checked yet</h2>
        <ul className="mt-3 border-t-[1.5px] border-ink">
          {NOT_CHECKED.map((c) => (
            <li key={c} className="py-3 border-b border-rule leading-snug">
              {c}
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-[1.4rem]">Telling us about a problem</h2>
        <p className="mt-3 leading-snug">
          The <Link href="/contact" className="link">contact form</Link> isn&apos;t connected yet, so there is no way to
          send a message from this site today. This page will say how once there is.
        </p>

        <h2 className="mt-10 text-[1.4rem]">Typeface</h2>
        <p className="mt-3 leading-snug">
          Set in Archivo, used under the{" "}
          <a href="/fonts/archivo/OFL.txt" className="link">
            SIL Open Font License
          </a>
          .
        </p>
      </main>
      <Footer />
    </>
  );
}
