import { site } from "@/data/site";
import { localeMeta, type Dictionary, type Locale } from "@/i18n";
import { MailIcon } from "./icons";
import { Button } from "./ui/Button";

// Closing call to action: an ink block in light mode, a surface block in dark mode.
// The inner wrapper always uses the dark tokens, so text and the ember-red line
// stay readable on the dark block in both themes.

type Props = { t: Dictionary; other: Locale; o: Dictionary };

export function Contact({ t, other, o }: Props) {
  return (
    <section aria-labelledby="contact-title" className="mx-auto max-w-page px-6 py-24 sm:py-32">
      <div className="rounded-panel bg-ink dark:border dark:border-line dark:bg-surface">
        <div data-theme="dark" className="flex flex-wrap items-center justify-between gap-10 px-6 py-14 sm:px-14 sm:py-16">
          <div className="min-w-0 flex-[1_1_480px]">
            <h2 id="contact-title" className="text-h2 text-balance text-ink">
              {t.contact.title}
            </h2>
            <p
              lang={other}
              dir={localeMeta[other].dir}
              className={`mt-4 text-[clamp(1.375rem,1.1rem+1vw,1.75rem)] font-semibold text-accent ${
                other === "ar" ? "text-left font-sans" : "text-right font-display"
              }`}
            >
              {o.contact.echo}
            </p>
            <p className="mt-4 max-w-[36rem] text-lead text-body">{t.contact.body}</p>
          </div>
          <Button href={`mailto:${site.email}`} className="min-h-14 px-7">
            <MailIcon className="size-5" />
            {site.email}
          </Button>
        </div>
      </div>
    </section>
  );
}
