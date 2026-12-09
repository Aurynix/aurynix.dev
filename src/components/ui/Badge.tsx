import type { ReactNode } from "react";

// live: olive, only for "live"/"success" · hot: red accent · neutral: everything else.
const tones = {
  live: "bg-live-bg text-live",
  hot: "bg-accent-soft text-accent",
  neutral: "bg-sunk text-muted",
} as const;

export type BadgeTone = keyof typeof tones;

export function Badge({ tone = "neutral", children, className = "" }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return (
    <span className={`label-mono inline-flex items-center gap-2 rounded-full px-3 py-1.5 ${tones[tone]} ${className}`}>
      {tone === "live" && <span aria-hidden>●</span>}
      {children}
    </span>
  );
}
