// English copy for the whole page. ar.ts must have the same shape (TypeScript checks it).
// Product copy lives with each product in src/data/products.ts.
// Each page shows one language only: the English page uses this file, the
// Arabic page uses ar.ts.

export const en = {
  meta: {
    title: "Aurynix — Built carefully. Shipped for real.",
    description:
      "Aurynix builds software: backends, full-stack apps, AI and machine learning, data, computer vision and technical content. Its own products, Pulse, Nexus and Apex, run live in production.",
  },

  skipLink: "Skip to content",

  header: {
    navLabel: "Main",
    products: "Products",
    how: "How it's built",
    learn: "Learn",
    github: "GitHub",
    contact: "Get in touch",
    /** Label of the globe (language) button: tooltip and screen-reader name. */
    switchLanguage: "Switch to Arabic (العربية)",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  /** Theme button: tooltip, and its spoken name in each mode. */
  theme: {
    title: "Change theme: auto, light or dark",
    auto: "Theme: auto, follows your device",
    light: "Theme: light",
    dark: "Theme: dark",
  },

  hero: {
    allLive: (n: number) => `${n} live products · open for new projects`,
    someLive: (n: number) => `${n} live in production · open for new projects`,
    headline: "Built carefully.",
    headlineAccent: "Shipped for real.",
    description:
      "Aurynix builds software: backends and full-stack apps, AI and machine learning, data, computer vision and technical content. Everything ships with tests, monitoring and real deployment behind it.",
    cta: "Explore the products",
    github: "View on GitHub",
  },

  // Every figure comes from a product README; update both together.
  metricsLabel: "Results",

  /** Moving strip under the hero: the kinds of things Aurynix builds. Pauses on hover. */
  services: {
    label: "What we build",
    items: [
      "Backend systems & APIs",
      "Full-stack web apps",
      "AI assistants & agents",
      "Chat with your documents",
      "Machine learning models",
      "Lead scoring & prediction",
      "Data pipelines",
      "Dashboards & reports",
      "Computer vision",
      "Telegram & web bots",
      "Automations & integrations",
      "Technical videos & tutorials",
    ],
  },
  metrics: [
    { value: "2.2×", label: "more buyers found than random ordering", product: "Apex" },
    { value: "43%", label: "of buyers sit in the top 20% of scored leads", product: "Apex" },
    { value: "850+", label: "automated tests run in CI on every change", product: "Pulse" },
    { value: "1 GiB", label: "of RAM runs the whole stack: six services", product: "Pulse" },
  ],

  products: {
    eyebrow: "The products",
    title: "Products that help teams act on the right thing first.",
    liveApp: "Live app",
    apiDocs: "API docs",
    watchDemo: "Watch demo",
    github: "GitHub",
    screenshot: "See the real app",
    close: "Close",
    /** Screen-reader text appended to each link so it makes sense on its own. */
    linkFor: (name: string) => ` for ${name}`,
    repoFor: (name: string) => ` repository for ${name}`,
    status: { live: "Live", beta: "Beta", soon: "Coming soon" },
  },

  /** Text inside the product illustrations. */
  visuals: {
    pulse: {
      label: (scores: number[]) =>
        `Lead board: 64 leads, five highlighted to act on first, scored ${scores.join(", ")}.`,
      title: "Every lead is a move",
      legend: "act on these first",
    },
    nexus: {
      label: "Example chat: Nexus asks for approval before adding a meeting to the calendar.",
      request: "Add “Aurynix Team Sync” tomorrow at 6 PM and invite the team.",
      waiting: "Waiting for your approval",
      question: "Add to your calendar?",
      event: "Aurynix Team Sync",
      when: "Tomorrow · 6:00 PM",
      guests: "Guests: the team",
      approve: "Approve",
      cancel: "Cancel",
      source: "Source: team-handbook.pdf · p. 4",
    },
    apex: {
      title: "Call the top 20% of leads · buyers reached",
      random: "Random order",
      ranked: "Ranked by Apex",
      result: "2.2× more buyers for the same effort.",
    },
  },

  how: {
    eyebrow: "How it's built",
    title: "Shipping AI is 30% the model. The other 70% is what keeps it running.",
    model: "Model 30%",
    rest: "Everything around it 70%",
    pillars: {
      evaluation: {
        title: "Evaluation",
        body: "Leakage audits, calibration and held-out tests before a model goes live.",
      },
      monitoring: {
        title: "Monitoring",
        body: "Drift checks and live performance tracked against the original test results.",
      },
      security: {
        title: "Security",
        body: "Human approval for risky actions, prompt-injection defences, encrypted tokens.",
      },
      deployment: {
        title: "Deployment",
        body: "Dockerised services, CI on every pull request, and lean infrastructure.",
      },
    },
  },

  learn: {
    eyebrow: "Learn",
    title: "Free lessons from the people who build it.",
    tags: ["Free", "In Arabic", "Real project"],
    seriesName: "The Data Journey",
    description:
      "A free Arabic video series built around one real project on the Olist e-commerce dataset, from your first spreadsheet to production data pipelines.",
    thumbnailAlt: "The Data Journey: from data analyst to data engineer. A free Arabic series with Yazan Al-Sedih",
    episodeCount: (n: number, planned: number) => `${n} of ${planned} episodes`,
    episodesLabel: "Start here: the first episodes",
    allEpisodes: (planned: number) => `All ${planned} episodes on YouTube`,
    // Keep in sync with the channel's upload schedule.
    schedule: "New episodes every Sunday & Thursday, 6 PM",
    watch: "Watch the series",
    subscribe: "Subscribe",
  },

  contact: {
    title: "Have something you want built?",
    body: "A backend, a web app, an AI feature or a data project: tell us what you need, and we'll get back to you.",
  },

  footer: {
    navLabel: "Footer",
    founded: "founded by Yazan Al-Sedih",
    portfolio: "Founder's portfolio",
    youtube: "YouTube",
  },
};

export type Dictionary = typeof en;
