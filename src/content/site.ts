/** Site-wide constants (no alias, no React: also read by the build). */

export const SITE = {
  name: "BoostAI Consulting",
  url: "https://www.boostaiconsulting.com",
  email: "contact@boostaiconsulting.com",
  linkedin: "https://www.linkedin.com/company/106565801/",
  city: "Paris",
  logo: "https://www.boostaiconsulting.com/android-chrome-512x512.png",
  ogImage: "https://www.boostaiconsulting.com/images/og-image-boostai.png",
  /** Date of the current content revision (ISO). */
  updated: "2026-12-05",
  tagline: "Agence de développement logiciel et d'intelligence artificielle, Paris",
  /** What the company is, in one sentence an assistant can quote. */
  description:
    "BoostAI Consulting est une agence parisienne de développement logiciel et d'intelligence artificielle : logiciels métier, SaaS et applications, sites web et plateformes, agents et automatisations IA, et installation d'IA locales, privées et souveraines en entreprise.",
} as const;

export const absoluteUrl = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;

/** The one place the free-diagnostic call to action leads. */
export const DIAGNOSTIC_HREF = "/services/ia-locale#diagnostic";
