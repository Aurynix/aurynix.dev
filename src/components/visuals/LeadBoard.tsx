"use client";

import { useInView } from "../useInView";
import { BOARD_SIZE as SIZE, HOT_LEADS as HOT } from "./leadBoardData";

// Pulse: an 8×8 board of leads in two sand tones; five red squares carry the
// scores to act on first. They step in one by one when the board scrolls into view.

type Props = { label: string; title: string; legend: string };

export function LeadBoard({ label, title, legend }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const hotAt = new Map(HOT.map(([r, c, score], order) => [r * SIZE + c, { score, order }]));

  return (
    <figure className="mx-auto w-full max-w-[420px]">
      <div ref={ref} role="img" aria-label={label} dir="ltr" className="grid grid-cols-8 gap-1">
        {Array.from({ length: SIZE * SIZE }, (_, i) => {
          const hot = hotAt.get(i);
          const sand = (Math.floor(i / SIZE) + i) % 2 === 0 ? "bg-line" : "bg-sunk";
          return (
            <div key={i} className={`relative aspect-square rounded-[3px] ${sand}`}>
              {hot && (
                <span
                  style={{ transitionDelay: inView ? `${150 + hot.order * 180}ms` : "0ms" }}
                  className={`absolute inset-0 grid place-items-center rounded-[3px] bg-accent font-mono text-[clamp(0.6rem,2.2vw,0.8rem)] font-medium text-on-accent transition duration-300 ease-out motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${
                    inView ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                >
                  {hot.score}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="font-display text-xl font-bold text-ink">{title}</span>
        <span className="label-mono text-muted">
          <span aria-hidden className="text-accent">■ </span>
          {legend}
        </span>
      </figcaption>
    </figure>
  );
}
