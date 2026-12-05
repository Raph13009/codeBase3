#!/usr/bin/env node
/**
 * Scaffolds a draft: node new-post.mjs <slug> --title "..." --category <id> --keyword "mot clé"
 * The file is content/blog/<slug>.md with status draft. Fill it in, then run validate.mjs.
 */
import fs from "node:fs";
import { args, config, postFile, postsLib, today } from "./lib.mjs";

const a = args();
const slug = a._[0];
if (!slug || !a.title || !a.category || !a.keyword) {
  console.error('usage: new-post.mjs <slug> --title "..." --category <id> --keyword "..."');
  process.exit(1);
}
if (!postsLib.CATEGORIES.some((c) => c.id === a.category)) {
  console.error(`category inconnue. Valeurs : ${postsLib.CATEGORIES.map((c) => c.id).join(", ")}`);
  process.exit(1);
}
const file = postFile(slug);
if (fs.existsSync(file)) {
  console.error(`${file} existe déjà`);
  process.exit(1);
}
const q = (s) => JSON.stringify(s);
fs.mkdirSync(postsLib.BLOG_DIR, { recursive: true });
fs.writeFileSync(
  file,
  `---
title: ${q(a.title)}
description: ""
category: ${a.category}
primaryKeyword: ${q(a.keyword)}
keywords: [${q(a.keyword)}]
date: ${today()}
status: draft
author: ${q(config.author)}
featured: false
image:
  src: /blog/${slug}/cover.webp
  alt: ""
  credit: ""
  license: ""
  sourceUrl: ""
sources:
  - title: ""
    url: "https://"
    publisher: ""
    accessed: ${today()}
faq:
  - q: ""
    a: ""
---

Réponse directe à la question du lecteur en 2 ou 3 phrases (le passage qu'un moteur ou un assistant IA citera).

## Premier H2

`
);
console.log(`créé : content/blog/${slug}.md`);
