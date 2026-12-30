"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";

const NAV = [
  { label: "Checklist", href: "/checklist" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Guides", href: "/blog" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="no-print bg-white border-b border-ink text-ink">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-[68px] flex items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="px-3 min-h-[44px] inline-flex items-center text-[0.98rem] font-medium hover:underline underline-offset-4"
            >
              {n.label}
            </Link>
          ))}
          <Link href="/checklist" className="btn-main ml-4 !min-h-[44px]">
            Get the printable checklist
          </Link>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden min-h-[44px] min-w-[44px] px-3 border border-ink font-semibold"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="md:hidden border-t border-rule px-4 pb-5">
          <ul>
            {NAV.map((n) => (
              <li key={n.href} className="border-b border-rule">
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center min-h-[48px] text-[1.05rem] font-medium"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/checklist" onClick={() => setOpen(false)} className="btn-main w-full mt-4">
            Get the printable checklist
          </Link>
        </nav>
      )}
    </header>
  );
}
