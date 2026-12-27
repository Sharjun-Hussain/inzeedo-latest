// Checks every article before it is published:  node scripts/check-posts.mjs
// "FIX" must be corrected. "look" is worth a second look.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const DIR = "content/blog", files = readdirSync(DIR).filter((f) => f.endsWith(".md")), slugs = files.map((f) => f.slice(0, -3));
const blog = readFileSync("lib/blog.js", "utf8"), cover = readFileSync("components/Cover.jsx", "utf8"), pages = readFileSync("lib/pages.js", "utf8");
const demos = readFileSync("components/Demos.jsx", "utf8").match(/const ALL = \{([^}]+)\}/)[1], tools = readFileSync("components/BlogTools.jsx", "utf8").match(/const ALL = \{([^}]+)\}/)[1];
const cats = [...blog.matchAll(/^ {2}\["([a-z-]+)", "/gm)].map((m) => m[1]), arts = [...cover.matchAll(/^ {2}([a-z]+): </gm)].map((m) => m[1]);
const has = (list, id) => new RegExp(`\\b${id}:`).test(list);
const known = (p) => { const s = p.replace(/^\//, "").replace(/[#?].*$/, ""); return !s || slugs.includes(s.replace(/^blog\//, "")) || pages.includes(`"${s}"`) || pages.includes(`"${s.replace(/^(solutions|services)\//, "")}"`) || existsSync(join("app", s)) || existsSync(join("public", s)) || (s.startsWith("locations/") && readFileSync("lib/places.js", "utf8").includes(`"${s.slice(10)}"`)); };
const seen = {}, linked = new Set();
let bad = 0, warn = 0;

for (const f of files) {
  const raw = readFileSync(join(DIR, f), "utf8"), { data: d, content } = matter(raw), out = [], fix = (m) => { bad++; out.push(`  FIX   ${m}`); }, look = (m) => { warn++; out.push(`  look  ${m}`); };
  if (!/^[a-z0-9-]+\.md$/.test(f)) fix("file name: small letters, numbers and hyphens only");
  for (const k of ["title", "seo", "desc", "excerpt", "category", "date", "art", "page"]) if (!d[k]) fix(`"${k}" is missing`);
  if (/[\u2013\u2014]/.test(raw)) fix("long dash found. Use a full stop, a comma or a colon");
  if (!cats.includes(d.category)) fix(`unknown category ${d.category}`);
  if (!arts.includes(d.art)) fix(`unknown art ${d.art}`);
  if (d.seo?.length > 60) fix(`seo is ${d.seo.length} characters, 60 at most`);
  if (d.desc?.length > 160) fix(`desc is ${d.desc.length} characters, 160 at most`); else if (d.desc?.length < 110) look(`desc is only ${d.desc.length} characters`);
  for (const k of ["seo", "desc", "title"]) { const v = d[k]; if (v && seen[k + v]) fix(`same ${k} as ${seen[k + v]}`); seen[k + v] = f; }
  for (const p of [d.page, ...(d.also || [])]) if (p && !known(p)) fix(`page not found: ${p}`);
  for (const r of d.related || []) { if (!slugs.includes(r)) fix(`related article not found: ${r}`); linked.add(r); }
  if (/^# /m.test(content)) fix('a line starts with "# ". The title is already the main heading, use "## "');
  for (const [, id] of content.matchAll(/^\{\{demo:([a-z]+)\}\}/gm)) if (!has(demos, id)) fix(`unknown demo ${id}`);
  for (const [, id] of content.matchAll(/^\{\{tool:([a-z]+)\}\}/gm)) if (!has(tools, id)) fix(`unknown tool ${id}`);
  const pics = [...content.matchAll(/!\[([^\]]*)\]\((\S+?)(?:\s+"[^"]*")?\)/g)], links = [...content.matchAll(/(?<!!)\[[^\]]+\]\(([^)\s]+)\)/g)].map((m) => m[1]);
  for (const [, alt, src] of pics) { const p = join("public", src); if (!existsSync(p)) fix(`picture not found: ${src}`); else if (statSync(p).size > 250000) look(`${src} is ${Math.round(statSync(p).size / 1024)} KB, keep it under 250`); if (alt.length < 15) fix(`say what the picture shows: ${src}`); }
  for (const l of links) { if (/^https?:\/\/(www\.)?inzeedo\.lk/.test(l)) fix(`write inside links without the domain: ${l}`); else if (l.startsWith("/")) { if (!known(l)) fix(`link not found: ${l}`); if (l.startsWith("/blog/")) linked.add(l.slice(6)); } }
  const words = content.split(/\s+/).length;
  if (words < 550) look(`only ${words} words`);
  if (!pics.length) look("no picture");
  if (links.filter((l) => l.startsWith("/")).length < 2) look("fewer than two links to our own pages");
  if (!d.faq || d.faq.length < 3) look("fewer than three questions in faq");
  if (/\b(\d+%|LKR [\d,]+)/.test(content) && !d.sources) look("has numbers but no sources. Fine if they are only examples or our own prices");
  if (out.length) console.log(`${f}\n${out.join("\n")}`);
}
for (const s of slugs) if (!linked.has(s)) { warn++; console.log(`${s}.md\n  look  no other article links to it`); }
console.log(`\n${files.length} articles, ${bad} to fix, ${warn} to look at`);
process.exit(bad ? 1 : 0);
