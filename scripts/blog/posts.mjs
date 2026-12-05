/**
 * Blog content source of truth: Markdown files in content/blog/<slug>.md.
 *
 * Shared by the Vite plugin (virtual:blog), the build-time prerender (sitemap,
 * llms.txt, static HTML) and the scripts of the boostai-seo-content skill, so
 * the site and the tooling can never disagree about what a post is.
 *
 * Plain Node ESM, no alias, no React.
 */
import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import YAML from "yaml";

export const ROOT = process.cwd();
export const BLOG_DIR = path.join(ROOT, "content", "blog");
export const SITE_URL = "https://www.boostaiconsulting.com";

/** Categories shown as filters. `intent` pre-selects the lead form, `service` is the page the post points to. */
export const CATEGORIES = [
  {
    id: "ia-souveraine",
    label: "IA souveraine",
    intent: "diagnostic",
    service: { label: "IA locale, privée et souveraine", href: "/services/ia-locale" },
  },
  {
    id: "developpement-logiciel",
    label: "Développement logiciel",
    intent: "projet",
    service: { label: "Logiciels métier, SaaS et applications", href: "/services/developpement-logiciel" },
  },
  {
    id: "automatisation",
    label: "Automatisation",
    intent: "agents",
    service: { label: "IA, agents et automatisations", href: "/services/intelligence-artificielle" },
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    intent: "diagnostic",
    service: { label: "Serveur IA NVIDIA en entreprise", href: "/services/ia-locale/serveur-ia-nvidia-entreprise" },
  },
  {
    id: "intelligence-artificielle",
    label: "Intelligence artificielle",
    intent: "agents",
    service: { label: "IA, agents et automatisations", href: "/services/intelligence-artificielle" },
  },
];

export const STATUSES = ["draft", "published"];

/* ------------------------------------------------------------------ parsing */

export function parseFrontMatter(raw) {
  const m = raw.replace(/^\uFEFF/, "").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error("front matter manquant (le fichier doit commencer par ---)");
  return { data: YAML.parse(m[1]) ?? {}, body: m[2] };
}

const slugify = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const stripTags = (s) => s.replace(/<[^>]+>/g, "");

/** Markdown to { html, toc }. H2 and H3 get ids and feed the table of contents. */
export function renderMarkdown(body) {
  const toc = [];
  const used = new Set();
  const md = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        if (depth < 2 || depth > 3) return `<h${depth}>${inner}</h${depth}>\n`;
        const text = stripTags(inner);
        let id = slugify(text) || "section";
        for (let i = 2; used.has(id); i++) id = `${slugify(text)}-${i}`;
        used.add(id);
        toc.push({ id, text, depth });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
    },
  });
  let html = md.parse(body);
  html = html
    .replace(/<table>/g, '<div class="bl-table"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<a href="(https?:\/\/[^"]+)"/g, (full, href) =>
      href.startsWith(SITE_URL) ? full : `<a href="${href}" target="_blank" rel="noopener"`,
    );
  return { html, toc };
}

const wordsOf = (body) => body.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;

export function parsePost(raw, file) {
  const slug = path.basename(file).replace(/\.md$/, "");
  const { data, body } = parseFrontMatter(raw);
  const { html, toc } = renderMarkdown(body);
  const words = wordsOf(body);
  const date = String(data.date ?? "");
  return {
    slug,
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    category: String(data.category ?? ""),
    date,
    updated: String(data.updated ?? date),
    status: data.status ?? "draft",
    author: data.author ?? "Raphaël Levy",
    keywords: data.keywords ?? [],
    primaryKeyword: data.primaryKeyword ?? "",
    featured: data.featured === true,
    image: data.image ?? null,
    sources: data.sources ?? [],
    faq: data.faq ?? [],
    related: data.related ?? [],
    words,
    readingMinutes: Math.max(1, Math.round(words / 230)),
    html,
    toc,
    body,
  };
}

