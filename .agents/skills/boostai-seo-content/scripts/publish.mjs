#!/usr/bin/env node
/**
 * Turns a draft into a published post once it passes validation.
 *   node publish.mjs <slug> [--push]
 * Sets status: published, logs the history, and with --push commits and pushes
 * (Vercel deploys from git: the post then appears on /blog, in its category and in sitemap.xml).
 */
import fs from "node:fs";
import { execSync } from "node:child_process";
import { args, postFile, postsLib, REPO } from "./lib.mjs";

const a = args();
const slug = a._[0];
if (!slug) {
  console.error("usage: publish.mjs <slug> [--push]");
  process.exit(1);
}
const all = postsLib.loadPosts({ includeDrafts: true });
const post = all.find((p) => p.slug === slug);
if (!post) throw new Error("article introuvable");
const { errors } = postsLib.validatePost({ ...post, status: "published" }, { knownPaths: postsLib.knownSitePaths(all), others: all });
if (errors.length) {
  console.error(`Publication refusée :\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
const file = postFile(slug);
fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace(/^status:\s*draft\s*$/m, "status: published"));
execSync(`node ${new URL("./history.mjs", import.meta.url).pathname} log ${slug}`, { stdio: "inherit" });
console.log(`${slug} : published`);
if (a.push) {
  // Worktree may track origin/main under another local branch name (e.g. refonte/agence-ia).
  execSync(
    `git add content/blog public/blog && git commit -m ${JSON.stringify(`blog: ${post.title}`)} && git push origin HEAD:main`,
    { cwd: REPO, stdio: "inherit" },
  );
}
