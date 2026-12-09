#!/usr/bin/env node
// Copies the logo and icon files the site uses from the brand kit (@aurynix/brand)
// into public/brand/ and src/app/. Run after changing the kit's version in package.json:
//   npm run brand:sync
// `--check` copies nothing and fails if any file differs from the kit (runs before
// every build, so the site can't ship logos that don't match its pinned kit version).
import { copyFileSync, existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// The kit exports tokens.json (not package.json); its folder is one level up.
const kit = dirname(dirname(createRequire(import.meta.url).resolve("@aurynix/brand/tokens.json")));
const check = process.argv.includes("--check");

// site path ← kit path
const files = {
  "src/app/icon.svg": "favicon/icon.svg",
  "src/app/favicon.ico": "favicon/favicon.ico",
  "src/app/apple-icon.png": "favicon/apple-touch-icon.png",
  "public/brand/favicon.ico": "favicon/favicon.ico",
  "public/brand/apple-touch-icon.png": "favicon/apple-touch-icon.png",
  "public/brand/aurynix-app-icon-512.png": "favicon/icon-512.png",
  "public/brand/aurynix-monogram-app-icon.svg": "logo/monogram-app-icon.svg",
  "public/brand/aurynix-monogram-light.svg": "logo/monogram-light.svg",
  "public/brand/aurynix-lockup-light.svg": "logo/lockup-light.svg",
  "public/brand/aurynix-lockup-dark.svg": "logo/lockup-dark.svg",
  "public/brand/aurynix-lockup-small-light.svg": "logo/lockup-small-light.svg",
  "public/brand/aurynix-lockup-small-dark.svg": "logo/lockup-small-dark.svg",
  "public/brand/aurynix-lockup-ar-small-light.svg": "logo/lockup-ar-small-light.svg",
  "public/brand/aurynix-lockup-ar-small-dark.svg": "logo/lockup-ar-small-dark.svg",
};
// Not in the kit: public/brand/aurynix-lockup-ar-light.svg, a stand-in for the Arabic
// link-preview card until the designer sends a regular-size Arabic lockup.

const same = (a, b) => existsSync(a) && readFileSync(a).equals(readFileSync(b));
const stale = [];
for (const [site, src] of Object.entries(files)) {
  const from = join(kit, src), to = join(root, site);
  if (same(to, from)) continue;
  if (check) {
    stale.push(site);
  } else {
    copyFileSync(from, to);
    console.log(`updated ${site}`);
  }
}
const { version } = JSON.parse(readFileSync(join(kit, "package.json"), "utf8"));
if (stale.length) {
  console.error(`These files don't match @aurynix/brand ${version}. Run \`npm run brand:sync\`:\n  ${stale.join("\n  ")}`);
  process.exit(1);
}
console.log(`Brand files match @aurynix/brand ${version}.`);
