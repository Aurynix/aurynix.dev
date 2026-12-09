// Decorative panel of cross stitches for the hero. Each stitch is a small "X".
// Three rows of three eight-pointed stars in burgundy with olive centres, and a
// small olive cross wherever four stars meet. Laid out in full, never cut off.

const CELL = 12; // px per stitch in the viewBox
const INSET = 2.5; // gap around each "X" inside its cell
const STARS = 3; // stars per row and per column
const GAP = 3; // stitches between stars
const MARGIN = 1; // stitches between the stars and the panel edge

const star = [
  "...X...",
  ".X.X.X.",
  "..XXX..",
  "XXXoXXX",
  "..XXX..",
  ".X.X.X.",
  "...X...",
];
const STAR = star.length;
const GRID = MARGIN * 2 + STARS * STAR + (STARS - 1) * GAP;

type Tone = "fill" | "olive";
const fillStitches: [number, number][] = [];
const oliveStitches: [number, number][] = [];
const add = (x: number, y: number, tone: Tone) => (tone === "fill" ? fillStitches : oliveStitches).push([x, y]);

for (let row = 0; row < STARS; row++) {
  for (let col = 0; col < STARS; col++) {
    const ox = MARGIN + col * (STAR + GAP);
    const oy = MARGIN + row * (STAR + GAP);
    star.forEach((line, y) =>
      [...line].forEach((c, x) => {
        if (c !== ".") add(ox + x, oy + y, c === "o" ? "olive" : "fill");
      }),
    );
    // A small cross in the gap below and to the right of this star.
    if (row < STARS - 1 && col < STARS - 1) {
      const cx = ox + STAR + (GAP - 1) / 2;
      const cy = oy + STAR + (GAP - 1) / 2;
      for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) add(cx + dx, cy + dy, "olive");
    }
  }
}

const path = (stitches: [number, number][]) => {
  const s = CELL - INSET * 2;
  return stitches
    .map(([x, y]) => {
      const a = x * CELL + INSET;
      const b = y * CELL + INSET;
      return `M${a} ${b}l${s} ${s}M${a + s} ${b}l${-s} ${s}`;
    })
    .join("");
};

const fillPath = path(fillStitches);
const olivePath = path(oliveStitches);
const SIZE = GRID * CELL;

export function TatreezPanel({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`rounded-panel border border-line bg-surface p-6 ${className}`}>
      <svg focusable="false" viewBox={`0 0 ${SIZE} ${SIZE}`} className="block size-full">
        <g fill="none" strokeWidth={2.25} strokeLinecap="round">
          <path d={fillPath} className="stroke-fill dark:stroke-accent" />
          <path d={olivePath} className="stroke-olive" />
        </g>
      </svg>
    </div>
  );
}
