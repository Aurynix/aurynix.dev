import { site } from "@/data/site";
import type { Dictionary } from "@/i18n";
import { MailIcon } from "./icons";
import { Button } from "./ui/Button";

// Closing call to action: a solid burgundy block (--fill) in both themes, the
// strongest colour on the page. Text on it uses the on-fill tokens.

type Props = { t: Dictionary };

export function Contact({ t }: Props) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-page px-6 pt-14 pb-24 sm:pt-16 sm:pb-32">
      <div className="rounded-panel bg-fill">
        <div className="flex flex-wrap items-center justify-between gap-10 px-6 py-14 sm:px-14 sm:py-16">
          <div className="min-w-0 flex-[1_1_480px]">
            <h2 id="contact-title" className="text-h2 text-balance text-on-fill">
              {t.contact.title}
            </h2>
            <p className="mt-4 max-w-[36rem] text-lead text-on-fill-muted">{t.contact.body}</p>
          </div>
          <Button href={`mailto:${site.email}`} variant="inverse" className="min-h-14 px-7">
            <MailIcon className="size-5" />
            {site.email}
          </Button>
        </div>
      </div>
    </section>
  );
}
