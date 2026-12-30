import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

const DESCRIPTION =
  "CraneCheck is a web app for logging each-shift, monthly and annual crane inspections. Your competent or qualified person does the inspection and makes every call. Free printable checklist for 29 CFR 1926.1412.";

export const metadata: Metadata = {
  metadataBase: new URL("https://cranecheck.co"),
  title: { default: "CraneCheck: crane inspection records, kept in order", template: "%s | CraneCheck" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "CraneCheck",
    title: "CraneCheck: crane inspection records, kept in order",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [{ url: "/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CraneCheck",
    url: "https://cranecheck.co",
    logo: "https://cranecheck.co/apple-touch-icon.png",
    description: "Crane inspection record keeping. Your competent or qualified person does the inspection and makes every call.",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "CraneCheck",
    url: "https://cranecheck.co",
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/archivo/Archivo-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="bg-white text-ink antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {structuredData.map((data, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
        ))}
        {children}
      </body>
    </html>
  );
}
