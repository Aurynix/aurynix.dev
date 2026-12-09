import type { ReactNode } from "react";

// Mono label in red (olive is kept for "Live" only), then the H2. Optional Arabic (or other) line under it.
type Props = { id: string; label: string; title: ReactNode; sub?: ReactNode; className?: string };

export function SectionHeader({ id, label, title, sub, className = "" }: Props) {
  return (
    <div className={className}>
      <p className="label-mono text-accent">{label}</p>
      <h2 id={id} className="mt-4 max-w-[820px] text-h2 text-balance text-ink">
        {title}
      </h2>
      {sub}
    </div>
  );
}
