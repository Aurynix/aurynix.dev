"use client";

import { useEffect, useState } from "react";
import type { Stitch } from "./monogram";

// The hero monogram drawn stitch by stitch (CSS animation, see .stitch-in in
// globals.css), about 1.5 s. It plays once per page load: switching language in
// place re-renders the hero, and the module flag below keeps it still then.
// Reduced motion: no animation, the finished mark shows at once.

let played = false;

export function StitchMark({ stitches, size }: { stitches: Stitch[]; size: number }) {
  const [animate] = useState(() => !played);
  useEffect(() => {
    played = true;
  }, []);

  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 260 260"
      width={size}
      height={size}
      className={animate ? "stitch-in" : undefined}
    >
      <g fill="none" strokeWidth={6} strokeLinecap="round">
        {stitches.map((s, i) => (
          <path
            key={i}
            d={s.d}
            style={animate ? { animationDelay: `${i * 23}ms` } : undefined}
            className={s.tone === "ink" ? "stroke-[#18120F] dark:stroke-[#F4EEE4]" : "stroke-[#8C1C24] dark:stroke-[#E0646A]"}
          />
        ))}
      </g>
    </svg>
  );
}
