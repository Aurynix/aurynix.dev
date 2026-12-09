import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { STITCH, stitchTile } from "@/components/ui/stitch";
import { getDictionary, localeMeta, type Locale } from "@/i18n";

// Shared by src/app/[lang]/opengraph-image.tsx and twitter-image.tsx.
// One card per language: the English card has the English lockup and line,
// the Arabic card the Arabic lockup and line in Reem Kufi, right-aligned.
// Satori can't shape Reem Kufi, so the Arabic line is a pre-rendered image:
// src/assets/og/headline-ar.png, made by scripts/og-arabic-headline.mjs from
// hero.headline + hero.headlineAccent in ar.ts. Re-run it after changing them.
// Colours are the light-theme tokens from globals.css; CSS variables don't
// exist inside the image renderer, so they are repeated here on purpose.

export const ogSize = { width: 1200, height: 630 };

export const ogAlt = (lang: Locale) => {
  const h = getDictionary(lang).hero;
  return `Aurynix: ${h.headline} ${h.headlineAccent}`;
};

const colors = { bg: "#F6EFE3", ink: "#2A211C", olive: "#4F6B3A", accent: "#8B1C2C" };
const BAND_SCALE = 2; // 32px band, 10px stitches
const LOCKUP_HEIGHT = 128; // the monogram is about 100px tall at this height

// Literal paths so the build traces only these files.
const font = {
  display: () => readFile(join(process.cwd(), "src/assets/fonts/BricolageGrotesque-ExtraBold.ttf")),
  mono: () => readFile(join(process.cwd(), "src/assets/fonts/JetBrainsMono-Medium.ttf")),
};
const lockups = {
  en: { file: () => readFile(join(process.cwd(), "public/brand/aurynix-lockup-light.svg")), ratio: 512.818 / 150 },
  // TODO(logo): aurynix-lockup-ar-light.svg is a stand-in (new monogram + the
  // previous Arabic word) until there is a regular-size Arabic Logo 2.0 lockup.
  ar: { file: () => readFile(join(process.cwd(), "public/brand/aurynix-lockup-ar-light.svg")), ratio: 418.46 / 150 },
} satisfies Record<Locale, unknown>;
const arabicHeadline = () => readFile(join(process.cwd(), "src/assets/og/headline-ar.png"));
const HEADLINE_SCALE = 2; // the PNG is rendered at 2x

/** Width and height from a PNG's header. */
const pngSize = (png: Buffer) => ({ width: png.readUInt32BE(16), height: png.readUInt32BE(20) });

export async function renderOgImage(lang: Locale) {
  const rtl = localeMeta[lang].dir === "rtl";
  const { headline, headlineAccent } = getDictionary(lang).hero;
  const [lockup, display, mono, arLine] = await Promise.all([
    lockups[lang].file(),
    font.display(),
    font.mono(),
    rtl ? arabicHeadline() : null,
  ]);
  const lockupSrc = `data:image/svg+xml;base64,${lockup.toString("base64")}`;
  const lockupWidth = Math.round(lockups[lang].ratio * LOCKUP_HEIGHT);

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
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: rtl ? "flex-end" : "flex-start",
            flexGrow: 1,
            padding: "0 88px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain <img> */}
          <img src={lockupSrc} width={lockupWidth} height={LOCKUP_HEIGHT} alt="" />
          {arLine ? (
            // eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain <img>
            <img
              src={`data:image/png;base64,${arLine.toString("base64")}`}
              width={pngSize(arLine).width / HEADLINE_SCALE}
              height={pngSize(arLine).height / HEADLINE_SCALE}
              alt=""
              style={{ marginTop: 24 }}
            />
          ) : (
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
              <span>{headline}</span>
              <span>{headlineAccent}</span>
            </div>
          )}
          <div style={{ marginTop: 32, fontFamily: "JetBrains", fontSize: 24, letterSpacing: "0.08em", color: colors.olive }}>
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
