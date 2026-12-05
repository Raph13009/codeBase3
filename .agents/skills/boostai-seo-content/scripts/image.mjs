#!/usr/bin/env node
/**
 * Cover images with a license that allows commercial use (Wikimedia Commons by default).
 *
 *   node image.mjs search "NVIDIA DGX server rack" [--limit 12]
 *   node image.mjs fetch <slug> --file "File:Name.jpg"
 *   node image.mjs fetch <slug> --url <direct image url> --credit "..." --license "CC0" --source <page url>
 *
 * Accepted: CC0, public domain, CC BY, CC BY-SA. Refused: NC, ND, unknown licenses.
 * fetch crops to 16:9, converts to WebP (width 1600) into public/blog/<slug>/cover.webp
 * and prints the `image:` block to paste in the post front matter (alt text is yours to write).
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { REPO, args } from "./lib.mjs";

const API = "https://commons.wikimedia.org/w/api.php";
const UA = { "User-Agent": "BoostAI-blog-skill/1.0 (https://www.boostaiconsulting.com; contact@boostaiconsulting.com)" };
const OK = /^(cc0|public domain|pd\b|cc[ -]by(-sa)?\b)/i;
const NO = /(-nc|-nd|\bnc\b|\bnd\b|fair use|gfdl only)/i;
const plain = (s = "") => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

const infoOf = (p) => {
  const i = p.imageinfo?.[0];
  const m = i?.extmetadata ?? {};
  return {
    title: p.title,
    url: i?.thumburl ?? i?.url,
    original: i?.url,
    width: i?.width,
    height: i?.height,
    mime: i?.mime,
    license: plain(m.LicenseShortName?.value),
    licenseUrl: plain(m.LicenseUrl?.value),
    artist: plain(m.Artist?.value) || "Auteur inconnu",
    page: i?.descriptionurl,
    description: plain(m.ImageDescription?.value).slice(0, 140),
  };
};

const query = async (params) => {
  const url = `${API}?${new URLSearchParams({ format: "json", action: "query", prop: "imageinfo", iiprop: "url|size|mime|extmetadata", ...params })}`;
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`Commons ${res.status}`);
  return Object.values((await res.json()).query?.pages ?? {});
};

const licensed = (i) => OK.test(i.license) && !NO.test(i.license);

async function write(slug, buffer, meta) {
  const dir = path.join(REPO, "public", "blog", slug);
  fs.mkdirSync(dir, { recursive: true });
  const img = sharp(buffer).rotate().resize(1600, 900, { fit: "cover", position: sharp.strategy.attention });
  const out = await img.webp({ quality: 78 }).toBuffer({ resolveWithObject: true });
  fs.writeFileSync(path.join(dir, "cover.webp"), out.data);
  console.log(`public/blog/${slug}/cover.webp  ${out.info.width}x${out.info.height}  ${(out.data.length / 1024).toFixed(0)} Ko\n`);
  console.log(`image:
  src: /blog/${slug}/cover.webp
  alt: ""            # à écrire : décrire ce que l'on voit
  width: ${out.info.width}
  height: ${out.info.height}
  credit: ${JSON.stringify(meta.credit)}
  license: ${JSON.stringify(meta.license)}
  licenseUrl: ${JSON.stringify(meta.licenseUrl ?? "")}
  sourceUrl: ${JSON.stringify(meta.source)}`);
}

const a = args();
if (a._[0] === "search") {
  const pages = await query({
    generator: "search",
    gsrnamespace: "6",
    gsrsearch: `${a._[1]} filetype:bitmap`,
    gsrlimit: String(a.limit ?? 12),
    iiurlwidth: "800",
  });
  const found = pages.map(infoOf).filter((i) => i.url && /^image\/(jpeg|png|webp)$/.test(i.mime) && i.width >= 1200);
  const good = found.filter(licensed);
  console.log(`${good.length} utilisables sur ${found.length} (largeur 1200 px ou plus, licence commerciale)\n`);
  good.forEach((i) => console.log(`${i.title}\n  ${i.width}x${i.height}  ${i.license}  par ${i.artist}\n  ${i.description}\n  ${i.page}\n`));
} else if (a._[0] === "fetch" && a._[1]) {
  const slug = a._[1];
  let meta;
  let source;
  if (a.file) {
    const [page] = await query({ titles: a.file, iiurlwidth: "1600" });
    const i = infoOf(page);
    if (!licensed(i)) throw new Error(`licence refusée : "${i.license}"`);
    meta = { credit: `${i.artist}, Wikimedia Commons`, license: i.license, licenseUrl: i.licenseUrl, source: i.page };
    source = i.url;
  } else if (a.url && a.credit && a.license && a.source) {
    if (!OK.test(a.license) || NO.test(a.license)) throw new Error(`licence refusée : "${a.license}"`);
    meta = { credit: a.credit, license: a.license, licenseUrl: a.licenseUrl ?? "", source: a.source };
    source = a.url;
  } else throw new Error("fetch : --file, ou --url avec --credit --license --source");
  const res = await fetch(source, { headers: UA });
  if (!res.ok) throw new Error(`téléchargement ${res.status}`);
  await write(slug, Buffer.from(await res.arrayBuffer()), meta);
} else {
  console.error("usage: image.mjs search <mots> | fetch <slug> --file <File:...>");
  process.exit(1);
}
