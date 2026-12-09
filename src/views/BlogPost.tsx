"use client";

import { useEffect, useState } from "react";
import { PostCard } from "@/components/blog/PostCard";
import { LeadForm } from "@/components/offer/LeadForm";
import { PageSeo } from "@/components/offer/PageSeo";
import { StLink } from "@/components/studio/motion";
import { findCategory, formatDate, relatedPosts } from "@/content/blog";
import { CTA_COPY } from "@/content/blog-cta";
import { postImageUrl, postPath, postSchemas, schemaDate, type Post } from "@/content/blog-seo";
import "@/styles/blog.css";
import { useLocale } from "@/i18n/locale-context";
import { getUi } from "@/i18n/ui";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  useEffect(() => {
    const heads = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!heads.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-90px 0px -70% 0px" },
    );
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [ids.join("|")]);
  return active;
}

function Toc({
  post,
  active,
  className,
  tocLabel,
  faqLabel,
  sourcesLabel,
}: {
  post: Post;
  active: string;
  className?: string;
  tocLabel: string;
  faqLabel: string;
  sourcesLabel: string;
}) {
  return (
    <nav className={className} aria-label={tocLabel}>
      <p className="bl-toc-title">{tocLabel}</p>
      <ol>
        {post.toc.map((t) => (
          <li key={t.id} data-depth={t.depth}>
            <StLink href={`#${t.id}`} aria-current={active === t.id ? "location" : undefined}>
              {t.text}
            </StLink>
          </li>
        ))}
        {post.faq.length ? (
          <li data-depth={2}>
            <StLink href="#faq" aria-current={active === "faq" ? "location" : undefined}>
              {faqLabel}
            </StLink>
          </li>
        ) : null}
        {post.sources.length ? (
          <li data-depth={2}>
            <StLink href="#sources" aria-current={active === "sources" ? "location" : undefined}>
              {sourcesLabel}
            </StLink>
          </li>
        ) : null}
      </ol>
    </nav>
  );
}

type Props = { post: Post; allPosts: Post[] };

export default function BlogPost({ post, allPosts }: Props) {
  const { locale } = useLocale();
  const ui = getUi(locale).blog;
  const category = findCategory(post.category);
  const copy = CTA_COPY[post.category] ?? CTA_COPY.default;
  const related = relatedPosts(allPosts, post);
  const sectionIds = [...post.toc.map((t) => t.id), ...(post.faq.length ? ["faq"] : []), ...(post.sources.length ? ["sources"] : [])];
  const active = useActiveSection(sectionIds);
  const path = postPath(post.slug);
  const draft = post.status === "draft";

  return (
    <>
      <PageSeo
        title={`${post.title} | BoostAI Consulting`}
        description={post.description}
        path={path}
        schemas={postSchemas(post, category)}
        keywords={post.keywords}
        article={{ image: postImageUrl(post), published: schemaDate(post.date), modified: schemaDate(post.updated || post.date) }}
        noindex={draft}
      />
      <main id="contenu" tabIndex={-1} className="of-page bl-page">
        {locale === "en" ? (
          <div className="of-wrap" style={{ paddingTop: 24 }}>
            <p className="of-reassure" role="status">{ui.frOnlyBanner}</p>
          </div>
        ) : null}
        <header className="of-hero of-hero--page bl-post-hero">
          <div className="of-wrap">
            <nav aria-label={locale === "en" ? "Breadcrumb" : "Fil d'Ariane"} className="of-crumbs">
              <ol>
                <li>
                  <StLink href="/">{locale === "en" ? "Home" : "Accueil"}</StLink>
                </li>
                <li>
                  <StLink href="/blog">Blog</StLink>
                </li>
                <li>
                  <span aria-current="page">{category?.label}</span>
                </li>
              </ol>
            </nav>
            <p className="of-eyebrow">
              {category?.label}
              {draft ? ` · ${ui.draft}` : ""}
            </p>
            <h1 className="of-h1 bl-title">{post.title}</h1>
            <p className="of-hero-lede">{post.description}</p>
            <p className="bl-byline">
              <span>{post.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={schemaDate(post.date)}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} {ui.minRead}</span>
              {post.updated && post.updated !== post.date ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {ui.updated} <time dateTime={schemaDate(post.updated)}>{formatDate(post.updated)}</time>
                  </span>
                </>
              ) : null}
            </p>
          </div>
        </header>

        <section className="of-sec of-sec--paper bl-body">
          <div className="of-wrap">
            {post.image ? (
              <figure className="bl-figure">
                <img
                  src={post.image.src}
                  alt={post.image.alt}
                  width={post.image.width}
                  height={post.image.height}
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption>
                  Image : {post.image.credit}, {post.image.license}.{" "}
                  <a href={post.image.sourceUrl} target="_blank" rel="noopener noreferrer">
                    Source
                  </a>
                </figcaption>
              </figure>
            ) : null}

            <div className="bl-layout">
              <aside className="bl-aside">
                <Toc post={post} active={active} className="bl-toc" tocLabel={ui.toc} faqLabel={ui.faq} sourcesLabel={ui.sources} />
              </aside>

              <div className="bl-main">
                <details className="bl-toc-mobile">
                  <summary>Sommaire</summary>
                  <Toc post={post} active={active} tocLabel={ui.toc} faqLabel={ui.faq} sourcesLabel={ui.sources} />
                </details>

                <div className="bl-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

                {post.faq.length ? (
                  <section className="bl-prose bl-faq" aria-labelledby="faq">
                    <h2 id="faq">{ui.faq}</h2>
                    {post.faq.map((f) => (
                      <div key={f.q}>
                        <h3>{f.q}</h3>
                        <p>{f.a}</p>
                      </div>
                    ))}
                  </section>
                ) : null}

                {post.sources.length ? (
                  <section className="bl-sources" aria-labelledby="sources">
                    <h2 id="sources">Sources</h2>
                    <ol>
                      {post.sources.map((s) => (
                        <li key={s.url}>
                          <a href={s.url} target="_blank" rel="noopener noreferrer">
                            {s.title}
                          </a>
                          {s.publisher ? <span>{s.publisher}</span> : null}
                          {s.accessed ? <span>consulté le {formatDate(s.accessed)}</span> : null}
                        </li>
                      ))}
                    </ol>
                  </section>
                ) : null}

                <aside className="bl-next">
                  <p className="bl-next-label">Pour aller plus loin</p>
                  <StLink href={category?.service.href ?? "/services"} className="bl-next-link">
                    {category?.service.label} <span aria-hidden="true">→</span>
                  </StLink>
                  <StLink href="/realisations" className="bl-next-link">
                    Nos réalisations <span aria-hidden="true">→</span>
                  </StLink>
                </aside>
              </div>
            </div>
          </div>
        </section>

        <LeadForm id="diagnostic" intent={category?.intent ?? "projet"} title={copy.title} text={copy.text} source={path} />

        {related.length ? (
          <section className="of-sec of-sec--paper bl-related" aria-labelledby="bl-related-title">
            <div className="of-wrap">
              <div className="of-head">
                <p className="of-kicker">
                  <span>À lire aussi</span>
                </p>
                <h2 className="of-h2" id="bl-related-title">
                  Articles similaires
                </h2>
              </div>
              <ul className="bl-grid">
                {related.map((p) => (
                  <li key={p.slug}>
                    <PostCard post={p} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
