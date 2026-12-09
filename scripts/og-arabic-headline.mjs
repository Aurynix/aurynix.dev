// Renders the Arabic hero headline for the Arabic link-preview card to
// src/assets/og/headline-ar.png (transparent, 2x).
//
// Why: next/og (Satori) can't shape Reem Kufi (it stops on the font's GSUB
// lookup type 5), so the Arabic card shows this image instead of live text.
// Re-run after changing hero.headline or hero.headlineAccent in src/i18n/ar.ts:
//
//   node scripts/og-arabic-headline.mjs        (set CHROME=/path/to/chrome if needed)

import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const SCALE = 2;
const STYLE = { size: 80, lineHeight: 1.35, color: "#2A211C" }; // matches ogImage.tsx

// Read the two lines straight from the dictionary (ar.ts is TypeScript).
const ar = readFileSync(join(root, "src/i18n/ar.ts"), "utf8");
const pick = (key) => {
  const m = ar.match(new RegExp(`\\b${key}:\\s*"([^"]+)"`));
  if (!m) throw new Error(`hero.${key} not found in src/i18n/ar.ts`);
  return m[1];
};
const lines = [pick("headline"), pick("headlineAccent")];
const escape = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

const font = readFileSync(join(root, "src/assets/fonts/ReemKufi-Bold.ttf")).toString("base64");
const html = `<!doctype html><html lang="ar" dir="rtl"><style>
@font-face { font-family: "Reem Kufi"; src: url(data:font/ttf;base64,${font}) format("truetype"); font-weight: 700; }
html, body { margin: 0; background: transparent; }
#t { display: inline-flex; flex-direction: column; align-items: start; font: 700 ${STYLE.size}px/${STYLE.lineHeight} "Reem Kufi"; color: ${STYLE.color}; white-space: nowrap; padding: 28px 6px 12px; }
</style><div id="t">${lines.map((l) => `<span>${escape(l)}</span>`).join("")}</div></html>`;

const profile = mkdtempSync(join(tmpdir(), "og-ar-"));
const page = join(profile, "headline.html");
writeFileSync(page, html);

const port = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn(
  process.env.CHROME || "chromium",
  ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--no-first-run", "--disable-gpu", "about:blank"],
  { stdio: "ignore" },
);

try {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try {
      target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
    } catch {}
  }
  if (!target) throw new Error("Chrome did not start (set CHROME=/path/to/chrome)");

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (!pending.has(m.id)) return;
    pending.get(m.id)(m);
    pending.delete(m.id);
  };
  const send = (method, params = {}) =>
    new Promise((r) => {
      const i = ++id;
      pending.set(i, r);
      ws.send(JSON.stringify({ id: i, method, params }));
    });

  await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 400, deviceScaleFactor: SCALE, mobile: false });
  await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
  await send("Page.enable");
  await send("Page.navigate", { url: `file://${page}` });
  await sleep(1000);
  const { result } = await send("Runtime.evaluate", {
    expression: `document.fonts.ready.then(() => JSON.stringify(document.getElementById("t").getBoundingClientRect()))`,
    awaitPromise: true,
    returnByValue: true,
  });
  const r = JSON.parse(result.result.value);
  const clip = { x: Math.floor(r.x), y: Math.floor(r.y), width: Math.ceil(r.width), height: Math.ceil(r.height), scale: 1 };
  const shot = await send("Page.captureScreenshot", { format: "png", clip });
  const out = join(root, "src/assets/og/headline-ar.png");
  writeFileSync(out, Buffer.from(shot.result.data, "base64"));
  console.log(`Wrote src/assets/og/headline-ar.png (${clip.width}×${clip.height} at ${SCALE}x)`);
  ws.close();
} finally {
  chrome.kill();
  rmSync(profile, { recursive: true, force: true });
}
