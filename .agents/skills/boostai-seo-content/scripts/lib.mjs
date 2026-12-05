/** Helpers shared by the skill scripts. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const SKILL_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CANDIDATES = [
  path.resolve(SKILL_DIR, "..", "..", ".."),
  path.resolve(SKILL_DIR, "..", "..", "..", "..", "codeBase3-next"),
  path.resolve(process.cwd()),
];
const isNext = (dir) => fs.existsSync(path.join(dir, "next.config.ts")) || fs.existsSync(path.join(dir, "next.config.js"));
export const REPO = CANDIDATES.find(isNext);
if (!REPO) {
  console.error(
    "Dépôt Next.js introuvable (next.config.ts).\n" +
      "Ouvre le worktree de production (ex. codeBase3-next) ou place ce skill dans ce dépôt.",
  );
  process.exit(1);
}
process.chdir(REPO); // scripts/blog/posts.mjs resolves content/ from the cwd
if (REPO !== CANDIDATES[0]) console.error(`skill : dépôt Next → ${REPO}`);

export const config = JSON.parse(fs.readFileSync(path.join(SKILL_DIR, "config.json"), "utf8"));
export const postsLib = await import(path.join(REPO, "scripts/blog/posts.mjs"));
export const HISTORY_FILE = path.join(REPO, "content/blog/history.json");

export const readHistory = () => (fs.existsSync(HISTORY_FILE) ? JSON.parse(fs.readFileSync(HISTORY_FILE, "utf8")) : []);
export const writeHistory = (h) => {
  fs.mkdirSync(path.dirname(HISTORY_FILE), { recursive: true });
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(h, null, 2) + "\n");
};

/** --key value / --flag parsing. Positional arguments are returned in _. */
export function args(argv = process.argv.slice(2)) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const next = argv[i + 1];
      if (next === undefined || next.startsWith("--")) out[a.slice(2)] = true;
      else {
        out[a.slice(2)] = next;
        i++;
      }
    } else out._.push(a);
  }
  return out;
}

export const today = () => new Date().toISOString().slice(0, 10);
export const postFile = (slug) => path.join(postsLib.BLOG_DIR, `${slug}.md`);

/** First array named "rows" found anywhere in the JSON. */
export function rowsOf(file) {
  const find = (v) => {
    if (!v || typeof v !== "object") return null;
    if (Array.isArray(v.rows)) return v.rows;
    if (Array.isArray(v)) return v.length && v[0]?.keys ? v : null;
    for (const x of Object.values(v)) {
      const r = find(x);
      if (r) return r;
    }
    return null;
  };
  return find(JSON.parse(fs.readFileSync(file, "utf8"))) ?? [];
}

