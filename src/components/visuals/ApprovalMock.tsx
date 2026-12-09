import type { Dictionary } from "@/i18n";

// Nexus: a chat request and the approval card Nexus shows before acting.
// Illustration only: the "buttons" are not interactive.

export function ApprovalMock({ t }: { t: Dictionary["visuals"]["nexus"] }) {
  return (
    <figure role="img" aria-label={t.label} className="mx-auto flex w-full max-w-[440px] flex-col gap-4">
      <p className="ms-auto max-w-[85%] rounded-[18px] rounded-ee-[4px] bg-ink px-5 py-3.5 text-[15px] leading-relaxed text-bg">
        {t.request}
      </p>
      <div className="max-w-[92%] rounded-card border border-line bg-surface p-5">
        <p className="label-mono flex items-center gap-2 text-accent">
          <span aria-hidden className="size-2 bg-accent" />
          {t.waiting}
        </p>
        <p className="mt-3 font-display text-xl font-bold text-ink">{t.question}</p>
        <div className="mt-3 flex flex-col gap-1 rounded-field bg-sand px-4 py-3 font-mono text-[13px] leading-relaxed text-body [:lang(ar)_&]:font-sans">
          <span className="font-medium text-ink">{t.event}</span>
          <span>{t.when}</span>
          <span>{t.guests}</span>
        </div>
        <div aria-hidden className="mt-4 flex gap-2">
          <span className="inline-flex min-h-9 items-center rounded-full bg-accent px-4 text-sm font-semibold text-on-accent">
            {t.approve}
          </span>
          <span className="inline-flex min-h-9 items-center rounded-full border-[1.5px] border-ink px-4 text-sm font-semibold text-ink">
            {t.cancel}
          </span>
        </div>
      </div>
      <p className="font-mono text-[12px] text-muted [:lang(ar)_&]:font-sans">{t.source}</p>
    </figure>
  );
}
