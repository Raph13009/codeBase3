#!/usr/bin/env node
/**
 * Compact inventory of everything already on the site, to avoid duplicates and
 * cannibalization and to pick internal links.
 *   node inventory.mjs            readable list
 *   node inventory.mjs --json     same, as JSON
 */
import fs from "node:fs";
import path from "node:path";
import { REPO, args, postsLib } from "./lib.mjs";

const a = args();
const content = path.join(REPO, "src/content");
const pages = [];
for (const f of fs.readdirSync(content).filter((f) => /^pages-.*\.ts$/.test(f))) {
  const src = fs.readFileSync(path.join(content, f), "utf8");
  const re = /path:\s*(?:`\$\{IA_LOCALE_PATH\}([^`]*)`|IA_LOCALE_PATH|"([^"]+)")[\s\S]*?title:\s*"([^"]+)"/g;
  for (const m of src.matchAll(re)) {
    const p = m[2] ?? `/services/ia-locale${m[1] ?? ""}`;
    pages.push({ path: p, title: m[3] });
  }
}
const work = fs.readFileSync(path.join(REPO, "src/components/studio/work.ts"), "utf8");
const [webSrc, agentSrc] = work.split("const AGENTS");
const caseRe = /\n\s{4}id: "([^"]+)",[\s\S]*?name: "([^"]+)",[\s\S]*?category: "([^"]+)"/g;
const cases = [
  ...[...webSrc.matchAll(caseRe)].map((m) => ({ path: `/project/${m[1]}`, name: m[2], category: m[3] })),
  ...[...agentSrc.matchAll(caseRe)].map((m) => ({ path: `/agent/${m[1]}`, name: m[2], category: m[3] })),
];
const posts = postsLib.loadPosts({ includeDrafts: true }).map((p) => ({
  path: `/blog/${p.slug}`,
  title: p.title,
  primaryKeyword: p.primaryKeyword,
  category: p.category,
  status: p.status,
  date: p.date,
}));

if (a.json) console.log(JSON.stringify({ pages, cases, posts }, null, 2));
else {
  console.log("## Pages de service (cibles de maillage, et sujets déjà couverts)");
  pages.forEach((p) => console.log(`${p.path}  |  ${p.title}`));
  console.log("\n## Réalisations (hrefs vérifiés : /project/<id> ou /agent/<id>, voir work.ts)");
  cases.forEach((c) => console.log(`${c.path}  |  ${c.name} (${c.category})`));
  console.log(`\n## Articles du blog (${posts.length})`);
  posts.forEach((p) => console.log(`${p.path}  |  ${p.status}  |  ${p.primaryKeyword}  |  ${p.title}`));
  console.log("\nCatégories : " + postsLib.CATEGORIES.map((c) => c.id).join(", "));
}
