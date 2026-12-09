import Image from "next/image";
import { dataJourney, episodeUrl, youtube } from "@/data/learn";
import type { Dictionary, Locale } from "@/i18n";
import { CalendarIcon, ExternalIcon, PlayIcon, YouTubeIcon } from "./icons";
import { buttonClass } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { SectionHeader } from "./ui/SectionHeader";

type Props = { lang: Locale; t: Dictionary };

export function Learn({ lang, t }: Props) {
  const l = t.learn;
  const { episodes, planned } = dataJourney;
  const left = Math.max(planned - episodes.length, 0);
  // The series is in Arabic, so its Arabic name leads on both pages.

  return (
    <section id="learn" aria-labelledby="learn-title" className="mt-24 border-y border-line bg-sunk sm:mt-32">
      <div className="mx-auto max-w-page px-6 pt-20 pb-14 sm:pt-28 sm:pb-16">
        <SectionHeader id="learn-title" label={l.eyebrow} title={l.title} />

        <article
          aria-labelledby="series-title"
          className="mt-14 grid items-start gap-10 rounded-card border border-line bg-bg p-6 sm:p-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14"
        >
          <a href={dataJourney.playlist} className="group relative block overflow-hidden rounded-[16px] border border-line lg:self-center">
            <Image
              src={dataJourney.thumbnail}
              alt={l.thumbnailAlt}
              width={1280}
              height={720}
              sizes="(min-width: 1024px) 620px, 100vw"
              className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
            />
            {/* In the cover's empty lower band, between the chart (left) and the text (right).
                Physical positions: the cover is not mirrored on the Arabic page. */}
            <span className="absolute bottom-2 left-[47%] grid size-9 -translate-x-1/2 place-items-center rounded-full bg-fill text-on-fill transition-transform group-hover:scale-110 motion-reduce:transition-none sm:bottom-4 sm:size-14">
              <PlayIcon className="size-4 translate-x-0.5 sm:size-6" />
            </span>
            {/* Hidden on phones, where it would cover the cover's text; the list below shows the episodes. */}
            <span className="label-mono absolute right-3 bottom-3 rounded-full bg-ink px-3 py-1.5 text-bg max-sm:hidden">
              {l.episodeCount(episodes.length, planned)}
            </span>
            <span className="sr-only">{l.watch}</span>
          </a>

          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              {l.tags.map((tag) => (
                <Badge key={tag} tone="hot">
                  {tag}
                </Badge>
              ))}
            </div>
            <h3 id="series-title" className="mt-5 text-h3 text-ink">
              {l.seriesName}
            </h3>
            <p className="mt-2 text-lead font-semibold text-body">{l.seriesTagline}</p>
            <p className="mt-4 text-copy text-body">{l.description}</p>

            <ol className="mt-7 flex flex-col gap-2" aria-label={l.episodesLabel}>
              {episodes.map((ep, i) => (
                <li key={ep.videoId}>
                  <a
                    href={episodeUrl(ep.videoId)}
                    className="flex min-h-12 items-center gap-4 rounded-field border border-line px-4 py-2.5 hover:border-ink"
                  >
                    <span dir="ltr" className="w-6 flex-none font-mono text-sm text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 font-semibold text-ink">{ep.title[lang]}</span>
                    <span dir="ltr" className="flex-none font-mono text-sm text-muted">
                      {ep.duration}
                    </span>
                  </a>
                </li>
              ))}
            </ol>

            <p className="mt-2 flex items-start gap-3.5 rounded-field border border-dashed border-muted/50 px-4 py-3 text-[15px] text-body">
              <CalendarIcon className="mt-0.5 size-5 flex-none text-accent" />
              <span>
                <span className="font-semibold text-ink">{l.moreComing(left)}</span> {l.schedule}
              </span>
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <a href={dataJourney.playlist} className={buttonClass("primary", "px-5 text-[15px]")}>
                <PlayIcon className="size-4" /> {l.watch}
              </a>
              <a href={youtube.subscribe} className={buttonClass("secondary", "px-5 text-[15px]")}>
                <YouTubeIcon className="size-[18px]" /> {l.subscribe} <ExternalIcon className="size-4" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
