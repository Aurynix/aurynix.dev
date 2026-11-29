import Image from "next/image";
import { dataJourney, episodeUrl, youtube } from "@/data/learn";
import type { Dictionary, Locale } from "@/i18n";
import { CalendarIcon, ExternalIcon, PlayIcon, YouTubeIcon } from "./icons";

type Props = { lang: Locale; t: Dictionary };

const secondaryLink =
  "inline-flex min-h-11 items-center gap-1.5 rounded-btn border border-line-strong px-4 text-[15px] font-semibold text-ink hover:border-accent";

export function Learn({ lang, t }: Props) {
  const l = t.learn;
  const { episodes } = dataJourney;

  return (
    <section id="learn" aria-labelledby="learn-title" className="mx-auto max-w-page px-6 pt-24">
      <p className="text-sm font-bold tracking-[0.14em] text-accent-text">{l.eyebrow}</p>
      <h2
        id="learn-title"
        className="mt-3 max-w-[760px] text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] text-balance sm:text-5xl"
      >
        {l.title}
      </h2>

      <article
        aria-labelledby="series-title"
        className="mt-14 flex flex-wrap items-start gap-10 rounded-card border border-line bg-surface p-6 sm:p-10 lg:gap-12"
      >
        <a
          href={dataJourney.playlist}
          className="group relative block min-w-0 flex-[1_1_420px] overflow-hidden rounded-frame shadow-frame"
        >
          <Image
            src={dataJourney.thumbnail}
            alt={l.thumbnailAlt}
            width={1280}
            height={720}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          {/* Physical left: the thumbnail is not mirrored, and its title sits on the right. */}
          <span className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
          <span className="absolute bottom-4 left-4 grid size-14 place-items-center rounded-full bg-accent text-accent-ink shadow-glow transition-transform group-hover:scale-110">
            <PlayIcon className="size-6 translate-x-0.5" />
          </span>
          <span className="absolute end-3 bottom-3 rounded-lg bg-black/75 px-2.5 py-1 text-[13px] font-semibold text-white">
            {l.episodeCount(episodes.length)}
          </span>
          <span className="sr-only">{l.watch}</span>
        </a>

        <div className="min-w-0 flex-[1_1_380px]">
          <div className="flex flex-wrap gap-2">
            {l.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-accent-soft px-3 py-1 text-[13px] font-semibold text-accent-text"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 id="series-title" className="mt-3.5 text-4xl font-extrabold tracking-[-0.03em]">
            {l.seriesName}
          </h3>
          <p className="mt-1.5 text-lg font-semibold text-ink-2">{l.seriesTagline}</p>
          <p className="mt-3.5 text-lg leading-relaxed text-muted">{l.description}</p>

          <ol className="mt-6 flex flex-col gap-2" aria-label={l.episodesLabel}>
            {episodes.map((ep, i) => (
              <li key={ep.videoId}>
                <a
                  href={episodeUrl(ep.videoId)}
                  className="flex min-h-12 items-center gap-3.5 rounded-btn border border-line px-4 py-2.5 hover:border-accent"
                >
                  <span className="w-6 flex-none text-sm font-bold text-subtle tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 font-semibold text-ink">{ep.title[lang]}</span>
                  <span className="flex-none text-sm text-subtle tabular-nums">{ep.duration}</span>
                </a>
              </li>
            ))}
          </ol>

          <p className="mt-2 flex items-start gap-3.5 rounded-btn border border-dashed border-line-strong px-4 py-3 text-[15px] text-muted">
              <CalendarIcon className="mt-0.5 size-5 flex-none text-accent-text" />
              <span>
                <span className="font-semibold text-ink">{l.moreComing}</span> {l.schedule}
              </span>
            </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <a
              href={dataJourney.playlist}
              className="inline-flex min-h-11 items-center gap-2 rounded-btn bg-accent px-4 text-[15px] font-semibold text-accent-ink hover:bg-accent-hover"
            >
              <PlayIcon className="size-4" /> {l.watch}
            </a>
            <a href={youtube.subscribe} className={secondaryLink}>
              <YouTubeIcon className="size-[18px] text-[#ff0033]" /> {l.subscribe}{" "}
              <ExternalIcon className="size-4" />
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}
