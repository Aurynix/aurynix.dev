import type { Dictionary } from "@/i18n";
import { SectionHeader } from "./ui/SectionHeader";

const PILLARS = ["evaluation", "monitoring", "security", "deployment"] as const;

// 10 stitch blocks: 3 for the model, 7 for everything around it.
const BLOCKS = Array.from({ length: 10 }, (_, i) => i < 3);

export function HowItsBuilt({ t }: { t: Dictionary }) {
  return (
    <section id="how" aria-labelledby="how-title" className="mx-auto max-w-page px-6 pt-24 sm:pt-32">
      <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <SectionHeader id="how-title" label={t.how.eyebrow} title={t.how.title} />
        <div aria-hidden>
          <div className="grid grid-cols-10 gap-1.5">
            {BLOCKS.map((model, i) => (
              <span key={i} className={`h-7 rounded-[3px] ${model ? "bg-muted" : "bg-accent"}`} />
            ))}
          </div>
          <div className="label-mono mt-3 grid grid-cols-10 text-muted">
            <span className="col-span-3">{t.how.model}</span>
            <span className="col-span-7 text-end">{t.how.rest}</span>
          </div>
        </div>
      </div>

      <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((key, i) => (
          <li key={key} className="border-t-[3px] border-ink pt-6">
            <p dir="ltr" className="label-mono text-accent rtl:text-end">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 text-2xl font-bold text-ink">{t.how.pillars[key].title}</h3>
            <p className="mt-3 text-copy text-body">{t.how.pillars[key].body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
