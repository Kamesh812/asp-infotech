import { ImageResponse } from "next/og";
import { company, hero } from "@/lib/content";

/*
 * The preview image shown when the site's link is shared (WhatsApp,
 * LinkedIn, X and so on). Next.js renders it to a 1200 x 630 PNG at build
 * time and adds the og:image tags itself. Text comes from content.ts.
 * Only inline styles with flexbox work here (it is drawn by Satori, not a browser).
 */
export const alt = `${company.name}: ${company.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0b0f14 0%, #0b0f14 55%, #0b4a9c 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="72" viewBox="0 0 32 36">
            <path d="M16 1 31 9.5v17L16 35 1 26.5v-17z" fill="#00a8e8" />
            <path d="M16 9.5 23.5 13.75v8.5L16 26.5l-7.5-4.25v-8.5z" fill="#fff" />
          </svg>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>{company.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 940 }}>
            {hero.heading}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#7dd3fc" }}>{company.tagline}</div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ width: 120, height: 8, background: "#00a8e8", borderRadius: 4 }} />
          <div style={{ width: 48, height: 8, background: "#ffc61a", borderRadius: 4 }} />
        </div>
      </div>
    ),
    size,
  );
}
