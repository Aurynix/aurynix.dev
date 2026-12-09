<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/aurynix-lockup-dark.svg">
  <img src="public/brand/aurynix-lockup-light.svg" alt="Aurynix" height="72">
</picture>

# aurynix.dev

The Aurynix company website: a single static landing page, in English and Arabic, that explains what Aurynix is, which products it has, and how to open them.

Built with **Next.js 16** (App Router, fully static), **Tailwind CSS 4** and **TypeScript**. Deployed on **Vercel** from `main`.

There is no database, auth or contact form. The only server code is the email auto-reply webhook, and the only client-side JavaScript of our own is the theme button and the moving services strip.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (every route is prerendered as static HTML) |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint |

### Environment variables

None are required. To point the "Live App" links somewhere else (for example a staging demo), copy `.env.example` to `.env.local` and edit the URLs:

```bash
cp .env.example .env.local
```

| Variable | Default |
|---|---|
| `PULSE_APP_URL` | https://pulse.aurynix.dev |
| `NEXUS_APP_URL` | https://nexus.aurynix.dev |
| `APEX_APP_URL` | https://apex.aurynix.dev |

They are read at build time, so restart `npm run dev` or redeploy after changing them. On Vercel, set them under Settings → Environment Variables.

## Project layout

```
src/
  proxy.ts               serves English at /, sends Arabic visitors to /ar, remembers the choice
  app/
    globals.css          imports the brand kit's theme; site-specific CSS only
    [lang]/
      layout.tsx         <html lang dir>, fonts, metadata (title, canonical, hreflang, Open Graph)
      page.tsx           the page: puts the sections in order
      opengraph-image.tsx, twitter-image.tsx   1200×630 social card per language, drawn at build time
    api/inbound/route.ts Resend webhook: auto-reply to mail sent to hello@aurynix.dev
    sitemap.ts           /sitemap.xml
    robots.ts            /robots.txt
    icon.svg, apple-icon.png, favicon.ico, manifest.ts
  assets/fonts/          static TTFs used only by the social card
  assets/og/             headline-ar.png: the Arabic card's headline (regenerate with the script below)
  components/            Header, Hero, ServicesMarquee, Metrics, Products, ProductCard, HowItsBuilt, Learn, Contact, Footer,
                         ThemeToggle (+ theme.ts, helpers matching the kit's no-flash script)
  i18n/
    config.ts            supported languages
    en.ts, ar.ts         all page copy, one file per language
  data/
    site.ts              email, GitHub org, portfolio link
    products.ts          the product list (typed), with each product's text per language
    learn.ts             the YouTube series in the Learn section (playlist, episodes)
public/
  brand/                 Logo 2.0 files copied from the brand kit (npm run brand:sync)
  products/*.webp        product screenshots
  learn/                 series cover
scripts/
  og-arabic-headline.mjs re-renders assets/og/headline-ar.png after hero text changes in ar.ts
  sync-brand.mjs         copies logos/icons from the brand kit; --check runs before every build
```

## Add or change a product

Products are data, not components. To add one:

1. Put a screenshot in `public/products/` (WebP, about 1600 px wide). Convert with, e.g.,
   `magick shot.png -resize 1600x -quality 82 public/products/name.webp`.
2. Add one object to `products` in `src/data/products.ts`, with its text in both languages:

```ts
{
  slug: "orbit",
  name: "Aurynix Orbit",
  status: "beta",                       // "live" | "beta" | "soon"
  image: { src: "/products/orbit.webp", width: 1600, height: 900 },
  links: {
    app: "https://orbit.aurynix.dev",   // "Live App"
    docs: "https://…/docs",             // "API Docs"
    github: "https://github.com/Aurynix/…",
    demo: "https://www.youtube.com/watch?v=…", // "Watch demo"
  },
  order: 4,
  copy: {
    en: {
      tagline: "What it is, in 2–4 words",
      description: "One or two sentences on what it does.",
      highlights: ["Key point one", "Key point two", "Key point three"],
      imageAlt: "Describe the screenshot",
      note: "Optional small print under the links.",
    },
    ar: { /* same fields, in Arabic */ },
  },
}
```

TypeScript fails the build if a language is missing.

Any link you leave out is hidden. Cards are sorted by `order`, and the screenshot alternates sides. The first product is also shown in the hero. The "N products, all live" badge counts `status: "live"` products automatically.

## Add a YouTube episode

The Learn section shows the ongoing Arabic series "رحلة البيانات" (The Data Journey). When an episode goes public, add it to the end of `episodes` in `src/data/learn.ts`:

```ts
{ videoId: "XXXXXXXXXXX", duration: "3:10", title: { en: "English title", ar: "العنوان" } },
```

The episode count badge updates itself. The upload schedule text is `learn.schedule` in `src/i18n/en.ts` and `ar.ts`.

## Languages

The site is in English and Arabic (right-to-left), each at its own URL: English at `https://aurynix.dev/`, Arabic at `https://aurynix.dev/ar`.

