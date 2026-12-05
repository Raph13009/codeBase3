import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { SeoArticle } from "@/components/seo-article"
import { findPage, PAGES } from "@/content/pages"
import type { PageDef } from "@/content/types"
import { seoMetadata, seoPage, seoPages } from "@/lib/seo-playbook"
import ContentPage from "@/views/ContentPage"

// Two kinds of pages share this route, built once at deploy time:
//  - the commercial pages of src/content (/services, /services/ia-locale, /secteurs/…), written in code;
//  - every page of seo/pages/*.md, at the address written in its header (/services/…, /avis, /courtier-ou-banque).
// The site's own routes (/, /contact, /mentions-legales…) take precedence.
// Any other address reaches this route too: it answers with the studio's 404 page (not-found.tsx).
export const dynamicParams = true

const toPath = (chemin: string[]) => "/" + chemin.map((s) => decodeURIComponent(s)).join("/")

export function generateStaticParams() {
  return [
    ...PAGES.map((page) => ({ chemin: page.path.split("/").filter(Boolean) })),
    ...seoPages().map((page) => ({ chemin: page.segments })),
  ]
}

type Props = { params: Promise<{ chemin: string[] }> }

/** The services hub also lists the pages written with the SEO playbook (one click from the hub). */
function withPlaybookPages(page: PageDef): PageDef {
  if (page.path !== "/services") return page
  const links = seoPages()
    .filter((p) => p.slug.startsWith("/services/"))
    .map((p) => ({ label: p.label, href: p.slug }))
  if (!links.length) return page
  return { ...page, blocks: [...page.blocks, { kind: "related", title: "Nos prestations en détail", links }] }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chemin } = await params
  // The commercial pages declare their tags themselves (PageSeo)
  if (findPage(toPath(chemin))) return {}
  const page = seoPage(chemin)
  return page ? seoMetadata(page) : {}
}

export default async function CatchAllPage({ params }: Props) {
  const { chemin } = await params
  const content = findPage(toPath(chemin))
  if (content) return <ContentPage page={withPlaybookPages(content)} />
  const page = seoPage(chemin)
  if (!page) notFound()
  return <SeoArticle page={page} />
}
