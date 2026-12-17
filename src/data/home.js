// Home page content for The Legacey by Ananda Homes. Section components live in src/components/sections.

export const HERO = {
  title: `The Legacey`,
  script: `by Ananda Homes`,
  labelLeft: `Manikonda`,
  labelRight: `Hyderabad`,
  marquee: [`2 BHK`, `2.5 BHK`, `3 BHK`],
  imageSrc: `/images/lg-towers-1600.webp`,
  imageAlt: `The Legacey: all 12 G+22 towers and the clubhouse in full view`,
  cta: {
    text: `Enquire now`,
    href: `#footer`,
  },
};

export const ABOUT = {
  title: `About The Legacey`,
  label: `Biggest gated community in Manikonda`,
  placeTitle: `Manikonda`,
  description: `Ananda Homes' crowning jewel in Manikonda, Hyderabad — crafted around timeless elegance, thoughtful planning and lasting residential value.`,
  descriptionHighlight: `timeless elegance,`,
  note: `18.1 acres · 12 towers`,
  noteScript: `G+22 high-rises`,
  items: [
    {
      imageSrc: `/images/lg-aerial-1600.webp`,
      imageAlt: `Aerial view of The Legacey 12-tower gated community in Manikonda`,
    },
    {
      imageSrc: `/images/lg-towers-1600.webp`,
      imageAlt: `The Legacey G+22 towers overlooking the landscaped courtyard`,
    },
  ],
};

export const MISSION_VISION = {
  label: `Why The Legacey`,
  title: `Heart of Manikonda`,
  items: [
    {
      label: `The community`,
      quote: `Spanning 18.1 acres with 12 G+22 high-rise towers, a 3+ acre central courtyard and double-height entrance lobbies — the biggest gated community in Manikonda.`,
      role: `The Legacey by Ananda Homes`,
      images: [`/images/lg-courtyard-1600.webp`, `/images/lg-cam-09-1600.webp`],
      alt: `The Legacey central courtyard, and a landscaped atrium`,
    },
    {
      label: `The connectivity`,
      quote: `Seamless access to Gachibowli, HITEC City and the Financial District via the Outer Ring Road — surrounded by DPS, Oakridge International, AIG Hospitals and Inorbit Mall.`,
      role: `The Legacey by Ananda Homes`,
      images: [`/images/lg-cam-02-1600.webp`, `/images/lg-aerial-1600.webp`],
      alt: `A sunlit terrace at The Legacey, and the aerial view toward the Outer Ring Road`,
    },
  ],
};

export const SERVICES = {
  label: `Residences`,
  title: `Spacious 2, 2.5 and 3 BHK homes across 12 towers`,
  description: `Thoughtfully planned floor plans across Towers 1–12 — efficient kitchens, bright living spaces, private balconies and views toward the 3+ acre central courtyard.`,
  points: [`2 BHK`, `2.5 BHK`, `3 BHK`],
  items: [
    {
      tag: `2 BHK`,
      title: `2 BHK residences`,
      description: `1,295 — 1,460 sft. Crafted for effortless everyday living, with efficient kitchens and serene interiors.`,
      href: `/residences?type=2-bhk`,
      imageSrc: `/images/lg-courtyard-1600.webp`,
      imageAlt: `The Legacey central courtyard`,
    },
    {
      tag: `2.5 BHK`,
      title: `2.5 BHK residences`,
      description: `1,495 — 1,620 sft. Versatile homes with a dedicated study room and landscaped courtyard views.`,
      href: `/residences?type=2-5-bhk`,
      imageSrc: `/images/lg-pool-1600.webp`,
      imageAlt: `The Legacey clubhouse and pool`,
    },
    {
      tag: `3 BHK`,
      title: `3 BHK residences`,
      description: `1,680 — 2,150 sft. Expansive homes with grand corner balconies, bath suites and panoramic views.`,
      href: `/residences?type=3-bhk`,
      imageSrc: `/images/lg-towers-1600.webp`,
      imageAlt: `The Legacey G+22 towers`,
    },
  ],
};

export const LOCATION_ROUTE = {
  aside: `From The Legacey`,
  items: [
    {
      title: `Outer Ring Road`,
      description: `Direct access`,
      imageSrc: `/images/lg-aerial-1600.webp`,
      imageAlt: `Aerial view of Manikonda and the Outer Ring Road skyline`,
    },
    {
      title: `Gachibowli & HITEC City`,
      description: `Via ORR`,
      imageSrc: `/images/lg-architecture-1600.webp`,
      imageAlt: `The Legacey clubhouse and towers`,
    },
    {
      title: `DPS & Oakridge schools`,
      description: `Close by`,
      imageSrc: `/images/lg-cam-02-1600.webp`,
      imageAlt: `A sunlit terrace at The Legacey`,
    },
    {
      title: `AIG Hospitals & Inorbit Mall`,
      description: `Nearby`,
      imageSrc: `/images/lg-quote-1600.webp`,
      imageAlt: `The Legacey clubhouse at twilight`,
    },
  ],
};

