/**
 * ============================================================================
 *  Smpl Mktg — Site configuration
 * ============================================================================
 *  This is the ONE file to edit for everyday business details.
 *  No design or layout code lives here — just the things that change often:
 *  the Cal.com link, contact email, form endpoint, analytics, and socials.
 *
 *  After editing, redeploy (a push to the connected branch is enough).
 * ============================================================================
 */

export const SITE = {
  /** Brand name, shown in the header wordmark and browser tabs. */
  name: 'Smpl Mktg',
  /** Spelled-out name, used in copy and structured data. */
  legalName: 'Simple Marketing',
  /** One-line tagline / throughline. */
  tagline: 'Marketing made simple — and affordable.',
  /** Default meta description (pages can override). */
  description:
    'Smpl Mktg is the all-in-one digital marketing partner for local shops and restaurants. SEO, ads, social, email and more — simple, affordable, done for you.',
  /** Canonical production URL. Keep in sync with `site` in astro.config.mjs. */
  url: 'https://smplmktg.com',
} as const;

/**
 * Cal.com scheduling.
 * ---------------------------------------------------------------------------
 * `calLink` is your Cal.com booking path WITHOUT the leading "cal.com/".
 *   - A whole booking page:  "smplmktg"
 *   - A specific event type: "smplmktg/consultation"
 *
 * 👉 PLACEHOLDER — replace "smplmktg" with your real Cal.com username/event.
 *    The full public link is therefore: https://cal.com/smplmktg
 *
 * Used by the popup "Book a free consultation" buttons site-wide and by the
 * inline embed on the Contact page.
 */
export const CAL = {
  link: 'smplmktg',
  /** Visible label for every booking button. */
  cta: 'Book a free consultation',
} as const;

/** How people reach a human. */
export const CONTACT = {
  /** 👉 PLACEHOLDER — your real inbox. */
  email: 'hello@smplmktg.com',
} as const;

/**
 * Contact-form delivery.
 * ---------------------------------------------------------------------------
 * Default: "netlify" — uses Netlify Forms (zero backend). Submissions appear
 * in your Netlify dashboard under Forms → "contact". Add email notifications
 * there (Forms → Settings → Form notifications).
 *
 * To use Formspree instead (e.g. on Cloudflare Pages): set provider to
 * "formspree" and paste your form endpoint, e.g. "https://formspree.io/f/abc123".
 */
export const FORM = {
  provider: 'netlify' as 'netlify' | 'formspree',
  /** Netlify Forms uses this as the form name; Formspree ignores it. */
  netlifyFormName: 'contact',
  /** Only used when provider === "formspree". */
  formspreeEndpoint: '',
} as const;

/**
 * Analytics — intentionally empty.
 * ---------------------------------------------------------------------------
 * Leave blank for no tracking. To enable privacy-friendly Plausible, set
 * `plausibleDomain` to your domain (e.g. "smplmktg.com"). To use Google
 * Analytics, set `gaMeasurementId` (e.g. "G-XXXXXXX"). The snippet is wired
 * up in src/layouts/BaseLayout.astro.
 */
export const ANALYTICS = {
  plausibleDomain: '',
  gaMeasurementId: '',
} as const;

/**
 * Social links. Leave a value empty ('') to hide that icon in the footer.
 * 👉 PLACEHOLDER — swap in your real profile URLs.
 */
export const SOCIAL = {
  instagram: 'https://instagram.com/smplmktg',
  facebook: 'https://facebook.com/smplmktg',
  linkedin: 'https://linkedin.com/company/smplmktg',
} as const;

/** Primary navigation, reused by header and footer. */
export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;
