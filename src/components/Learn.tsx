import Image from "next/image";
import { dataJourney, episodeUrl, youtube } from "@/data/learn";
import { getDictionary, type Dictionary, type Locale } from "@/i18n";
import { CalendarIcon, ExternalIcon, PlayIcon, YouTubeIcon } from "./icons";
import { buttonClass } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { SectionHeader } from "./ui/SectionHeader";

type Props = { lang: Locale; t: Dictionary };

export function Learn({ lang, t }: Props) {
  const l = t.learn;
  const { episodes } = dataJourney;
  // The series is in Arabic, so its Arabic name leads on both pages.
  const arName = getDictionary("ar").learn.seriesName;
  const enName = getDictionary("en").learn.seriesName;

  return (
    <section id="learn" aria-labelledby="learn-title" className="mt-24 border-y border-line bg-sunk sm:mt-32">
      <div className="mx-auto max-w-page px-6 py-20 sm:py-28">
        <SectionHeader id="learn-title" label={l.eyebrow} title={l.title} />

        <article
          aria-labelledby="series-title"
          className="mt-14 grid items-start gap-10 rounded-card border border-line bg-surface p-6 sm:p-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14"
        >
          <a href={dataJourney.playlist} className="group relative block overflow-hidden rounded-[16px]">
            <Image
              src={dataJourney.thumbnail}
              alt={l.thumbnailAlt}
              width={1280}
              height={720}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
            />
            {/* Physical left: the thumbnail is not mirrored, and its title sits on the right. */}
            <span className="absolute bottom-4 left-4 grid size-14 place-items-center rounded-full bg-accent text-on-accent transition-transform group-hover:scale-110 motion-reduce:transition-none">
              <PlayIcon className="size-6 translate-x-0.5" />
            </span>
            <span className="label-mono absolute end-3 bottom-3 rounded-full bg-ink px-3 py-1.5 text-bg">
              {l.episodeCount(episodes.length)}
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
            <h3 id="series-title" className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span lang="ar" dir="rtl" className="font-ar-display text-[clamp(2.25rem,1.8rem+1.6vw,3rem)] leading-[1.3] font-bold text-ink">
                {arName}
              </span>
              <span lang="en" className="font-display text-2xl font-bold text-muted">
                {enName}
              </span>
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
                <span className="font-semibold text-ink">{l.moreComing}</span> {l.schedule}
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
