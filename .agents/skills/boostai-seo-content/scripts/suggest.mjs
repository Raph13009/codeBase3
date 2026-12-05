#!/usr/bin/env node
/**
 * What French users actually type: Google autocomplete, free, no key.
 *   node suggest.mjs "serveur ia entreprise"
 * Expands the seed with question words and prepositions. Prints unique suggestions.
 * Autocomplete order is a rough popularity signal, not a search volume.
 */
import { args } from "./lib.mjs";

const seed = args()._.join(" ").trim();
if (!seed) {
  console.error('usage: suggest.mjs "mot clé"');
  process.exit(1);
}
const prefixes = ["comment", "combien", "quel", "quelle", "pourquoi", "est-ce que", "meilleur"];
const suffixes = ["prix", "alternative", "rgpd", "vs", "pour avocat", "pour pme", "open source", "gratuit"];
const queries = [seed, ...prefixes.map((p) => `${p} ${seed}`), ...suffixes.map((s) => `${seed} ${s}`)];
const seen = new Map();
for (const q of queries) {
  try {
    const res = await fetch(`https://suggestqueries.google.com/complete/search?client=firefox&hl=fr&gl=fr&q=${encodeURIComponent(q)}`, {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(10000),
    });
    const [, list] = await res.json();
    list.forEach((s, i) => !seen.has(s) && seen.set(s, i));
  } catch {
    /* one failed expansion is not worth stopping for */
  }
}
[...seen.keys()].forEach((s) => console.log(s));
console.error(`\n${seen.size} suggestions pour « ${seed} »`);