- Each language is prerendered as its own static page (`src/app/[lang]`, built as `/en` and `/ar`). `src/proxy.ts` serves the English build at `/`.
- A visitor who opens `/` with a saved Arabic choice, or whose browser prefers Arabic, is sent to `/ar` (temporary redirect, so `/` stays the English page for search engines). Opening `/ar` saves Arabic in a `lang` cookie.
- The globe button switches language in place, without reloading the page: it saves the choice in the `lang` cookie and navigates to `/` or `/ar` inside the app, adding the section being read as `#id` so the other language opens at the same place. Without JavaScript it is a plain link to `/ar` or `/?lang=en` (which saves English, then goes to `/`). Because the cookie is saved before the request, the proxy's redirect for `/` already sees the new choice.
- `/en` links redirect to `/`.
- Each page has its own canonical URL and `hreflang` links to the other (`x-default` is `/`); `sitemap.xml` lists both.
- All page copy is in `src/i18n/en.ts` and `src/i18n/ar.ts`. Product text is in `src/data/products.ts`.
- To add a language: add it to `locales` in `src/i18n/config.ts`, create its dictionary next to `en.ts`, and add its `copy` to each product.

## Theme

The theme follows the device's light/dark setting by default. The button in the header cycles three modes: **Auto** (follows the device, live), then the opposite of what is shown, then the other one, then back to Auto, so the first click always changes the colours. Light and Dark are saved in `localStorage`; Auto clears the saved choice. The icon shows the current mode. A small script in `<head>` (`themeScript` from the brand kit) applies the theme before the page paints, so there is no flash.

## Email auto-reply

Mail to `hello@aurynix.dev` arrives through ImprovMX (the domain's MX records), which forwards it to the team inbox. To send an automatic acknowledgement, ImprovMX also forwards a copy to Resend, and Resend calls `/api/inbound`, which replies from `hello@aurynix.dev`.

```
sender ──> hello@aurynix.dev (ImprovMX) ──> team Gmail
                                       └──> <anything>@<id>.resend.app ──webhook──> /api/inbound ──Resend──> reply to sender
```

The route verifies Resend's webhook signature, then skips automated senders, mailing lists, bulk mail and other auto-replies (RFC 3834) so two responders can't loop. It sends at most one reply per received email. The reply text is at the top of `src/app/api/inbound/route.ts`.

Setup (one time):

1. **Resend → Domains → Add domain `aurynix.dev`.** Add the DKIM and `send` records it shows in Vercel DNS. They don't touch the root MX or SPF used by ImprovMX. Wait until it shows Verified.
2. **Resend → Emails → Receiving** → copy the receiving address (`…@<id>.resend.app`).
3. **ImprovMX → aurynix.dev → hello alias** → add that address as a second destination next to Gmail.
4. **Resend → Webhooks → Add webhook**: URL `https://aurynix.dev/api/inbound`, event `email.received`. Copy its signing secret.
5. **Resend → API Keys** → create a key with sending access.
6. **Vercel → Project → Settings → Environment Variables** (Production): `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET`, and optionally `AUTO_REPLY_FROM`. Redeploy.
7. Test from another address; the reply should arrive within a minute. Webhook deliveries and errors are visible in Resend → Webhooks and Vercel → Logs.

Free plan: 100 emails a day, and each received copy counts too, so every message to hello@ uses 2 (one received, one reply).

## Brand (colours, fonts, logos)

The identity comes from the Aurynix brand kit, [`@aurynix/brand`](https://github.com/Aurynix/aurynix-brand), pinned to a tagged version in `package.json`:

- **Colours, themes, type scale, radii and base styles**: `src/app/globals.css` imports `@aurynix/brand/tailwind.css`, which defines the Tailwind names the components use (`bg-surface`, `text-ink`, `bg-fill`, `rounded-card`, `text-display`, `label-mono`, …). Components never contain raw colours. Only site-specific CSS (the hero stitch animation) lives in `globals.css`.
- **Theme script and browser colours**: `themeScript` and `themeColor` come from the kit (`src/app/[lang]/layout.tsx`); `src/components/theme.ts` has the matching helpers for the theme button.
- **Fonts**: Bricolage Grotesque, Instrument Sans, JetBrains Mono, Reem Kufi and IBM Plex Sans Arabic, loaded by `next/font` in `src/app/[lang]/layout.tsx` under the variable names the kit expects.
- **Logos and icons**: copies of the kit's files in `public/brand/` and `src/app/` (`icon.svg`, `favicon.ico`, `apple-icon.png`). `npm run build` first checks they match the pinned kit and fails if not.

To change the identity, change the kit, tag a new version, update the version in `package.json` (`npm i https://codeload.github.com/Aurynix/aurynix-brand/tar.gz/refs/tags/vX.Y.Z`), then run `npm run brand:sync`. The kit is installed from its public tarball, so builds need no GitHub credentials.

`public/brand/aurynix-lockup-ar-light.svg` is not from the kit: it is a stand-in for the Arabic link-preview card until a regular-size Arabic lockup exists.

## Copy and links

- Page copy (headline, sections, results band) in each language: `src/i18n/en.ts`, `src/i18n/ar.ts`
- Email, GitHub org, portfolio link: `src/data/site.ts`
- Results band figures come from the product READMEs; update both together.
- The footer year is set at build time and updates on the next deploy.

## Deployment

Vercel builds and deploys automatically:

- Every push to `main` deploys to production at https://aurynix.dev (English at `/`, Arabic at `/ar`).
- Every other branch or pull request gets its own preview URL.

No environment variables are needed (the optional ones above override the demo links). DNS for `aurynix.dev` is managed in Vercel DNS. Only the apex domain and `www` belong to this project; the other subdomains (`pulse`, `pulse-api`, `nexus`, `apex`, `yazansedih`) point to their own services and are not touched by this repo.

## Before launch

- [x] Set up email forwarding for `hello@aurynix.dev`.
- [ ] Add the Pulse GitHub link once that repo is public (TODO in `src/data/products.ts`).
