// Reads content/blog/*.md at build time. One file is one article: see content/blog/README.txt.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { pictureSize } from "./picture-size.mjs";
import matter from "gray-matter";
import { Marked } from "marked";

export const CATEGORIES = [
  ["pos-and-billing", "POS and billing", "POS systems, billing software, printers and running a counter in Sri Lanka."],
  ["stock-and-barcodes", "Stock and barcodes", "Barcodes, stock sheets, counting and expiry dates for shops in Sri Lanka."],
  ["erp", "ERP", "When a business outgrows billing software, and how to choose an ERP system."],
  ["tax-and-invoices", "Tax and invoices", "Tax invoices, VAT and what your software must print."],
  ["websites", "Websites", "What a website costs in Sri Lanka and what it should do for you."],
  ["masjids", "Masjids", "Keeping a masjid’s members, sanda and accounts in order."],
];
export const category = (id) => CATEGORIES.find((c) => c[0] === id);
export const AUTHORS = {
  team: { name: "Inzeedo team", type: "Organization", about: "We build and support POS, billing and ERP software from Sainthamaruthu, in the Eastern Province. We write about the questions customers ask us." },
};

const DIR = join(process.cwd(), "content/blog");
const slugify = (t) => t.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z0-9#]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const day = (d) => (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10);

function load(file) {
  const { data, content } = matter(readFileSync(join(DIR, file), "utf8")), slug = file.replace(/\.md$/, "");
  for (const k of ["title", "seo", "desc", "excerpt", "category", "date", "art", "page"]) if (!data[k]) throw new Error(`content/blog/${file}: "${k}" is missing`);
  if (!category(data.category)) throw new Error(`content/blog/${file}: unknown category "${data.category}"`);
  const toc = [], pictures = [], md = new Marked({
    renderer: {
      heading({ tokens, depth }) { const html = this.parser.parseInline(tokens), id = slugify(html); if (depth === 2) toc.push([id, html.replace(/<[^>]+>/g, "")]); return `<h${depth} id="${id}">${html}</h${depth}>`; },
      table(t) { const row = (c, tag) => `<tr>${c.map((x, i) => `<${tag}${tag === "td" ? ` data-h="${t.header[i].text.replace(/"/g, "&quot;")}"` : ""}>${this.parser.parseInline(x.tokens)}</${tag}>`).join("")}</tr>`; return `<table><thead>${row(t.header, "th")}</thead><tbody>${t.rows.map((r) => row(r, "td")).join("")}</tbody></table>`; },
      // A picture alone on its line becomes a figure. The words in quotes after the address are the caption.
      paragraph({ tokens }) { const html = this.parser.parseInline(tokens); return /^<figure[ >]/.test(html) ? html : `<p>${html}</p>`; },
      image({ href, title, text }) {
        if (!text) throw new Error(`content/blog/${file}: the picture ${href} needs a description in [ ]`);
        const [w, h] = pictureSize(join(process.cwd(), "public", href)), t = text.replace(/"/g, "&quot;");
        pictures.push(href);
        return `<figure${h > w ? ' class="tall"' : ""}><img src="${href}" alt="${t}" width="${w}" height="${h}" loading="lazy" decoding="async">${title ? `<figcaption>${title}</figcaption>` : ""}</figure>`;
      },
      link({ href, tokens }) { const out = /^https?:/.test(href); return `<a href="${href}"${out ? ' target="_blank" rel="noopener"' : ""}>${this.parser.parseInline(tokens)}</a>`; },
    },
  });
  // A line such as {{demo:till}} or {{tool:serial}} puts something the reader can use into the text.
  const parts = content.split(/^\{\{(demo|tool):([a-z]+)\}\}\s*$/m), body = [];
  for (let i = 0; i < parts.length; i += 3) { if (parts[i].trim()) body.push({ html: md.parse(parts[i]) }); if (parts[i + 1]) body.push({ [parts[i + 1]]: parts[i + 2] }); }
  return { ...data, slug, date: day(data.date), updated: day(data.updated || data.date), author: data.author || "team", minutes: Math.max(2, Math.round(content.split(/\s+/).length / 210)), toc, pictures, body };
}

export const POSTS = readdirSync(DIR).filter((f) => f.endsWith(".md")).map(load).filter((p) => !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date) || (a.order ?? 99) - (b.order ?? 99));
export const post = (slug) => POSTS.find((p) => p.slug === slug);
export const card = ({ slug, title, excerpt, category: c, art, date, minutes }) => ({ slug, title, excerpt, cat: c, catName: category(c)[1], art, date, minutes });
export const inCategory = (id) => POSTS.filter((p) => p.category === id);
export const related = (p) => [...(p.related || []).map(post), ...inCategory(p.category), ...POSTS].filter((x, i, a) => x && x.slug !== p.slug && a.indexOf(x) === i).slice(0, 3);
export const forPage = (slug) => POSTS.filter((p) => p.page === slug || p.also?.includes(slug)).slice(0, 3).map(card);
// A category with a single article adds nothing for Google, so it is left out of the sitemap until it has two.
export const fullCategories = CATEGORIES.filter(([id]) => inCategory(id).length > 1);
