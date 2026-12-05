"use client";

import { Helmet } from "@/lib/helmet-compat";
import { absoluteUrl, SITE } from "@/content/site";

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
  const url = absoluteUrl(path);
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords?.length ? <meta name="keywords" content={keywords.join(", ")} /> : null}
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : null}
      <link rel="canonical" href={url} />
      <meta property="og:type" content={article ? "article" : "website"} />
      {article ? <meta property="article:published_time" content={article.published} /> : null}
      {article ? <meta property="article:modified_time" content={article.modified} /> : null}
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={article?.image ?? SITE.ogImage} />
      <meta property="og:locale" content="fr_FR" />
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
