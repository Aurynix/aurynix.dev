// The free YouTube series shown in the "Learn" section.
// The series is ongoing: when a new episode goes public, add it to `episodes` (newest last).

import type { Locale } from "@/i18n";

export const youtube = {
  channel: "https://www.youtube.com/@aurynixdev",
  /** Opens YouTube's subscribe confirmation for the channel. */
  subscribe: "https://www.youtube.com/@aurynixdev?sub_confirmation=1",
} as const;

type Episode = { videoId: string; duration: string; title: Record<Locale, string> };

const playlistId = "PLCrS4DddAVoc";

export const dataJourney = {
  playlist: `https://www.youtube.com/playlist?list=${playlistId}`,
  /** Series cover (1280×720). */
  thumbnail: "/learn/data-journey-cover-2.png",
  episodes: [
    {
      videoId: "bB9zBMttS1w",
      duration: "3:02",
      title: { en: "What is data analysis?", ar: "شو يعني تحليل بيانات؟" },
    },
    {
      videoId: "u-GXnP_THZI",
      duration: "2:46",
      title: { en: "The data analysis roadmap", ar: "خارطة طريق تحليل البيانات" },
    },
    {
      videoId: "LZ3birF42bo",
      duration: "2:36",
      title: { en: "Cleaning your data in Excel", ar: "تنظيف البيانات بالـ Excel" },
    },
    {
      videoId: "QYxS-SRYQ5o",
      duration: "2:21",
      title: { en: "Pivot tables and asking the right questions", ar: "الـ Pivot Tables والأسئلة الصح" },
    },
    {
      videoId: "xcqNgvi1dqY",
      duration: "2:15",
      title: { en: "Learn SQL from scratch", ar: "تعلم SQL من الصفر" },
    },
  ] satisfies Episode[],
  /** Episodes planned for the whole series. */
  planned: 27,
};

export const episodeUrl = (videoId: string) =>
  `https://www.youtube.com/watch?v=${videoId}&list=${playlistId}`;
