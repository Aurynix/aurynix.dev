import type { Dictionary } from "@/i18n";

// Dividers between cells: 2 columns on phones and tablets, 4 from lg.
// A cell that starts a row gets no start padding, so text lines up with the page.
const cellBorders = (i: number) =>
  [
    "border-line",
    i % 2 === 1 ? "border-s ps-5 sm:ps-8" : "pe-5 sm:pe-8",
    i >= 2 ? "max-lg:border-t" : "",
    i === 2 ? "lg:border-s lg:ps-8" : "",
  ].join(" ");

// Results band. The figures and labels are in src/i18n/ (each from a product README).
export function Metrics({ t }: { t: Dictionary }) {
  return (
    <section aria-label={t.metricsLabel} className="border-y border-line bg-sunk">
      <ul className="mx-auto grid max-w-page grid-cols-2 px-6 lg:grid-cols-4">
        {t.metrics.map((m, i) => (
          <li key={m.value} className={`flex flex-col py-9 sm:py-11 ${cellBorders(i)}`}>
            {/* dir="ltr" keeps "1 GiB" and "850+" in reading order inside right-to-left pages. */}
            <p dir="ltr" className="font-display text-[clamp(2.5rem,1.9rem+2vw,3.5rem)] leading-none font-extrabold tracking-[-0.03em] text-accent rtl:text-end">
              {m.value}
            </p>
            <p className="mt-3 text-[15px] leading-snug text-body">{m.label}</p>
            <p className="label-mono mt-3 text-muted">{m.product}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
