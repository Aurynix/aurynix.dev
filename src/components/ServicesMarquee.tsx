"use client";

import { useEffect, useRef } from "react";

// Moving strip of what we work on, under the hero. It drifts toward the end
// side (right to left on English, left to right on Arabic). Hover or keyboard
// focus inside it eases it to a stop; leaving eases it back up to speed. With reduced motion it does
// not move: the list wraps and is shown in full.
// Screen readers get the list once; the copy that makes the loop seamless is hidden.

const SPEED = 35; // px per second
const EASE = 5; // higher = quicker stop/start (about 1/EASE seconds)

type Props = { label: string; items: string[] };

export function ServicesMarquee({ label, items }: Props) {
  const box = useRef<HTMLElement>(null);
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

    let hovered = false;
    let focused = false;
    const update = () => (target = hovered || focused ? 0 : SPEED);
    const onEnter = () => {
      hovered = true;
      update();
    };
    const onLeave = () => {
      hovered = false;
      update();
    };
    const onFocusIn = () => {
      focused = true;
      update();
    };
    // focusout also fires when focus moves between children: only resume once it has left.
    const onFocusOut = (e: FocusEvent) => {
      if (boxEl.contains(e.relatedTarget as Node | null)) return;
      focused = false;
      update();
    };
    boxEl.addEventListener("pointerenter", onEnter);
    boxEl.addEventListener("pointerleave", onLeave);
    boxEl.addEventListener("focusin", onFocusIn);
    boxEl.addEventListener("focusout", onFocusOut);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      boxEl.removeEventListener("pointerenter", onEnter);
      boxEl.removeEventListener("pointerleave", onLeave);
      boxEl.removeEventListener("focusin", onFocusIn);
      boxEl.removeEventListener("focusout", onFocusOut);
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
          <span className="font-display text-[15px] font-semibold whitespace-nowrap text-ink sm:text-base [:lang(ar)_&]:font-sans">
            {item}
          </span>
          <span aria-hidden className="size-1.5 shrink-0 bg-fill" />
        </li>
      ))}
    </ul>
  );

  return (
    // tabIndex: lets keyboard users focus the strip, which pauses it (WCAG 2.2.2).
    <section
      ref={box}
      aria-label={label}
      tabIndex={0}
      className="border-t border-line focus-visible:outline-offset-[-3px]"
    >
      <div className="overflow-hidden py-3.5 [contain:paint]">
        <div ref={track} className="flex w-max will-change-transform motion-reduce:w-auto motion-reduce:px-6">
          {list(false)}
          {list(true)}
        </div>
      </div>
    </section>
  );
}
