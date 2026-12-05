#!/usr/bin/env node
/**
 * Checks posts against the editorial and SEO rules (same code the build runs).
 *   node validate.mjs                 all posts
 *   node validate.mjs <slug> [--links] one post; --links also checks that every external URL answers
 * Errors block publication, warnings are for the author. Exit code 1 on errors.
 */
import { args, postsLib } from "./lib.mjs";

const a = args();
const all = postsLib.loadPosts({ includeDrafts: true });
const known = postsLib.knownSitePaths(all);
const targets = a._[0] ? all.filter((p) => p.slug === a._[0]) : all;
if (!targets.length) {
  console.error("aucun article trouvé");
  process.exit(1);
}

let failed = false;
for (const post of targets) {
  // Validate as if published: that is the bar a post must clear before going live
  const { errors, warnings } = postsLib.validatePost({ ...post, status: "published" }, { knownPaths: known, others: all });
  if (a.links) {
    const urls = [...new Set([...post.sources.map((s) => s.url), ...[...post.body.matchAll(/\]\((https?:\/\/[^)\s]+)/g)].map((m) => m[1])])];
    for (const url of urls) {
      try {
        let res = await fetch(url, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(15000), headers: { "User-Agent": "Mozilla/5.0" } });
        if (res.status === 405 || res.status === 403) res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(15000), headers: { "User-Agent": "Mozilla/5.0" } });
        if (res.status >= 400) (res.status === 403 || res.status === 429 ? warnings : errors).push(`lien ${res.status} : ${url}`);
      } catch (e) {
        warnings.push(`lien injoignable (${e.name}) : ${url}`);
      }
    }
  }
  console.log(`\n${post.slug}  [${post.status}]  ${post.words} mots, ${post.readingMinutes} min`);
  errors.forEach((e) => console.log(`  ERREUR  ${e}`));
  warnings.forEach((w) => console.log(`  attention  ${w}`));
  if (!errors.length && !warnings.length) console.log("  OK");
  if (errors.length) failed = true;
}
process.exit(failed ? 1 : 0);
