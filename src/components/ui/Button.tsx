import type { ComponentProps, ReactNode } from "react";

// Pill buttons and the text link. Always rendered as <a> when there is an href.
// primary: red pill · secondary: 1.5px border pill · ink: dark pill (header CTA) · text: accent link

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 font-sans font-semibold whitespace-nowrap transition-colors";

const variants = {
  primary: `${base} rounded-full bg-accent px-6 text-copy text-on-accent hover:bg-ink hover:text-bg`,
  secondary: `${base} rounded-full border-[1.5px] border-ink px-6 text-copy text-ink hover:bg-ink hover:text-bg`,
  ink: `${base} rounded-full bg-ink px-5 text-[15px] text-bg hover:bg-accent hover:text-on-accent`,
  text: `${base} rounded-full text-[15px] text-accent underline-offset-4 hover:underline`,
} as const;

export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "primary", extra = "") => `${variants[variant]} ${extra}`;

type Props = { variant?: ButtonVariant; children: ReactNode; className?: string } & (
  | ({ href: string } & Omit<ComponentProps<"a">, "className">)
  | ({ href?: undefined } & Omit<ComponentProps<"button">, "className">)
);

export function Button({ variant = "primary", className = "", children, ...rest }: Props) {
  const cls = buttonClass(variant, className);
  if (rest.href !== undefined) {
    return (
      <a {...(rest as ComponentProps<"a">)} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" {...(rest as ComponentProps<"button">)} className={cls}>
      {children}
    </button>
  );
}
