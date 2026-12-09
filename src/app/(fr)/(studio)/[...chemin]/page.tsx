import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { SeoArticle } from "@/components/seo-article"
import { getPage, getPages } from "@/content/get-page"
import type { PageDef } from "@/content/types"
import { localeAlternatesFor } from "@/i18n/alternates"
import { getLocale } from "@/i18n/get-locale"
import { getHomeChrome } from "@/i18n/studio-copy"
import { seoMetadata, seoPage, seoPages } from "@/lib/seo-playbook"
import ContentPage from "@/views/ContentPage"

// Two kinds of pages share this route, built once at deploy time:
//  - the commercial pages of src/content (/services, /services/ia-locale, /secteurs/…), written in code;
//  - every page of seo/pages/*.md, at the address written in its header (/services/…, /avis, /courtier-ou-banque).
// The site's own routes (/, /contact, /mentions-legales…) take precedence.
// Any other address reaches this route too: it answers with the studio's 404 page (not-found.tsx).
export const dynamicParams = true

/** Drop a trailing /en so /services/ia-locale/en resolves the same page as /services/ia-locale. */
const toParts = (chemin: string[]) => {
  const parts = chemin.map((s) => decodeURIComponent(s))
  if (parts[parts.length - 1] === "en") parts.pop()
  return parts
}

const toPath = (chemin: string[]) => {
  const parts = toParts(chemin)
  return parts.length ? "/" + parts.join("/") : "/"
}

export function generateStaticParams() {
  const content = getPages("fr").map((page) => ({ chemin: page.path.split("/").filter(Boolean) }))
  const seo = seoPages().map((page) => ({ chemin: page.segments }))
  const withEn = (items: { chemin: string[] }[]) => items.map((item) => ({ chemin: [...item.chemin, "en"] }))
  return [...content, ...withEn(content), ...seo, ...withEn(seo)]
}

type Props = { params: Promise<{ chemin: string[] }> }

/** The services hub also lists the pages written with the SEO playbook (one click from the hub). */
function withPlaybookPages(page: PageDef, relatedTitle: string): PageDef {
  if (page.path !== "/services") return page
  const links = seoPages()
    .filter((p) => p.slug.startsWith("/services/"))
    .map((p) => ({ label: p.label, href: p.slug }))
  if (!links.length) return page
  return { ...page, blocks: [...page.blocks, { kind: "related", title: relatedTitle, links }] }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chemin } = await params
  const locale = await getLocale()
  const path = toPath(chemin)
  const content = getPage(path, locale)
  if (content) {
    return {
      title: content.title,
      description: content.description,
      alternates: localeAlternatesFor(path, locale),
    }
  }
  const page = seoPage(toParts(chemin))
  return page ? seoMetadata(page) : {}
}

export default async function CatchAllPage({ params }: Props) {
  const { chemin } = await params
  const path = toPath(chemin)
  const fr = getPage(path, "fr")
  const en = getPage(path, "en")
  if (fr || en) {
    const chromeFr = getHomeChrome("fr")
    const chromeEn = getHomeChrome("en")
    return (
      <ContentPage
        pages={{
          fr: fr ? withPlaybookPages(fr, chromeFr.playbookRelated) : undefined,
          en: en ? withPlaybookPages(en, chromeEn.playbookRelated) : undefined,
        }}
      />
    )
  }
  const page = seoPage(toParts(chemin))
  if (!page) notFound()
  return <SeoArticle page={page} />
}
