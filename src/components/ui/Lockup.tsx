import Image from "next/image";

// The Aurynix logo in the header and footer (Logo 2.0, small-size files with
// heavier stitches, for 24–60 px). Larger uses (hero, link previews) use the
// regular files directly. Both colour versions are in the page; CSS shows the
// one that matches <html data-theme>, so the right logo is there on first paint.

const files = {
  en: { light: "aurynix-lockup-small-light", dark: "aurynix-lockup-small-dark", w: 512.818, h: 150 },
  ar: { light: "aurynix-lockup-ar-small-light", dark: "aurynix-lockup-ar-small-dark", w: 469.56, h: 150 },
} as const;

type Props = {
  variant?: keyof typeof files;
  /** Rendered height in px; width follows the logo's proportions. */
  height?: number;
  priority?: boolean;
  className?: string;
};

export function Lockup({ variant = "en", height = 42, priority, className = "" }: Props) {
  const f = files[variant];
  const width = Math.round((f.w / f.h) * height);

  return (
    <span className={`inline-flex shrink-0 ${className}`}>
      <Image
        src={`/brand/${f.light}.svg`}
        alt="Aurynix"
        width={width}
        height={height}
        priority={priority}
        className="dark:hidden"
      />
      <Image
        src={`/brand/${f.dark}.svg`}
        alt="Aurynix"
        width={width}
        height={height}
        priority={priority}
        className="hidden dark:block"
      />
    </span>
  );
}
