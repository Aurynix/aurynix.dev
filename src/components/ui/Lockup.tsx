import Image from "next/image";

// The Aurynix logo (Logo 2.0, stitched letters). Both colour versions are in
// the page; CSS shows the one that matches <html data-theme>, so the right logo
// is there on first paint.

const files = {
  en: { light: "aurynix-lockup-light", dark: "aurynix-lockup-dark", w: 512.818, h: 150 },
  // TODO(logo): stand-in until the designer sends an Arabic lockup. It is the
  // new monogram next to the Arabic word from the previous logo.
  ar: { light: "aurynix-lockup-ar-light", dark: "aurynix-lockup-ar-dark", w: 418.46, h: 150 },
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
