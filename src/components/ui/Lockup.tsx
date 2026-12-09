import Image from "next/image";

// The Aurynix logo. Both colour versions are in the page; CSS shows the one
// that matches <html data-theme>, so the right logo is there on first paint.

const files = {
  bilingual: { light: "aurynix-lockup-bilingual", dark: "aurynix-lockup-bilingual-on-dark", w: 432.75, h: 76 },
  en: { light: "aurynix-lockup-en", dark: "aurynix-lockup-en-on-dark", w: 309.27, h: 76 },
  // ar-on-dark was made from ar.svg with the same colour swap as the other on-dark files.
  ar: { light: "aurynix-lockup-ar", dark: "aurynix-lockup-ar-on-dark", w: 272.36, h: 80 },
} as const;

type Props = {
  variant?: keyof typeof files;
  /** Rendered height in px; width follows the logo's proportions. */
  height?: number;
  priority?: boolean;
  className?: string;
};

export function Lockup({ variant = "bilingual", height = 34, priority, className = "" }: Props) {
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
