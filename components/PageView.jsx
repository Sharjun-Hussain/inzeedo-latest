import Image from "next/image";
import Shell, { Crumbs } from "@/components/Shell";
import Demo from "@/components/Demos";
import Apps from "@/components/Apps";
import PostCards from "@/components/PostCards";
import { SITE, ask, shot } from "@/lib/site";
import { CASES, PARENT, kind, lkr, page } from "@/lib/pages";
import { forPage } from "@/lib/blog";

export default function PageView({ p }) {
  const up = [PARENT[p.kind], ...(p.parent ? [p.parent] : [])], url = `${SITE.url}/${p.slug}`;
  const offer = p.price && { "@type": "Offer", price: p.price.amount, priceCurrency: "LKR", url };
  const org = { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url };
  const ld = p.kind === "service"
    ? { "@type": "Service", name: p.name, description: p.desc, url, provider: org, areaServed: "Sri Lanka", ...(offer && { offers: offer }) }
    : { "@type": "SoftwareApplication", name: p.name, description: p.desc, url, applicationCategory: "BusinessApplication", operatingSystem: p.os || "Windows, Web", publisher: org, ...(offer && { offers: offer }) };
  const reads = forPage(p.slug);
  const job = CASES.find((c) => c.id === p.related);
  return (
    <Shell object={p.object} tone={p.tone} trail={[...up, [p.name, `/${p.slug}`]]} ld={p.tag || p.kind === "solution" ? [] : [ld]}>
      <section className="p-hero">
        <div className="p-copy">
          <Crumbs trail={up} />
          <h1>{p.h1}</h1>
          <p>{p.tag && <strong className="tag">{p.tag}</strong>}{p.lead}</p>
          <div className="row"><a className="btn" href={ask(p.cta[1])}>{p.cta[0]}</a><a className="link" href={p.second[1]}>{p.second[0]}</a></div>
        </div>
      </section>

      {p.demo && <section className="demo-wrap"><Demo id={p.demo} /></section>}

      {p.shot && (
        <figure className="shot"><div className="win"><i /><Image src={p.shot[0]} alt={p.shot[3]} width={p.shot[1]} height={p.shot[2]} sizes="(min-width: 900px) 70vw, 100vw" /></div><figcaption>{p.shot[4]}</figcaption></figure>
      )}

      {p.web && (
        <section className="shot web" aria-labelledby="web-h">
          <h2 id="web-h">{p.web.title}</h2>
          <div className="web-in">
            {p.web.shots.map(([src, label, alt], i) => <figure key={src}><div className="win"><i /><Image src={src} alt={alt} width={p.web.size?.[0] || 1800} height={p.web.size?.[1] || 1125} sizes={i ? "(min-width: 760px) 46vw, 92vw" : "92vw"} /></div><figcaption>{label}</figcaption></figure>)}
          </div>
          <p><small>Real screens with sample data</small></p>
        </section>
      )}

      <section className="list" id="features" aria-labelledby="f-h">
        <h2 id="f-h">{p.head}</h2>
        <ul>{p.features.map(([n, t]) => <li key={n}><h3>{n}</h3><p>{t}</p></li>)}</ul>
      </section>

      {p.apps && <Apps ids={p.apps} title={p.appsTitle} />}

      {p.trades && (
        <section className="trades" aria-labelledby="k-h">
          <h2 id="k-h">Which one is yours?</h2>
          <p>{kind("solution").map((s) => <a key={s.slug} href={`/${s.slug}`}>{s.name}</a>)}</p>
        </section>
      )}

      {p.stack && <section className="stack" aria-label="Technology we use"><p>{p.stack.map((s) => <span key={s}>{s}</span>)}</p></section>}

      {p.price && (
        <section className="cost" aria-label="Price">
          <p className="cost-n" data-count={p.price.amount}>{lkr(p.price.amount)}</p>
          <div><p>{p.price.note}.</p><div className="row"><a className="btn" href={ask(p.cta[1])}>{p.cta[0]}</a><a className="link" href="/pricing">Compare all prices</a></div></div>
        </section>
      )}

      {p.facts && (
        <section className="facts" aria-labelledby="t-h">
          <h2 id="t-h">{p.facts[0]}</h2>
          <dl>{p.facts[1].map(([k, v, h]) => <div key={k}><dt>{k}</dt><dd>{h ? <a href={h}>{v}</a> : v}</dd></div>)}</dl>
        </section>
      )}

      {job && (
        <section className="proof">
          <a href={`/portfolio/${job.slug}`}>
            <div className="proof-img"><Image src={`${shot(job.id)}.webp`} alt="" width={1600} height={1000} sizes="(min-width: 900px) 60vw, 100vw" /></div>
            <div><h2>{job.name}</h2><p>{job.line}</p><span className="link">Read the project</span></div>
          </a>
        </section>
      )}

      <section className="faq" aria-labelledby="q-h">
        <h2 id="q-h">Good to know</h2>
        <div>{p.faq.map(([q, a], i) => <details key={q} name="faq" open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      {reads.length > 0 && (
        <section className="reads" aria-labelledby="r-h">
          <h2 id="r-h">Worth reading first</h2>
          <PostCards posts={reads} />
        </section>
      )}

      <nav className="next" aria-label="Related pages">
        {p.next.map(page).map((n) => <a key={n.slug} href={`/${n.slug}`}><span>{n.name}</span><small>{n.menu}</small></a>)}
      </nav>
    </Shell>
  );
}
