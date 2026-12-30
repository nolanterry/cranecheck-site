import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "CraneCheck: crane inspection records, kept in order.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#12385f";

export default async function Image() {
  const dir = join(process.cwd(), "public/fonts/archivo");
  const [heading, text] = await Promise.all([
    readFile(join(dir, "Archivo-Heading-static.ttf")),
    readFile(join(dir, "Archivo-Text-static.ttf")),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffffff", color: INK }}>
        <div style={{ height: 18, background: "#12385f", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "56px 72px 0", borderLeft: `0px solid ${INK}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="60" height="60" viewBox="0 0 32 32">
              <rect x="2.5" y="2.5" width="27" height="27" fill="none" stroke={INK} strokeWidth="3" />
              <rect x="2.5" y="2.5" width="27" height="7" fill={INK} />
              <path d="M9 19.5l4.5 4.5L23.5 14" fill="none" stroke={INK} strokeWidth="3.4" />
            </svg>
            <div style={{ fontFamily: "Heading", fontSize: 40 }}>CraneCheck</div>
          </div>
          <div style={{ fontFamily: "Heading", fontSize: 84, lineHeight: 1.02, marginTop: 44, maxWidth: 980 }}>
            Crane inspection records, kept in order.
          </div>
          <div style={{ fontFamily: "Text", fontSize: 32, lineHeight: 1.3, marginTop: 28, maxWidth: 940 }}>
            Your competent or qualified person does the inspection and makes every call.
          </div>
        </div>
        <div style={{ display: "flex", borderTop: `3px solid ${INK}`, margin: "0 72px", padding: "18px 0 34px", fontFamily: "Text", fontSize: 26 }}>
          Free printable checklist · cranecheck.co
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Heading", data: heading, style: "normal", weight: 800 },
        { name: "Text", data: text, style: "normal", weight: 400 },
      ],
    },
  );
}
