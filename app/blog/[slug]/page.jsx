import Shell, { Crumbs } from "@/components/Shell";
import Cover from "@/components/Cover";
import PostCards from "@/components/PostCards";
import Demo from "@/components/Demos";
import Tool from "@/components/BlogTools";
import TranslateBar from "@/components/TranslateBar";
import { Contents, Share } from "@/components/ReadTools";
import { AUTHORS, POSTS, card, category, post, related } from "@/lib/blog";
import { nice } from "@/lib/date";
import { page } from "@/lib/pages";
import { SITE, ask, meta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const p = post((await params).slug), m = meta({ title: p.seo, desc: p.desc, path: `/blog/${p.slug}` });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.updated, section: category(p.category)[1] } };
}
const TONE = { masjids: "teal", "tax-and-invoices": "blue", erp: "indigo", websites: "violet", "pos-and-billing": "plum", "stock-and-barcodes": "indigo" };

export default async function Article({ params }) {
  const p = post((await params).slug), url = `${SITE.url}/blog/${p.slug}`, who = AUTHORS[p.author], cat = category(p.category), sell = page(p.page);
  const org = { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url, logo: `${SITE.url}/brand/logo-square.png` };
  const ld = [{ "@type": "BlogPosting", headline: p.title, description: p.desc, url, mainEntityOfPage: url, image: [`${SITE.url}/og/blog--${p.slug}`, ...p.pictures.map((x) => SITE.url + x)], datePublished: p.date, dateModified: p.updated, inLanguage: "en", articleSection: cat[1], author: who.type === "Person" ? { "@type": "Person", name: who.name, worksFor: org } : org, publisher: org, ...(p.sources && { citation: p.sources.map(([, u]) => u) }) }];
  return (
    <Shell tone={TONE[p.category]} trail={[["Blog", "/blog"], [p.title, `/blog/${p.slug}`]]} ld={ld}>
      <article>
        <header className="post-top">
          <div>
            <Crumbs trail={[["Blog", "/blog"], [cat[1], `/blog/category/${cat[0]}`]]} />
            <h1>{p.title}</h1>
            <p>{p.excerpt}</p>
            <small>{who.name}, <time dateTime={p.updated}>{p.updated === p.date ? "" : "updated "}{nice(p.updated)}</time>, {p.minutes} min read</small>
            <TranslateBar place="hero" />
          </div>
          <Cover art={p.art} cat={p.category} />
        </header>
        <div className="sheet">
          <aside className="rail">
            <TranslateBar place="rail" />
            <Contents toc={p.toc} />
          </aside>
          <div className="prose">
            {p.takeaways && <div className="short"><h2>The short answer</h2><ul>{p.takeaways.map((t) => <li key={t}>{t}</li>)}</ul></div>}
            {p.body.map((b, i) => b.html ? <div key={i} className="md" dangerouslySetInnerHTML={{ __html: b.html }} /> : b.demo ? <div key={i} className="notranslate" translate="no"><Demo id={b.demo} /></div> : <div key={i} className="notranslate" translate="no"><Tool id={b.tool} /></div>)}
            {p.faq && <section className="asked"><h2>Questions people ask</h2>{p.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>}
            {p.sources && <section className="sources"><h2>Where this comes from</h2><ul>{p.sources.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener">{n}</a></li>)}</ul></section>}
            <footer className="signed"><div><strong>{who.name}</strong><p>{who.about}</p></div><Share title={p.title} url={url} /></footer>
          </div>
        </div>
      </article>
      <section className="post-cta">
        <h2>{sell.h1}</h2>
        <div><p>{sell.lead}</p><div className="row"><a className="btn" href={`/${sell.slug}`}>See {sell.name.replace(/^[A-Z](?=[a-z]+ )/, (c) => (sell.kind === "service" ? c.toLowerCase() : c))}</a><a className="link" href={ask(`Hello Inzeedo, I read “${p.title}” and I have a question.`)}>Ask on WhatsApp</a></div></div>
      </section>
      <section className="reads" aria-labelledby="r-h"><h2 id="r-h">Keep reading</h2><PostCards posts={related(p).map(card)} /></section>
    </Shell>
  );
}
