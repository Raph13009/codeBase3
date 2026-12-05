#!/usr/bin/env node
/**
 * Minimal history in content/blog/history.json: topic, keywords, sources, dates, URL, score, performance.
 *   node history.mjs log <slug> [--score 78] [--reason "pourquoi ce sujet"]
 *   node history.mjs snapshot <pages.json> --days 90     store Search Console metrics of each post
 *   node history.mjs list
 */
import { args, config, postsLib, readHistory, rowsOf, today, writeHistory } from "./lib.mjs";

const a = args();
const history = readHistory();

if (a._[0] === "log" && a._[1]) {
  const post = postsLib.loadPosts({ includeDrafts: true }).find((p) => p.slug === a._[1]);
  if (!post) throw new Error("article introuvable");
  const prev = history.find((h) => h.slug === post.slug);
  const entry = {
    ...prev,
    slug: post.slug,
    url: `${config.siteUrl}/blog/${post.slug}`,
    title: post.title,
    primaryKeyword: post.primaryKeyword,
    keywords: post.keywords,
    category: post.category,
    status: post.status,
    date: post.date,
    sources: post.sources.map((s) => s.url),
    score: a.score ? Number(a.score) : prev?.score,
    reason: a.reason ?? prev?.reason,
    loggedAt: today(),
    metrics: prev?.metrics ?? [],
  };
  writeHistory([...history.filter((h) => h.slug !== post.slug), entry].sort((x, y) => y.date.localeCompare(x.date)));
  console.log(`historique mis à jour : ${post.slug}`);
} else if (a._[0] === "snapshot" && a._[1]) {
  const rows = rowsOf(a._[1]);
  let n = 0;
  for (const h of history) {
    const r = rows.find((x) => x.keys?.[0].replace(/\/$/, "") === h.url);
    h.metrics = h.metrics ?? [];
    h.metrics.push({ date: today(), days: Number(a.days ?? 90), clicks: r?.clicks ?? 0, impressions: r?.impressions ?? 0, position: r ? Number(r.position.toFixed(1)) : null });
    n++;
  }
  writeHistory(history);
  console.log(`${n} article(s) mis à jour`);
} else if (a._[0] === "list") {
  history.forEach((h) => {
    const m = h.metrics?.at(-1);
    console.log(`${h.date}  ${h.status}  ${h.slug}  [${h.primaryKeyword}]  ${m ? `${m.impressions} impr., ${m.clicks} clics, pos ${m.position}` : "pas de métriques"}`);
  });
} else {
  console.error("usage: history.mjs log <slug> | snapshot <pages.json> | list");
  process.exit(1);
}
