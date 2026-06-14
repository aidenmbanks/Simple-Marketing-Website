/**
 * The full service list, grouped to reinforce the "all-in-one" story.
 * Copy is written for a busy shop / restaurant owner: plain language, short.
 * `icon` maps to a key in src/components/Icon.astro.
 */

export type Service = {
  slug: string;
  title: string;
  icon: string;
  /** One-liner used on the Home services grid. */
  blurb: string;
  /** Fuller, plain-language explanation used on the Services page. */
  detail: string;
};

export type ServiceGroup = {
  id: string;
  title: string;
  /** Plain-language framing for the group. */
  intro: string;
  services: Service[];
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'get-found',
    title: 'Get found',
    intro: 'When people look for what you sell, we make sure they find you — not the shop down the street.',
    services: [
      {
        slug: 'seo',
        title: 'SEO',
        icon: 'search',
        blurb: 'Show up on Google when locals search for what you offer.',
        detail:
          'SEO (search engine optimization) is how you climb Google’s results without paying for every click. We tune your website and your Google Business Profile so that when someone nearby searches "best tacos near me" or "gift shop downtown," your name is right there. It’s the marketing that keeps working long after we’ve set it up.',
      },
      {
        slug: 'geo',
        title: 'GEO (AI search)',
        icon: 'sparkles',
        blurb: 'Get recommended by ChatGPT and other AI assistants.',
        detail:
          'More and more people ask an AI assistant — ChatGPT, Google’s AI answers, and others — "where should I eat tonight?" GEO (generative engine optimization) is the new SEO: we make sure those assistants know your business exists and recommend you. It’s early days, which is exactly why getting in now pays off.',
      },
      {
        slug: 'paid-ads',
        title: 'Paid Ads',
        icon: 'target',
        blurb: 'Reach the right people on Google, Meta and LinkedIn.',
        detail:
          'Ads put you in front of nearby customers the moment they’re deciding where to go. We plan, write, design and manage your campaigns on Google, Facebook, Instagram and LinkedIn, watch what works, and spend your budget where it earns its keep — no guesswork, no money down the drain.',
      },
    ],
  },
  {
    id: 'stay-connected',
    title: 'Stay connected',
    intro: 'Turn first-time visitors into regulars who keep coming back — and tell their friends.',
    services: [
      {
        slug: 'social-media',
        title: 'Social Media Management',
        icon: 'chat',
        blurb: 'A steady, on-brand presence without you lifting a finger.',
        detail:
          'We plan, write, and post to your Instagram, Facebook and TikTok so your feed stays alive and looks like you. We handle the calendar, the captions and the replies. You get to stop staring at a blank "what do I post today?" screen — and your customers see a business that’s clearly open and thriving.',
      },
      {
        slug: 'email-marketing',
        title: 'Email Marketing',
        icon: 'mail',
        blurb: 'Bring people back with emails they actually open.',
        detail:
          'Email is still the cheapest way to bring customers back through your door. We set up your sign-up forms, design newsletters and offers that match your brand, and send them at the right time — a new menu, a sale, a slow Tuesday you’d like to fill. You stay top of mind without being annoying.',
      },
      {
        slug: 'content-copywriting',
        title: 'Content & Copywriting',
        icon: 'pencil',
        blurb: 'Words and posts that sound like you — written for you.',
        detail:
          'Good marketing needs words: website pages, social captions, menu descriptions, blog posts that help you get found. We write all of it in your voice, so it sounds warm and human, not corporate. You approve; we publish. No more wrestling with a blinking cursor at 11pm.',
      },
    ],
  },
  {
    id: 'look-the-part',
    title: 'Look the part',
    intro: 'Everything customers see should feel polished, consistent, and unmistakably you.',
    services: [
      {
        slug: 'web-design',
        title: 'Web & Landing Page Design',
        icon: 'layout',
        blurb: 'A fast, clean website that turns visitors into bookings.',
        detail:
          'Your website is often the first impression — it should load fast, look great on a phone, and make it obvious how to order, book or visit. We design and build it, keep it simple to update, and make sure every page gently points people toward becoming a customer.',
      },
      {
        slug: 'branding',
        title: 'Branding',
        icon: 'palette',
        blurb: 'A consistent look and feel across everything you do.',
        detail:
          'Branding is the colors, logo, fonts and tone that make your business recognizable. We help you look established and trustworthy — whether someone’s seeing your sign, your Instagram, or your takeout bag — so it all feels like one confident business, not a dozen mismatched pieces.',
      },
      {
        slug: 'analytics',
        title: 'Analytics & Reporting',
        icon: 'chart',
        blurb: 'A plain-English report on what’s actually working.',
        detail:
          'No dashboards to learn, no jargon to decode. Once a month we send a short, plain-language summary: what we did, what it brought in, and what we’re doing next. You’ll always know exactly where your money goes and what it’s earning you.',
      },
    ],
  },
];

/** Flat list, handy for the Home grid and counts. */
export const ALL_SERVICES: Service[] = SERVICE_GROUPS.flatMap((g) => g.services);
