import type { ComponentProps } from "react";

// Surface card: 1px line border, radius 20, padding 48 (24 on phones).
export function Card({ className = "", ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={`rounded-card border border-line bg-surface p-6 sm:p-12 ${className}`} />;
}

export function CardArticle({ className = "", ...rest }: ComponentProps<"article">) {
  return <article {...rest} className={`rounded-card border border-line bg-surface p-6 sm:p-12 ${className}`} />;
}
