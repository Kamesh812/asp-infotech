import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { company, hero, ui } from "@/lib/content";

/*
 * The preview image shown when the site's link is shared (WhatsApp,
 * LinkedIn, X and so on). Next.js renders it to a 1200 x 630 PNG at build
 * time and adds the og:image tags itself. Text comes from content.ts.
 * Only inline styles with flexbox work here (it is drawn by Satori, not a browser).
 */
export const alt = `${company.name}: ${company.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated once at build time (required for the static export). */
export const dynamic = "force-static";

export default async function OpenGraphImage() {
  // The logo with a transparent background, so it sits on the dark
  // gradient. Satori needs images as data URLs, so the file is read and
  // base64-encoded here.
  const logo = await readFile(join(process.cwd(), "src/assets/brand/asp-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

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
          background: "linear-gradient(135deg, #b6b6c2 0%, #c8c8d2 55%, #9a9baa 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori draws plain <img> only */}
          <img src={logoSrc} alt={ui.logo.alt} width={137} height={120} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 940 }}>
            {hero.heading}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#0b3a7a" }}>{company.tagline}</div>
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
