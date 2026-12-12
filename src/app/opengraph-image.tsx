import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOCKUP_HEIGHT, LOCKUP_WIDTH, lockupSvg } from "@/components/brand/svg-string";
import { hero, meta } from "@/content/copy";

export const alt = "ZenGcar: brand-new cars on a five-year lease in Hisar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dataUri = (mime: string, buf: Buffer) => `data:${mime};base64,${buf.toString("base64")}`;

// Read at module scope with literal paths: the card is then prerendered at build time, and the
// file tracer only includes these files.
const display = await readFile(join(process.cwd(), "assets/og/archivo-display.ttf"));
const text = await readFile(join(process.cwd(), "assets/og/archivo-text.ttf"));
const mist = await readFile(join(process.cwd(), "assets/og/mist.png"));
// The AI hero photo joins the card once it exists; until then the blue-hour gradient stands in.
const heroPath = join(process.cwd(), "src/assets/images/hero-desktop.jpg");
const photo = existsSync(heroPath) ? dataUri("image/jpeg", await readFile(heroPath)) : null;

export default async function Image() {
  const logo = dataUri("image/svg+xml", Buffer.from(lockupSvg("night")));
  const logoH = 64;
  const logoW = Math.round((LOCKUP_WIDTH / LOCKUP_HEIGHT) * logoH);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(180deg, #0e1a2e 0%, #1c3150 45%, #3a5a80 72%, #a9c1dd 100%)",
          fontFamily: "Archivo",
          color: "#eceff3",
        }}
      >
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} width={1200} height={675} style={{ position: "absolute", left: 0, top: -22, objectFit: "cover" }} alt="" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={dataUri("image/png", mist)} width={1200} height={270} style={{ position: "absolute", left: 0, bottom: 0 }} alt="" />
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: "linear-gradient(90deg, rgba(14,26,46,0.92) 0%, rgba(14,26,46,0.7) 48%, rgba(14,26,46,0) 78%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: "64px 72px", width: "100%", height: "100%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={logoW} height={logoH} alt="" />
          <div
            style={{
              display: "flex",
              marginTop: 64,
              maxWidth: 900,
              fontSize: 78,
              textWrap: "balance",
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              fontWeight: 600,
            }}
          >
            {meta.ogTitle}
          </div>
          <div style={{ display: "flex", marginTop: 28, maxWidth: 640, fontFamily: "Archivo Text", fontSize: 30, lineHeight: 1.35, color: "#c3c8ce" }}>
            {hero.lead}
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: "auto", gap: 18, fontFamily: "Archivo Text", fontSize: 24, color: "#a9c1dd" }}>
            {/* The logo's dashed centre line: 12/18 dashes, as everywhere on the site. */}
            <div style={{ display: "flex", gap: 18 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ display: "flex", width: 24, height: 4, borderRadius: 2, background: i === 0 ? "#6cc4ea" : "rgba(169,193,221,0.55)" }} />
              ))}
            </div>
            Patel Nagar, Hisar, Haryana
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: display, weight: 600, style: "normal" },
        { name: "Archivo Text", data: text, weight: 500, style: "normal" },
      ],
    },
  );
}
