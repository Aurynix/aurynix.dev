import { readFileSync } from "node:fs";
import { join } from "node:path";

// Reads the stitches of the monogram from public/brand/aurynix-monogram-light.svg
// (one <path> per cross-stitch) at build time, in the order the hero draws them:
// the ink "A" from the top down, then the red reflection, then the centre cross.

export type Stitch = { d: string; tone: "ink" | "red" };

const INK = "#18120F";
const CENTRE = { x: 130, y: 150, reach: 20 }; // the small red cross in the middle

export function monogramStitches(): Stitch[] {
  const svg = readFileSync(join(process.cwd(), "public/brand/aurynix-monogram-light.svg"), "utf8");
  const stitches = [...svg.matchAll(/<path d="(M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)[^"]*)" stroke="([^"]+)"/g)].map(
    ([, d, x1, y1, x2, y2, stroke]) => {
      const x = (Number(x1) + Number(x2)) / 2;
      const y = (Number(y1) + Number(y2)) / 2;
      const tone: Stitch["tone"] = stroke.toUpperCase() === INK ? "ink" : "red";
      const centre = tone === "red" && Math.abs(x - CENTRE.x) + Math.abs(y - CENTRE.y) <= CENTRE.reach;
      // Group 0: ink, 1: red reflection, 2: centre cross. Then top to bottom, left to right.
      return { d, tone, group: tone === "ink" ? 0 : centre ? 2 : 1, x, y };
    },
  );
  stitches.sort((a, b) => a.group - b.group || a.y - b.y || a.x - b.x);
  return stitches.map(({ d, tone }) => ({ d, tone }));
}
