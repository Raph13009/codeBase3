#!/usr/bin/env node
/**
 * Turns raw Search Console rows (saved from the Composio tool
 * GOOGLE_SEARCH_CONSOLE_SEARCH_ANALYTICS_QUERY) into compact signals.
 *
 *   node analyze.mjs gsc <queries28.json> <queries90.json> [<pages28.json> <pages90.json>]
 *   node analyze.mjs performance <pages90.json> [<pages28.json>]   metrics of published posts
 *   node analyze.mjs score <candidates.json>                       rank topic candidates
 *
 * Input files can be the raw tool response or a plain array of rows.
 */
import fs from "node:fs";
import { args, config, postsLib, rowsOf } from "./lib.mjs";

const a = args();

const key = (r) => r.keys?.[0] ?? "";
const pct = (n) => `${(n * 100).toFixed(1)} %`;
const line = (r) => `${key(r)}  |  ${r.impressions} impr.  |  ${r.clicks} clics  |  ctr ${pct(r.ctr)}  |  pos ${r.position.toFixed(1)}`;
const min = config.minImpressionsForSignal;

if (a._[0] === "gsc") {
  const [q28, q90, p28, p90] = a._.slice(1).map(rowsOf);
  const prior = new Map(q90.map((r) => [key(r), r]));
  const sum = (rows, f) => rows.reduce((t, r) => t + r[f], 0);
  console.log(`## Totaux\n28 j : ${sum(q28, "impressions")} impressions, ${sum(q28, "clicks")} clics (${q28.length} requêtes)`);
  console.log(`90 j : ${sum(q90, "impressions")} impressions, ${sum(q90, "clicks")} clics (${q90.length} requêtes)`);
  if (sum(q90, "impressions") < 200)
    console.log("\nATTENTION : volume très faible. Les tendances ci-dessous sont indicatives ; pondérer par Google Trends, SERP et concurrents.");

  // Emerging: daily rate over 28 d at least doubles the rate of the 62 d before, or the query is new
  const emerging = q28
    .filter((r) => {
      const old = prior.get(key(r));
      const before = old ? (old.impressions - r.impressions) / 62 : 0;
      return r.impressions >= 3 && r.impressions / 28 >= 2 * before;
    })
    .sort((x, y) => y.impressions - x.impressions)
    .slice(0, 15);
  console.log("\n## Requêtes émergentes (28 j)");
  emerging.forEach((r) => console.log(line(r)));

  console.log("\n## Positions 5 à 30 (90 j) : à pousser, article ou mise à jour");
  q90
    .filter((r) => r.position >= 5 && r.position <= 30)
    .sort((x, y) => y.impressions - x.impressions)
    .slice(0, 20)
    .forEach((r) => console.log(line(r)));

  if (p90) {
    console.log("\n## Pages avec beaucoup d'impressions et peu de clics (90 j)");
    p90
      .filter((r) => r.impressions >= min && r.ctr < 0.02)
      .sort((x, y) => y.impressions - x.impressions)
      .slice(0, 10)
      .forEach((r) => console.log(line(r)));
  }
  if (p28) {
    console.log("\n## Pages (28 j)");
    p28.slice(0, 10).forEach((r) => console.log(line(r)));
  }
} else if (a._[0] === "performance") {
  const p90 = rowsOf(a._[1]);
  const p28 = a._[2] ? rowsOf(a._[2]) : [];
  const origin = config.siteUrl;
  const posts = postsLib.loadPosts();
  console.log(`## Articles publiés (${posts.length})`);
  for (const post of posts) {
    const url = `${origin}/blog/${post.slug}`;
    const r90 = p90.find((r) => key(r).replace(/\/$/, "") === url);
    const age = Math.floor((Date.now() - Date.parse(post.updated || post.date)) / 864e5);
    let advice = "RAS";
    if (age < config.reviewAfterDays) advice = `trop récent (${age} j), attendre ${config.reviewAfterDays} j`;
    else if (!r90) advice = "aucune impression : vérifier l'indexation (inspection d'URL), le maillage entrant, le titre";
    else if (r90.impressions >= min && r90.ctr < 0.02) advice = "impressions sans clics : réécrire title et description";
    else if (r90.position >= 5 && r90.position <= 30) advice = "position 5 à 30 : enrichir le contenu, ajouter sources, FAQ, liens entrants";
    console.log(`${post.slug}  |  ${age} j  |  ${r90 ? line(r90).split("|").slice(1).join("|").trim() : "pas de données"}  =>  ${advice}`);
  }
} else if (a._[0] === "score") {
  /**
   * Candidate: { topic, primaryKeyword, intent, seo, competition, freshness, existing }
   * Scales 0 to 5. intent = commercial value for BoostAI, seo = demand and ranking potential,
   * competition = difficulty (5 hardest), freshness = timeliness. existing = URL when the topic is already covered.
   */
  const ranked = JSON.parse(fs.readFileSync(a._[1], "utf8"))
    .map((c) => {
      // intent 3, demand 2, freshness 1.5, ease (5 minus competition) 1.5: max 40
      const raw = c.intent * 3 + c.seo * 2 + c.freshness * 1.5 + (5 - c.competition) * 1.5;
      const score = Math.round((raw / 40) * 100);
      return { ...c, score, decision: c.existing ? `mettre à jour ${c.existing}` : "nouvel article" };
    })
    .sort((x, y) => y.score - x.score);
  ranked.forEach((c, i) => console.log(`${i + 1}. [${c.score}] ${c.topic}  (${c.primaryKeyword})  =>  ${c.decision}`));
} else {
  console.error("usage: analyze.mjs gsc|performance|score ...");
  process.exit(1);
}
