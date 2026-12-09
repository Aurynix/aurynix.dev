"use client";

import { useEffect, useRef } from "react";

// Moving strip of what we work on, under the hero. It drifts toward the end
// side (right to left on English, left to right on Arabic). Hovering eases it
// to a stop and leaving eases it back up to speed. With reduced motion it does
// not move: the list wraps and is shown in full.
// Screen readers get the list once; the copy that makes the loop seamless is hidden.

const SPEED = 35; // px per second
const EASE = 5; // higher = quicker stop/start (about 1/EASE seconds)

type Props = { label: string; items: string[] };

export function ServicesMarquee({ label, items }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const boxEl = box.current;
    const trackEl = track.current;
    if (!boxEl || !trackEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sign = getComputedStyle(boxEl).direction === "rtl" ? 1 : -1;
    let speed = SPEED;
    let target = SPEED;
    let offset = 0;
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05); // no jump after a background tab
      last = now;
      speed += (target - speed) * Math.min(1, dt * EASE);
      const loop = trackEl.scrollWidth / 2; // width of one copy
      if (loop > 0) offset = (offset + speed * dt) % loop;
      trackEl.style.transform = `translate3d(${sign * offset}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };

    const pause = () => (target = 0);
    const resume = () => (target = SPEED);
    boxEl.addEventListener("pointerenter", pause);
    boxEl.addEventListener("pointerleave", resume);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      boxEl.removeEventListener("pointerenter", pause);
      boxEl.removeEventListener("pointerleave", resume);
    };
  }, []);

  const list = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center gap-x-6 pe-6 sm:gap-x-8 sm:pe-8 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3 motion-reduce:pe-0 ${
        hidden ? "motion-reduce:hidden" : ""
      }`}
    >
      {items.map((item) => (
        <li key={item} className="flex items-center gap-x-6 sm:gap-x-8">
          <span className="font-display text-[15px] font-semibold sm:text-base whitespace-nowrap text-ink">
            {item}
          </span>
          <span aria-hidden className="size-1.5 shrink-0 bg-fill" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={label} className="border-t border-line">
      <div ref={box} className="overflow-hidden py-3.5 [contain:paint]">
        <div ref={track} className="flex w-max will-change-transform motion-reduce:w-auto motion-reduce:px-6">
          {list(false)}
          {list(true)}
        </div>
      </div>
    </section>
  );
}