/** Every post of content/blog, newest first. Drafts only when asked (dev server, skill scripts). */
export function loadPosts({ includeDrafts = false, dir = BLOG_DIR } = {}) {
  if (!fs.existsSync(dir)) return [];
  const posts = [];
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_"))) {
    const post = parsePost(fs.readFileSync(path.join(dir, file), "utf8"), file);
    if (post.status === "published" || includeDrafts) posts.push(post);
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

/* --------------------------------------------------------------- validation */

const AI_TELLS = [
  "dans un monde où",
  "à l'ère de",
  "à l'heure où",
  "il est important de noter",
  "il convient de souligner",
  "il est essentiel de",
  "n'hésitez pas",
  "plongeons",
  "révolutionn",
  "de nos jours",
  "dans le paysage",
  "en conclusion",
  "en résumé,",
  "game changer",
  "incontournable",
  "véritable atout",
  "tisser des liens",
  "booster votre",
  "dans cet article, nous allons",
];

/** Text without code blocks, URLs and Markdown link targets (hyphens there are legitimate). */
const prose = (s) =>
  s
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/\]\([^)]*\)/g, "] ")
    .replace(/https?:\/\/\S+/g, " ");

export function dashProblems(text) {
  // Markdown list markers and table rules are structure, not punctuation
  const t = prose(text).replace(/^[ \t]*(?:[-*+]|\d+\.)[ \t]+/gm, "").replace(/^[ \t]*\|?[ \t:|-]*---[ \t:|-]*$/gm, "");
  const out = [];
  if (/[—–]/.test(t)) out.push("tiret cadratin ou demi-cadratin");
  if (/[^\S\n]-[^\S\n]/.test(t)) out.push("tiret utilisé comme ponctuation (' - ')");
  return out;
}

const tokens = (s) =>
  new Set(
    slugify(s)
      .split("-")
      .filter((w) => w.length > 3),
  );

const jaccard = (a, b) => {
  const inter = [...a].filter((x) => b.has(x)).length;
  return inter / (a.size + b.size - inter || 1);
};

/**
 * Checks one post. `knownPaths` (Set) enables the internal link check,
 * `others` (posts) the duplicate and cannibalization check.
 */
