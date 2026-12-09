import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { STITCH, stitchTile } from "@/components/ui/stitch";

// Shared by src/app/[lang]/opengraph-image.tsx and twitter-image.tsx.
// Colours are the light-theme tokens from globals.css; CSS variables don't
// exist inside the image renderer, so they are repeated here on purpose.

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = "Aurynix: Built carefully. Shipped for real.";

const colors = { bg: "#FBF8F1", ink: "#18120F", muted: "#62564C", accent: "#8C1C24" };
const BAND_SCALE = 2; // 32px band, 10px stitches

export async function renderOgImage() {
  const [lockup, display, mono] = await Promise.all([
    // Literal paths so the build traces only these three files.
    readFile(join(process.cwd(), "public/brand/aurynix-lockup-bilingual.svg")),
    readFile(join(process.cwd(), "src/assets/fonts/BricolageGrotesque-ExtraBold.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/JetBrainsMono-Medium.ttf")),
  ]);
  const lockupSrc = `data:image/svg+xml;base64,${lockup.toString("base64")}`;

  const s = BAND_SCALE;
  const tiles = Math.ceil(ogSize.width / (STITCH.tileWidth * s));
  const stitches = Array.from({ length: tiles }).flatMap((_, i) =>
    stitchTile.map((sq, j) => (
      <div
        key={`${i}-${j}`}
        style={{
          position: "absolute",
          left: (i * STITCH.tileWidth + sq.x) * s,
          top: sq.y * s,
          width: STITCH.size * s,
          height: STITCH.size * s,
          background: sq.tone === "accent" ? colors.accent : colors.ink,
        }}
      />
    )),
  );

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: colors.bg }}>
        <div style={{ position: "relative", display: "flex", height: STITCH.height * s, marginTop: 28 }}>
          {stitches}
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flexGrow: 1, padding: "0 88px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain <img> */}
          <img src={lockupSrc} width={606} height={106} alt="" />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 56,
              fontFamily: "Bricolage",
              fontSize: 84,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              color: colors.ink,
            }}
          >
            <span>Built carefully.</span>
            <span>Shipped for real.</span>
          </div>
          <div style={{ marginTop: 32, fontFamily: "JetBrains", fontSize: 24, letterSpacing: "0.08em", color: colors.muted }}>
            AURYNIX.DEV
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Bricolage", data: display, weight: 800, style: "normal" },
        { name: "JetBrains", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
