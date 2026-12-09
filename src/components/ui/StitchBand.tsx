import { useId } from "react";
import { STITCH, stitchTile } from "./stitch";

// 16px band of cross stitches (burgundy "X", ink stitch, repeat). Decorative.
// The "X" uses --fill, so it stays burgundy in dark mode too.
export function StitchBand({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg aria-hidden focusable="false" className={`block h-4 w-full ${className}`} height={STITCH.height}>
      <defs>
        <pattern id={id} width={STITCH.tileWidth} height={STITCH.height} patternUnits="userSpaceOnUse">
          {stitchTile.map((sq, i) => (
            <rect
              key={i}
              x={sq.x}
              y={sq.y}
              width={STITCH.size}
              height={STITCH.size}
              className={sq.tone === "accent" ? "fill-fill" : "fill-ink"}
            />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// Dashed red line of single stitches, vertical (hero divider) or horizontal.
export function StitchLine({ vertical = false, className = "" }: { vertical?: boolean; className?: string }) {
  const id = useId();
  const [w, h] = vertical ? [3, 14] : [14, 3];
  return (
    <svg aria-hidden focusable="false" className={`block ${vertical ? "h-full w-[3px]" : "h-[3px] w-full"} ${className}`}>
      <defs>
        <pattern id={id} width={w} height={h} patternUnits="userSpaceOnUse">
          <rect width={vertical ? 3 : 8} height={vertical ? 8 : 3} className="fill-accent" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
