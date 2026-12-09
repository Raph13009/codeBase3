"use client";

import { Helmet } from "@/lib/helmet-compat";
import { absoluteUrl, SITE } from "@/content/site";
import { useLocale } from "@/i18n/locale-context";
import { localePath, stripLocale } from "@/i18n/path";

type PageSeoProps = {
  title: string;
  description: string;
  path: string;
  schemas: object[];
  keywords?: string[];
  /** Article pages: og:type, own image and publication dates. */
  article?: { image: string; published: string; modified: string };
  noindex?: boolean;
};

/** Head tags and JSON-LD of a content page (the prerender writes the same ones for crawlers). */
export function PageSeo({ title, description, path, schemas, keywords, article, noindex }: PageSeoProps) {
  const { locale } = useLocale();
  const base = stripLocale(path);
  const localizedPath = localePath(base, locale);
  const url = absoluteUrl(localizedPath);
  const frUrl = absoluteUrl(localePath(base, "fr"));
  const enUrl = absoluteUrl(localePath(base, "en"));

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords?.length ? <meta name="keywords" content={keywords.join(", ")} /> : null}
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : null}
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="fr" href={frUrl} />
      <link rel="alternate" hrefLang="en" href={enUrl} />
      <link rel="alternate" hrefLang="x-default" href={frUrl} />
      <meta property="og:type" content={article ? "article" : "website"} />
      {article ? <meta property="article:published_time" content={article.published} /> : null}
      {article ? <meta property="article:modified_time" content={article.modified} /> : null}
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={article?.image ?? SITE.ogImage} />
      <meta property="og:locale" content={locale === "en" ? "en_GB" : "fr_FR"} />
      <meta property="og:locale:alternate" content={locale === "en" ? "fr_FR" : "en_GB"} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={article?.image ?? SITE.ogImage} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
