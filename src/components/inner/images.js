// Photos shipped in /public/images (from the original Legacey site).
const img = (name) => `/images/lg-${name}-1600.webp`;

export const IMAGES = {
  heroDay: img("hero-day"),
  heroNight: img("hero-night"),
  aerial: img("aerial"),
  quote: img("quote"),
  architecture: img("architecture"),
  cta: img("cta"),
  courtyard: img("courtyard"),
  clubhouse: img("clubhouse"),
  pool: img("pool"),
  spa: img("spa"),
  towers: img("towers"),
  terrace: img("cam-02"),
  bedroom: img("cam-03"),
  living: img("cam-07"),
  atrium: img("cam-09"),
};

export const REAL = {
  residencesHero: IMAGES.courtyard,
  contactHero: IMAGES.aerial,
  detailHero: IMAGES.towers,
};
