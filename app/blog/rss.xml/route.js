import { POSTS } from "@/lib/blog";
import { SITE } from "@/lib/site";
export const dynamic = "force-static";
const x = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function GET() {
  const items = POSTS.map((p) => `<item><title>${x(p.title)}</title><link>${SITE.url}/blog/${p.slug}</link><guid>${SITE.url}/blog/${p.slug}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${x(p.excerpt)}</description></item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Inzeedo blog</title><link>${SITE.url}/blog</link><description>Guides about POS, billing, ERP, tax invoices and websites in Sri Lanka.</description><language>en-lk</language><atom:link href="${SITE.url}/blog/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
