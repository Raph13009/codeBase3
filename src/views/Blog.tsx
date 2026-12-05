"use client";

import { useMemo } from "react";
import { useSearchParams } from "@/lib/router-compat";
import { PostCard } from "@/components/blog/PostCard";
import { PageSeo } from "@/components/offer/PageSeo";
import { Icon, StLink } from "@/components/studio/motion";
import { ALL_CATEGORIES } from "@/content/blog";
import { BLOG_DESCRIPTION, BLOG_PATH, BLOG_TITLE, blogIndexSchemas, type Post } from "@/content/blog-seo";
import { DIAGNOSTIC_HREF } from "@/content/site";
import "@/styles/blog.css";

const PAGE_SIZE = 9;

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const haystack = (p: Post) =>
  fold([p.title, p.description, p.keywords.join(" "), ALL_CATEGORIES.find((c) => c.id === p.category)?.label ?? ""].join(" "));

type Props = { posts: Post[] };

/** /blog: featured post, category filters, search and paginated grid. */
export default function Blog({ posts }: Props) {
  const [params, setParams] = useSearchParams();
  const category = params.get("categorie") ?? "";
  const query = params.get("q") ?? "";
  const page = Math.max(1, Number(params.get("page")) || 1);

  const update = (next: Record<string, string>) => {
    const p = new URLSearchParams(params);
    for (const [k, v] of Object.entries(next)) {
      if (v) p.set(k, v);
      else p.delete(k);
    }
    if (!("page" in next)) p.delete("page");
    setParams(p, { replace: true, preventScrollReset: true });
  };

  const filtering = Boolean(category || query);
  const featured = useMemo(() => posts.find((p) => p.featured) ?? posts[0], [posts]);

  const matches = useMemo(() => {
    const terms = fold(query).split(/\s+/).filter(Boolean);
    return posts
      .filter((p) => (!category || p.category === category) && terms.every((t) => haystack(p).includes(t)))
      .filter((p) => filtering || p.slug !== featured?.slug);
  }, [posts, category, query, filtering, featured]);

  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = matches.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const counts = (id: string) => posts.filter((p) => p.category === id).length;

  return (
    <>
      <PageSeo title={BLOG_TITLE} description={BLOG_DESCRIPTION} path={BLOG_PATH} schemas={blogIndexSchemas(posts)} />
      <main id="contenu" tabIndex={-1} className="of-page bl-page">
        <header className="of-hero of-hero--page bl-hero">
          <div className="of-wrap">
            <nav aria-label="Fil d'Ariane" className="of-crumbs">
              <ol>
                <li>
                  <StLink href="/">Accueil</StLink>
                </li>
                <li>
                  <span aria-current="page">Blog</span>
                </li>
              </ol>
            </nav>
            <p className="of-eyebrow">Le blog</p>
            <h1 className="of-h1">
              L'IA et le logiciel, <span className="serif">vus du terrain</span>
            </h1>
            <p className="of-hero-lede">
              Des analyses sourcées sur l'IA locale et souveraine, les serveurs IA, le développement logiciel et
              l'automatisation. Écrites pour celles et ceux qui décident.
            </p>

            <div className="bl-tools">
              <ul className="bl-filters" aria-label="Filtrer par catégorie">
                <li>
                  <button type="button" aria-pressed={!category} onClick={() => update({ categorie: "" })}>
                    Tous <span>{posts.length}</span>
                  </button>
                </li>
                {ALL_CATEGORIES.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      aria-pressed={category === c.id}
                      onClick={() => update({ categorie: category === c.id ? "" : c.id })}
                    >
                      {c.label} <span>{counts(c.id)}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <form className="bl-search" role="search" onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="bl-q" className="sr-only">
                  Rechercher un article
                </label>
                <input
                  id="bl-q"
                  type="search"
                  value={query}
                  placeholder="Rechercher un article"
                  onChange={(e) => update({ q: e.target.value })}
                  autoComplete="off"
                />
              </form>
            </div>

            {!filtering && featured ? (
              <div className="bl-featured">
                <p className="of-kicker">
                  <span>À la une</span>
                </p>
                <PostCard post={featured} variant="featured" />
              </div>
            ) : null}
          </div>
        </header>

        {visible.length > 0 || filtering || posts.length === 0 ? (
          <section className="of-sec of-sec--paper bl-list" aria-labelledby="bl-list-title">
            <div className="of-wrap">
              <div className="of-head">
                <p className="of-kicker">
                  <span>{filtering ? "Résultats" : "Derniers articles"}</span>
                </p>
                <h2 className="of-h2" id="bl-list-title">
                  {filtering ? `${matches.length} article${matches.length > 1 ? "s" : ""}` : "Tous les articles"}
                </h2>
              </div>

              {visible.length ? (
                <ul className="bl-grid">
                  {visible.map((p) => (
                    <li key={p.slug}>
                      <PostCard post={p} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="bl-empty">
                  {posts.length === 0 ? (
                    <>
                      <h3>Les premiers articles arrivent.</h3>
                      <p>En attendant, parlez-nous de votre projet : nous répondons sous 24 h.</p>
                    </>
                  ) : (
                    <>
                      <h3>Aucun article ne correspond.</h3>
                      <p>Essayez un autre mot ou retirez le filtre.</p>
                      <button type="button" className="of-btn" onClick={() => update({ categorie: "", q: "" })}>
                        Voir tous les articles
                      </button>
                    </>
                  )}
                </div>
              )}

              {pages > 1 ? (
                <nav className="bl-pager" aria-label="Pagination">
                  <button type="button" disabled={current === 1} onClick={() => update({ page: String(current - 1) })}>
                    <Icon name="arrow-left" /> Précédent
                  </button>
                  <ol>
                    {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                      <li key={n}>
                        <button
                          type="button"
                          aria-current={n === current ? "page" : undefined}
                          onClick={() => update({ page: n === 1 ? "" : String(n) })}
                        >
                          {n}
                        </button>
                      </li>
                    ))}
                  </ol>
                  <button type="button" disabled={current === pages} onClick={() => update({ page: String(current + 1) })}>
                    Suivant <Icon name="arrow" />
                  </button>
                </nav>
              ) : null}
            </div>
          </section>
        ) : null}

        <section className="of-sec bl-cta" aria-labelledby="bl-cta-title">
          <div className="of-wrap bl-cta-grid">
            <div>
              <p className="of-kicker">
                <span>Passer à l'action</span>
              </p>
              <h2 className="of-h2" id="bl-cta-title">
                Un projet d'IA ou de <span className="serif">logiciel&nbsp;?</span>
              </h2>
              <p className="of-intro bl-cta-text">
                Un diagnostic gratuit pour savoir ce qui est réaliste, par où commencer et ce que cela coûte.
              </p>
            </div>
            <div className="of-actions">
              <StLink href={DIAGNOSTIC_HREF} className="of-btn">
                Réserver un diagnostic gratuit <Icon name="arrow" />
              </StLink>
              <StLink href="/contact" className="of-btn of-btn--ghost">
                Parler de mon projet
              </StLink>
              <StLink href="/services" className="of-btn of-btn--ghost">
                Voir nos services
              </StLink>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
