# Smpl Mktg — marketing website

The marketing / lead-generation site for **Smpl Mktg** (Simple Marketing), an
all-in-one digital marketing agency for local shops and restaurants. One job:
convince owners to **book a free consultation**.

> **Throughline:** _Marketing made simple — and affordable._

- **Live domain:** https://smplmktg.com (already owned)
- **Brand direction:** see [`BRAND.md`](./BRAND.md)
- **Everyday settings:** see [`src/config.ts`](./src/config.ts)

---

## Tech stack

| Concern        | Choice                                            | Why                                            |
| -------------- | ------------------------------------------------- | ---------------------------------------------- |
| Framework      | [Astro](https://astro.build) (static output)      | Ships zero JS by default → fast, great SEO     |
| Styling        | [Tailwind CSS v4](https://tailwindcss.com)        | Brand tokens in one `@theme` block             |
| Scheduling     | [Cal.com](https://cal.com) embed (popup + inline) | Free/open-source, no backend                   |
| Contact form   | Netlify Forms (default) or Formspree              | No backend to run                              |
| Sitemap        | `@astrojs/sitemap`                                | Auto-generated `sitemap-index.xml`             |
| Hosting        | Netlify or Cloudflare Pages (free tier)           | Auto-deploy on `git push`                      |

Everything is static and free/cheap to host. Minimal JS (only a tiny mobile-menu
toggle and the Cal.com embed).

---

## Run locally

**Prerequisite:** Node.js 18+ (CI uses 22).

```bash
npm install
npm run dev        # http://localhost:4321
```

Other scripts:

```bash
npm run build      # production build → ./dist
npm run preview    # preview the production build locally
npm run check      # Astro + TypeScript diagnostics
```

---

## The one config file

All everyday business details live in **[`src/config.ts`](./src/config.ts)** —
you shouldn't need to touch anything else for normal updates:

| What                 | Constant                          | Notes                                              |
| -------------------- | --------------------------------- | -------------------------------------------------- |
| **Cal.com link**     | `CAL.link`                        | Your booking path after `cal.com/` (placeholder: `smplmktg`) |
| **Contact email**    | `CONTACT.email`                   | Placeholder: `hello@smplmktg.com`                  |
| **Form destination** | `FORM.provider` / `FORM.formspreeEndpoint` | `netlify` (default) or `formspree`        |
| **Analytics**        | `ANALYTICS.plausibleDomain` / `gaMeasurementId` | Empty = no tracking                  |
| **Social links**     | `SOCIAL.*`                        | Empty string hides that icon                       |
| **Site name / URL**  | `SITE.*`                          | `SITE.url` must match `site` in `astro.config.mjs` |

> ⚠️ **Things you must fill in before launch** are marked `👉 PLACEHOLDER` in
> `src/config.ts`: the Cal.com link, the contact email, and your social URLs.

### Set the Cal.com link

`CAL.link` is the part of your Cal.com URL after `cal.com/`:

- Whole booking page → `'smplmktg'` (i.e. `cal.com/smplmktg`)
- A specific event type → `'smplmktg/consultation'`

It powers **both** the popup buttons site-wide and the **inline** scheduler on
the Contact page. The popup is brand-coloured via the `cal-brand` variable set
in `src/layouts/BaseLayout.astro`.

### Where contact-form submissions go

**Default — Netlify Forms** (zero backend):

1. Deploy to Netlify (see below). Netlify auto-detects the form named `contact`
   in the built HTML.
2. Submissions appear in **Netlify dashboard → Forms → `contact`**.
3. Get emailed on each submission: **Forms → Settings → Form notifications →
   add notification** (send to your `CONTACT.email`).
4. After submitting, visitors are redirected to `/thank-you/`.

**Alternative — Formspree** (e.g. if you host on Cloudflare Pages, which has no
built-in forms): in `src/config.ts` set `FORM.provider = 'formspree'` and paste
your endpoint into `FORM.formspreeEndpoint` (e.g.
`https://formspree.io/f/abc123`). No other changes needed.

### Analytics (optional)

Nothing loads unless you opt in. In `src/config.ts`:

- Privacy-friendly [Plausible](https://plausible.io): set `ANALYTICS.plausibleDomain` to `"smplmktg.com"`.
- Google Analytics: set `ANALYTICS.gaMeasurementId` to `"G-XXXXXXX"`.

No account is hardcoded; the snippet is wired in `src/layouts/BaseLayout.astro`.

---

## Project structure

```
.
├── astro.config.mjs        # Astro + sitemap + Tailwind; sets the site URL
├── netlify.toml            # Netlify build + headers config
├── BRAND.md                # Brand direction (palette, fonts, logo)
├── public/                 # Served as-is
│   ├── favicon.svg         # SVG logo mark
│   ├── og-default.svg      # Social-share card (placeholder — see note below)
│   └── robots.txt          # Allows all; points to the sitemap
└── src/
    ├── config.ts           # 👈 THE config file (Cal, email, form, analytics, social)
    ├── styles/global.css   # Brand tokens (@theme) + base styles
    ├── data/services.ts    # Service list + copy (grouped)
    ├── layouts/
    │   └── BaseLayout.astro # <head> SEO, fonts, Cal bootstrap, analytics slot
    ├── components/
    │   ├── Header.astro     # Sticky nav + persistent Book button
    │   ├── Footer.astro     # Nav, socials, copyright
    │   ├── Logo.astro       # SVG mark + wordmark
    │   ├── Icon.astro       # Inline-SVG icon set
    │   ├── BookButton.astro # Cal.com popup trigger (reused everywhere)
    │   ├── CalInline.astro  # Inline Cal.com embed (Contact page)
    │   ├── ServiceCard.astro
    │   ├── CtaBand.astro    # Closing call-to-action band
    │   └── ContactForm.astro# Netlify Forms / Formspree
    └── pages/
        ├── index.astro      # Home
        ├── services.astro   # Services
        ├── about.astro      # About
        ├── contact.astro    # Contact (booking + form)
        └── thank-you.astro  # Post-submit page (noindex)
```

---

## Images & illustrations

The site ships with **no copyrighted stock**. Visuals are either custom SVG
(the storefront illustration, logo mark, icons, hand-drawn underline) or
**clearly-marked photo placeholders** so the layout is final before you have
real photos.

Placeholders use the `Figure` component (`src/components/Figure.astro`). To drop
in a real photo:

1. Add the image to `public/photos/` (e.g. `public/photos/cafe.jpg`).
2. Give that `Figure` a `src` and `alt`, e.g.
   `<Figure src="/photos/cafe.jpg" alt="The counter at Rivera’s café" ratio="5/4" />`.

The placeholder disappears automatically once `src` is set. Photo slots live on
the **Home** page (gallery strip + “who we help”) and the **About** page (your
team photo). Use your own photos or royalty-free images (e.g. Unsplash/Pexels
licences) — just download and self-host them, don’t hotlink.

## SEO

- Per-page `<title>` and meta description, Open Graph + Twitter cards, and a
  canonical URL (all in `BaseLayout.astro`).
- `ProfessionalService` JSON-LD structured data.
- Auto-generated `sitemap-index.xml` and a `robots.txt` that points to it
  (also welcomes AI crawlers, supporting our GEO offering).
- Semantic HTML, one `<h1>` per page, descriptive headings, keyboard-navigable,
  visible focus rings, skip-to-content link, and AA-contrast colours.

> **OG image note:** `public/og-default.svg` is an on-brand **placeholder**.
> Some social platforms (Facebook, X) don't render SVG share images. For best
> results, export a **1200×630 PNG**, save it as `public/og-default.png`, and
> change the `image` default in `BaseLayout.astro` to `/og-default.png`.

---

## Deployment

### Option A — Netlify (recommended; enables the contact form)

1. Push this repo to GitHub.
2. In Netlify: **Add new site → Import an existing project →** pick the repo.
3. Build settings are auto-detected from `netlify.toml`
   (build `npm run build`, publish `dist`). Click **Deploy**.
4. Every push to the connected branch auto-deploys.
5. The contact form works automatically (Netlify Forms). Add a form
   notification to your email (see above).

### Option B — Cloudflare Pages

1. **Workers & Pages → Create → Pages → Connect to Git →** pick the repo.
2. Framework preset **Astro** (build `npm run build`, output `dist`).
3. Set `FORM.provider = 'formspree'` in `src/config.ts` (Cloudflare has no
   built-in forms) and add your Formspree endpoint.

### Point smplmktg.com at the site

**On Netlify:** Site → **Domain management → Add a domain →** `smplmktg.com`.
Then at your DNS registrar:

- Easiest: use **Netlify DNS** — set your registrar's nameservers to the four
  Netlify nameservers shown in the dashboard.
- Or keep your DNS and add records:
  - `CNAME` `www` → `your-site.netlify.app`
  - Apex `smplmktg.com` → Netlify's load balancer IP `75.2.60.5` (an `A`
    record), or an `ALIAS`/`ANAME` to `your-site.netlify.app` if your registrar
    supports it.

Netlify provisions a free HTTPS certificate automatically once DNS resolves.

**On Cloudflare Pages:** Pages project → **Custom domains → Set up a domain →**
`smplmktg.com`. If your domain is already on Cloudflare, the DNS records are
added for you.

---

## What you need to fill in

- [ ] **Cal.com link** — `CAL.link` in `src/config.ts`
- [ ] **Contact email** — `CONTACT.email` in `src/config.ts`
- [ ] **Social URLs** — `SOCIAL.*` in `src/config.ts`
- [ ] **Form notifications** — Netlify dashboard (or a Formspree endpoint)
- [ ] **Analytics** (optional) — `ANALYTICS.*` in `src/config.ts`
- [ ] **Testimonials** — replace the placeholders in `src/pages/index.astro`
- [ ] **Photos** — add real images to the `Figure` slots (see _Images_ above)
- [ ] **OG image** (optional) — swap the SVG placeholder for a 1200×630 PNG
- [ ] **DNS** — point `smplmktg.com` at your host
