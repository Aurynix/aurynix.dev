"use client";

import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n";
import { useInView } from "../useInView";

// Apex: share of buyers reached when calling the top 20% of leads,
// random order vs ranked by Apex (figures from the Apex README).

const ROWS = [
  { key: "random", value: 20, bar: "bg-muted" },
  { key: "ranked", value: 43, bar: "bg-accent" },
] as const;

export function LiftBars({ t }: { t: Dictionary["visuals"]["apex"] }) {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <figure className="mx-auto w-full max-w-[460px]">
      <figcaption className="label-mono text-muted">{t.title}</figcaption>
      <div ref={ref} className="mt-6 flex flex-col gap-6">
        {ROWS.map(({ key, value, bar }) => (
          <div key={key}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[15px] font-semibold text-ink">{t[key]}</span>
              <span dir="ltr" className="font-display text-3xl font-extrabold text-ink">
                {value}%
              </span>
            </div>
            <div className="mt-2 h-4 rounded-[3px] bg-sunk">
              {/* With reduced motion the bar is drawn at full length straight away. */}
              <div
                style={{ "--w": `${value}%` } as CSSProperties}
                className={`h-full w-(--w) rounded-[3px] ${bar} origin-left rtl:origin-right transition-transform duration-700 ease-out motion-reduce:scale-x-100 motion-reduce:transition-none ${
                  inView ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-7 font-display text-2xl leading-tight font-bold text-balance text-ink">{t.result}</p>
    </figure>
  );
}
