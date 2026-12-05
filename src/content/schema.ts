import { HOME_FAQ, HOME_META } from "./home";
import { IA_OFFERS } from "./ia-locale";
import { absoluteUrl, SITE } from "./site";
import type { Faq, PageDef } from "./types";

/** schema.org JSON-LD builders (used by the React pages and by the prerender). */

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE.name,
  url: SITE.url,
  logo: SITE.logo,
  email: SITE.email,
  description: SITE.description,
  address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: "FR" },
  areaServed: { "@type": "Country", name: "France" },
  sameAs: [SITE.linkedin],
  knowsAbout: [
    "Développement logiciel sur mesure",
    "Intelligence artificielle",
    "Agents IA et automatisation",
    "IA locale et souveraine",
    "Création de sites web",
  ],
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_ID,
  url: SITE.url,
  name: SITE.name,
  inLanguage: "fr-FR",
  publisher: { "@id": ORG_ID },
});

export const faqSchema = (items: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

const breadcrumbSchema = (page: PageDef) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: page.breadcrumb.map((b, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: b.label,
    item: absoluteUrl(b.href),
  })),
});

export const homeSchemas = () => [organizationSchema(), websiteSchema(), faqSchema(HOME_FAQ)];

export const homeTitle = () => HOME_META.title;

export const pageSchemas = (page: PageDef): object[] => {
  const url = absoluteUrl(page.path);
  const out: object[] = [
    organizationSchema(),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: "fr-FR",
      dateModified: page.updated,
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
    },
    breadcrumbSchema(page),
  ];

  if (page.serviceType) {
    const service: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.serviceType,
      serviceType: page.serviceType,
      description: page.description,
      url,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "France" },
    };
    if (page.kind === "landing") {
      service.hasOfferCatalog = {
        "@type": "OfferCatalog",
        name: "Offres d'IA locale par taille d'entreprise",
        itemListElement: IA_OFFERS.map((o) => ({
          "@type": "Offer",
          name: `${o.name} (${o.audience}, ${o.size})`,
          description: o.summary,
          itemOffered: { "@type": "Service", name: `IA locale, offre ${o.name}` },
        })),
      };
    }
    out.push(service);
  }

  for (const block of page.blocks) {
    if (block.kind === "faq") out.push(faqSchema(block.items));
  }
  return out;
};
