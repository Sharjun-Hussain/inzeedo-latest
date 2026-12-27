import Shell from "@/components/Shell";
import BlogList from "@/components/BlogList";
import { CATEGORIES, POSTS, card, inCategory } from "@/lib/blog";
import { SITE, meta } from "@/lib/site";

const m = meta({ title: "Blog: POS, Billing, ERP and Tax Guides for Sri Lanka", desc: "Plain guides for business owners in Sri Lanka: POS system prices, billing software, ERP, the tax invoice format, website costs and masjid accounts.", path: "/blog" });
export const metadata = { ...m, alternates: { ...m.alternates, types: { "application/rss+xml": "/blog/rss.xml" } } };

export default function Blog() {
  const ld = [{ "@type": "Blog", name: "Inzeedo blog", url: `${SITE.url}/blog`, publisher: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url }, blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.date })) }];
  return (
    <Shell tone="violet" trail={[["Blog", "/blog"]]} ld={ld}>
      <section className="top-line"><h1>Ask before you buy</h1><p>Straight answers about POS systems, billing, tax invoices and websites in Sri Lanka, from the people who build them.</p></section>
      <BlogList posts={POSTS.map(card)} cats={CATEGORIES.filter(([id]) => inCategory(id).length)} />
    </Shell>
  );
}
