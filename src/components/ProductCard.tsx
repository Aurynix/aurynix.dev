import type { ReactNode } from "react";
import type { LocalizedProduct } from "@/data/products";
import type { Dictionary } from "@/i18n";
import { ScreenshotDialog } from "./ScreenshotDialog";
import { ExternalIcon, GitHubIcon, PlayIcon } from "./icons";
import { Badge } from "./ui/Badge";
import { buttonClass } from "./ui/Button";
import { BulletList } from "./ui/BulletList";
import { CardArticle } from "./ui/Card";
import { ApprovalMock } from "./visuals/ApprovalMock";
import { LeadBoard } from "./visuals/LeadBoard";
import { HOT_SCORES } from "./visuals/leadBoardData";
import { LiftBars } from "./visuals/LiftBars";

type Props = { product: LocalizedProduct; index: number; t: Dictionary };

const smallSecondary = buttonClass("secondary", "px-5 text-[15px]");
const textLink =
  "inline-flex min-h-11 items-center gap-2 rounded-full text-[15px] font-semibold text-accent underline-offset-4 hover:underline";

/** The illustration for each product; products without one show their screenshot instead. */
function visualFor(slug: string, v: Dictionary["visuals"]): ReactNode {
  switch (slug) {
    case "pulse":
      return <LeadBoard label={v.pulse.label(HOT_SCORES)} title={v.pulse.title} legend={v.pulse.legend} />;
    case "nexus":
      return <ApprovalMock t={v.nexus} />;
    case "apex":
      return <LiftBars t={v.apex} />;
    default:
      return null;
  }
}

export function ProductCard({ product, index, t }: Props) {
  const { name, tagline, description, highlights, status, image, imageAlt, links, note } = product;
  const p = t.products;
  const flip = index % 2 === 1; // illustration alternates sides on wide screens
  const number = String(index + 1).padStart(2, "0");
  const headingId = `product-${product.slug}`;
  const visual = visualFor(product.slug, t.visuals);

  return (
    <CardArticle
      aria-labelledby={headingId}
      className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-14 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <p className="label-mono text-muted">
            <span dir="ltr">{number}</span> · {tagline}
          </p>
          <Badge tone={status === "live" ? "live" : "neutral"}>{p.status[status]}</Badge>
        </div>
        <h3 id={headingId} className="mt-4 text-h3 text-ink">
          {name}
        </h3>
        <p className="mt-4 text-copy text-body">{description}</p>

        {highlights.length > 0 && <BulletList items={highlights} className="mt-6" />}

        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {links.app && (
            <a href={links.app} className={buttonClass("primary", "px-5 text-[15px]")}>
              {p.liveApp} <ExternalIcon className="size-4" />
              <span className="sr-only">{p.linkFor(name)}</span>
            </a>
          )}
          {links.demo && (
            <a href={links.demo} className={smallSecondary}>
              <PlayIcon className="size-4" /> {p.watchDemo}
              <span className="sr-only">{p.linkFor(name)}</span>
            </a>
          )}
        </div>
        {/* The text links stay together: beside the screenshot button if they fit, else below it. */}
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <ScreenshotDialog
            {...image}
            alt={imageAlt}
            label={p.screenshot}
            closeLabel={p.close}
            productName={name}
          />
          {(links.docs || links.github) && (
            <div className="flex flex-wrap items-center gap-x-5">
              {links.docs && (
                <a href={links.docs} className={textLink}>
                  {p.apiDocs} <ExternalIcon className="size-4" />
                  <span className="sr-only">{p.linkFor(name)}</span>
                </a>
              )}
              {links.github && (
                <a href={links.github} className={textLink}>
                  <GitHubIcon className="size-4" /> {p.github}
                  <span className="sr-only">{p.repoFor(name)}</span>
                </a>
              )}
            </div>
          )}
        </div>

        {note && <p className="mt-2 text-sm text-muted">{note}</p>}
      </div>

      <div className="min-w-0 rounded-[16px] bg-sand/50 p-6 sm:p-10">
        {visual ?? (
          // eslint-disable-next-line @next/next/no-img-element -- fallback for products without an illustration
          <img src={image.light} width={image.width} height={image.height} alt={imageAlt} className="h-auto w-full rounded-field" />
        )}
      </div>
    </CardArticle>
  );
}
