"use client";

import Image from "next/image";
import { useRef } from "react";

// "See the real app": a thumbnail button that opens the product's real screenshot in a modal <dialog>
// (Escape, the close button or a click outside closes it; focus returns to the link).
// The backdrop colour is the dark --bg written out: ::backdrop does not reliably see CSS variables.

type Props = {
  light: string;
  dark: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  closeLabel: string;
  productName: string;
};

export function ScreenshotDialog({ light, dark, width, height, alt, label, closeLabel, productName }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const shots = [
    { src: light, show: "dark:hidden" },
    { src: dark, show: "hidden dark:block" },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="group inline-flex items-center gap-3 rounded-[8px] text-start text-[15px] font-semibold text-accent underline-offset-4 hover:underline"
      >
        {/* Decorative: the label and product name already say what this opens. */}
        {shots.map(({ src, show }) => (
          <Image
            key={src}
            src={src}
            width={120}
            height={75}
            alt=""
            sizes="120px"
            loading="lazy"
            className={`h-[75px] w-[120px] shrink-0 rounded-[8px] border border-line transition-colors group-hover:border-accent ${show}`}
          />
        ))}
        {label}
        <span className="sr-only">: {productName}</span>
      </button>
      <dialog
        ref={ref}
        aria-label={`${productName}: ${alt}`}
        onClick={(e) => e.target === ref.current && ref.current.close()}
        className="m-auto w-[min(1200px,calc(100vw-2rem),calc((100dvh-8rem)*1.6))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-[rgb(20_16_14/0.8)]"
      >
        <div className="flex justify-end pb-2">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label={closeLabel}
            title={closeLabel}
            className="inline-flex size-11 items-center justify-center rounded-full bg-surface text-ink"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="size-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        {/* Both are lazy, so only the one for the current theme is downloaded. */}
        {shots.map(({ src, show }) => (
          <Image
            key={src}
            src={src}
            width={width}
            height={height}
            alt={alt}
            sizes="(min-width: 1232px) 1200px, 100vw"
            loading="lazy"
            className={`h-auto w-full rounded-card border border-line ${show}`}
          />
        ))}
      </dialog>
    </>
  );
}
