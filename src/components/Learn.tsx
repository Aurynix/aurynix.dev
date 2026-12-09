import Image from "next/image";
import { dataJourney, episodeUrl, youtube } from "@/data/learn";
import type { Dictionary, Locale } from "@/i18n";
import { ExternalIcon, PlayIcon, YouTubeIcon } from "./icons";
import { buttonClass } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { SectionHeader } from "./ui/SectionHeader";

type Props = { lang: Locale; t: Dictionary };

export function Learn({ lang, t }: Props) {
  const l = t.learn;
  const { episodes, planned } = dataJourney;
  // The series is watched in order, so the first few are listed as the place to start;
  // the rest are one click away in the playlist.
  const first = episodes.slice(0, 3).map((ep, i) => ({ ...ep, number: i + 1 }));
  // The series is in Arabic, so its Arabic name leads on both pages.

  return (
    <section id="learn" aria-labelledby="learn-title" className="mt-24 border-y border-line bg-sunk sm:mt-32">
      <div className="mx-auto max-w-page px-6 pt-16 pb-12 sm:pt-20 sm:pb-12">
        <SectionHeader id="learn-title" label={l.eyebrow} title={l.title} />

        <article
          aria-labelledby="series-title"
          className="mt-10 grid items-start gap-x-10 gap-y-6 rounded-card border border-line bg-bg p-5 sm:p-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
        >
          {/* Title and tags share one row across the card, above the cover and the text. */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 lg:col-span-2">
            <h3 id="series-title" className="text-h3 text-ink">
              {l.seriesName}
            </h3>
            <div className="flex flex-wrap gap-2">
              {l.tags.map((tag) => (
                <Badge key={tag} tone="hot">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <a href={dataJourney.playlist} className="group relative block overflow-hidden rounded-[16px] border border-line lg:self-center">
            <Image
              src={dataJourney.thumbnail}
              alt={l.thumbnailAlt}
              width={1280}
              height={720}
              sizes="(min-width: 1024px) 660px, 100vw"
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
            <p className="text-[15px] leading-relaxed text-body">{l.description}</p>

            <ol className="mt-4 divide-y divide-line border-y border-line" aria-label={l.episodesLabel}>
              {first.map((ep) => (
                <li key={ep.videoId}>
                  <a href={episodeUrl(ep.videoId)} className="group flex min-h-11 items-center gap-4 py-2.5">
                    <span dir="ltr" className="w-6 flex-none font-mono text-sm text-accent">
                      {String(ep.number).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 font-semibold text-ink underline-offset-4 group-hover:underline">
                      {ep.title[lang]}
                    </span>
                    <span dir="ltr" className="flex-none font-mono text-sm text-muted">
                      {ep.duration}
                    </span>
                  </a>
                </li>
              ))}
            </ol>

            <a
              href={dataJourney.playlist}
              className="mt-3 inline-flex min-h-6 items-center gap-1.5 text-[15px] font-semibold text-accent underline-offset-4 hover:underline"
            >
              {l.allEpisodes(planned)}
              <span aria-hidden className="inline-block rtl:-scale-x-100">
                →
              </span>
            </a>
            <p className="mt-1 text-[15px] text-muted">{l.schedule}</p>

            <div className="mt-5 flex flex-wrap gap-2.5">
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