export function validatePost(post, { knownPaths, others = [] } = {}) {
  const errors = [];
  const warnings = [];
  const published = post.status === "published";
  const bad = (cond, msg, soft = false) => cond && (soft || !published ? warnings : errors).push(msg);
  const must = (cond, msg) => cond && errors.push(msg);

  must(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug), `slug invalide : ${post.slug}`);
  must(!post.title, "title manquant");
  must(!post.description, "description manquante");
  must(!CATEGORIES.some((c) => c.id === post.category), `category inconnue : ${post.category} (${CATEGORIES.map((c) => c.id).join(", ")})`);
  must(!/^\d{4}-\d{2}-\d{2}$/.test(post.date), "date invalide (AAAA-MM-JJ)");
  must(!STATUSES.includes(post.status), `status invalide : ${post.status}`);
  must(!post.primaryKeyword, "primaryKeyword manquant");

  warnings.push(...[post.title.length > 65 && `title long (${post.title.length} caractères, visez 60 ou moins)`].filter(Boolean));
  warnings.push(
    ...[post.description.length > 160 && `description longue (${post.description.length} caractères, visez 155 ou moins)`].filter(Boolean),
  );
  warnings.push(...[post.description && post.description.length < 110 && "description courte (moins de 110 caractères)"].filter(Boolean));

  for (const [label, value] of [["title", post.title], ["description", post.description], ["corps", post.body], ...post.faq.map((f, i) => [`faq ${i + 1}`, `${f.q} ${f.a}`])]) {
    for (const p of dashProblems(value)) errors.push(`${label} : ${p}`);
  }
  for (const phrase of AI_TELLS) {
    if (post.body.toLowerCase().includes(phrase)) warnings.push(`formulation à éviter : « ${phrase} »`);
  }

  must(/^# /m.test(post.body.replace(/```[\s\S]*?```/g, "")), "le corps contient un H1 : le titre du front matter est déjà le H1");
  bad(post.toc.filter((t) => t.depth === 2).length < 3, "moins de 3 sections H2");
  bad(post.words < 500, `article court (${post.words} mots) : vérifiez que le sujet est traité en profondeur`, true);

  // Publication requirements
  bad(!post.image?.src, "image de couverture manquante");
  if (post.image?.src) {
    must(published && !fs.existsSync(path.join(ROOT, "public", post.image.src)), `image introuvable : public${post.image.src}`);
    bad(!post.image.alt, "image.alt manquant");
    bad(!post.image.license || !post.image.sourceUrl || !post.image.credit, "image : credit, license et sourceUrl obligatoires");
  }
  bad(post.sources.length < 2, "au moins 2 sources externes sont attendues");
  for (const s of post.sources) must(!s.title || !/^https:\/\//.test(s.url ?? ""), `source invalide : ${JSON.stringify(s)}`);
  bad(post.faq.length < 2, "au moins 2 questions FAQ sont attendues pour le GEO");

  // Internal links must exist
  const internal = [...post.body.matchAll(/\]\((\/[^)\s#?]*)/g)].map((m) => m[1].replace(/\/$/, "") || "/");
  bad(new Set(internal).size < 3, "moins de 3 liens internes distincts", true);
  if (knownPaths) for (const l of new Set(internal)) must(!knownPaths.has(l), `lien interne inconnu : ${l}`);
  bad(!post.body.includes("](http"), "aucun lien vers une source externe dans le corps", true);

  // Duplicates and cannibalization against other posts
  for (const o of others.filter((o) => o.slug !== post.slug)) {
    must(o.primaryKeyword && o.primaryKeyword.toLowerCase() === post.primaryKeyword.toLowerCase(), `même mot-clé principal que ${o.slug}`);
    const sim = jaccard(tokens(post.title), tokens(o.title));
    if (sim >= 0.5) warnings.push(`titre très proche de ${o.slug} (${Math.round(sim * 100)} %) : risque de cannibalisation`);
  }
  return { errors, warnings };
}

/** Paths a post may link to: static pages of src/content, blog posts and a few fixed routes. */
export function knownSitePaths(posts = []) {
  const set = new Set(["/", "/contact", "/realisations", "/about", "/blog", "/services", "/secteurs", "/Convert", "/fr/agentic-commerce", "/en/agentic-commerce"]);
  const dir = path.join(ROOT, "src", "content");
  for (const f of fs.readdirSync(dir).filter((f) => f.startsWith("pages-") && f.endsWith(".ts"))) {
    for (const m of fs.readFileSync(path.join(dir, f), "utf8").matchAll(/path:\s*(?:`([^`]+)`|"([^"]+)")/g)) {
      const v = m[1] ?? m[2];
      if (v.startsWith("/")) set.add(v);
    }
  }
  const ia = fs.readFileSync(path.join(dir, "ia-locale.ts"), "utf8").match(/IA_LOCALE_PATH\s*=\s*"([^"]+)"/)?.[1];
  if (ia) {
    set.add(ia);
    for (const m of fs.readFileSync(path.join(dir, "pages-ia.ts"), "utf8").matchAll(/\$\{IA_LOCALE_PATH\}(\/[a-z0-9-]+)/g)) set.add(ia + m[1]);
  }
  // Case studies: /project/:id (web) and /agent/:id (agents), see src/components/studio/work.ts
  const [web, agents = ""] = fs.readFileSync(path.join(ROOT, "src", "components", "studio", "work.ts"), "utf8").split("const AGENTS");
  for (const m of web.matchAll(/\n\s{4}id: "([^"]+)"/g)) set.add(`/project/${m[1]}`);
  for (const m of agents.matchAll(/\n\s{4}id: "([^"]+)"/g)) set.add(`/agent/${m[1]}`);
  for (const p of posts) set.add(`/blog/${p.slug}`);
  return set;
}