/** Amenities, shown as the horizontal-scroll cards ("Ongoing projects" slot in the Abinandana template). */
export const AMENITIES = {
  label: `100+ amenities`,
  title: `Amenities`,
  script: `for every age`,
  items: [
    {
      name: `Central Courtyard`,
      href: `/#amenities`,
      location: `3+ acres`,
      imageSrc: `/images/lg-courtyard-1600.webp`,
      badge: `3+ acres`,
      period: `Central courtyard`,
      description: `Over 3+ acres of tranquil central courtyard, double-height grand entrance lobbies and landscaped walkways across 18.1 acres.`,
      specs: [
        { label: `Site`, value: `18.1 acres` },
        { label: `Lobbies`, value: `Double-height` },
        { label: `Tracks`, value: `Jogging` },
      ],
      cta: { text: `Enquire now`, href: `#footer` },
    },
    {
      name: `Club Houses`,
      href: `/#amenities`,
      location: `1 Lakh+ sft`,
      imageSrc: `/images/lg-clubhouse-1600.webp`,
      badge: `2 clubhouses`,
      period: `1 Lakh+ sft`,
      description: `Two clubhouses spanning 1 Lakh+ sft featuring banquet halls, a mini banquet, study & library, BBQ terrace and supermarket.`,
      specs: [
        { label: `Area`, value: `1 Lakh+ sft` },
        { label: `Halls`, value: `Banquet` },
        { label: `Also`, value: `Library, BBQ` },
      ],
      cta: { text: `Enquire now`, href: `#footer` },
    },
    {
      name: `Sports & Pool`,
      href: `/#amenities`,
      location: `Pools & courts`,
      imageSrc: `/images/lg-pool-1600.webp`,
      badge: `Sports`,
      period: `Pools & courts`,
      description: `Swimming pool, kid's pool, badminton court, cricket practice nets, indoor games and dedicated jogging tracks.`,
      specs: [
        { label: `Pools`, value: `Adult & kids` },
        { label: `Courts`, value: `Badminton` },
        { label: `Nets`, value: `Cricket` },
      ],
      cta: { text: `Enquire now`, href: `#footer` },
    },
    {
      name: `Fitness & Spa`,
      href: `/#amenities`,
      location: `Wellness`,
      imageSrc: `/images/lg-spa-1600.webp`,
      badge: `Wellness`,
      period: `Fitness & spa`,
      description: `State-of-the-art fitness centers, yoga pavilion, rejuvenating spa facilities and entertainment lounges designed for leisure and balance.`,
      specs: [
        { label: `Fitness`, value: `Gym` },
        { label: `Yoga`, value: `Pavilion` },
        { label: `Spa`, value: `Lounges` },
      ],
      cta: { text: `Enquire now`, href: `#footer` },
    },
    {
      name: `High-Rise Views`,
      href: `/#amenities`,
      location: `G+22`,
      imageSrc: `/images/lg-towers-1600.webp`,
      badge: `G+22`,
      period: `12 towers`,
      description: `12 majestic G+22 towers overlooking verdant Manikonda landscapes with 100+ curated outdoor and clubhouse experiences.`,
      specs: [
        { label: `Towers`, value: `12` },
        { label: `Floors`, value: `G+22` },
        { label: `Amenities`, value: `100+` },
      ],
      cta: { text: `Enquire now`, href: `#footer` },
    },
  ],
};

export const PROMISE_GALLERY = {
  word: `Legacey`,
  quote: `The home you wanted — Legacey for generations. Biggest gated community in Manikonda, crafted by Ananda Homes.`,
  credit: `TS RERA No: P02400008615`,
  imageSrc: `/images/lg-architecture-1600.webp`,
  imageAlt: `The Legacey signature clubhouse and G+22 towers`,
  items: [
    {
      title: `Light-filled interiors`,
      imageSrc: `/images/lg-cam-03-1600.webp`,
      imageAlt: `A bright bedroom opening to a flowering balcony`,
    },
    {
      title: `Living spaces`,
      imageSrc: `/images/lg-cam-07-1600.webp`,
      imageAlt: `A double-height living and dining space with a terrace`,
    },
    {
      title: `Courtyard & garden`,
      imageSrc: `/images/lg-cam-09-1600.webp`,
      imageAlt: `A landscaped atrium garden`,
    },
    {
      title: `Fitness & spa`,
      imageSrc: `/images/lg-spa-1600.webp`,
      imageAlt: `The Legacey garden and spa clubhouse at dusk`,
    },
  ],
};

export const CTA = {
  title: `Schedule a visit today`,
  script: ``,
  contentOffset: `max(0px, min(5.5rem, calc(100svh - 820px)))`,
  description: `2, 2.5 & 3 BHK residences across 12 G+22 towers in Manikonda`,
  imageSrc: `/images/lg-cta-1600.webp`,
  poster: `/images/lg-cta-1600.webp`,
  imageAlt: `The Legacey G+22 towers, shaded pergola walkways and landscaped courtyard`,
  primaryButton: {
    text: `Enquire now`,
    href: `#footer`,
  },
};
