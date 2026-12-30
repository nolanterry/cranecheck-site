import Link from "next/link";

/** The CraneCheck mark: a ruled record box with a header band and a check. Drawn in currentColor. */
export function LogoMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="27" height="27" stroke="currentColor" strokeWidth="3" />
      <rect x="2.5" y="2.5" width="27" height="7" fill="currentColor" />
      <path d="M9 19.5l4.5 4.5L23.5 14" stroke="currentColor" strokeWidth="3.4" strokeLinecap="square" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 min-h-[44px] ${className}`} aria-label="CraneCheck home">
      <LogoMark />
      <span className="type-head text-[1.35rem] leading-none" style={{ fontStretch: "78%", fontWeight: 800 }}>
        CraneCheck
      </span>
    </Link>
  );
}
