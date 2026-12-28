import Image from "next/image";
import Shell, { Crumbs } from "@/components/Shell";
import TownMap from "@/components/TownMap";
import IslandMap from "@/components/IslandMap";
import { PLACES, place } from "@/lib/places";
import { CASES, page } from "@/lib/pages";
import { SITE, ask, meta, shot } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => PLACES.map((p) => ({ town: p.slug }));
export async function generateMetadata({ params }) {
  const p = place((await params).town);
  return meta({ title: p.title, desc: p.desc, path: `/locations/${p.slug}` });
}

export default async function Town({ params }) {
  const p = place((await params).town), up = [["Where we work", "/locations"]], job = CASES.find((c) => c.id === p.proof);
  const ld = { "@type": "Service", name: p.title, serviceType: "POS and business software", description: p.desc, url: `${SITE.url}/locations/${p.slug}`,
    provider: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url }, areaServed: (p.towns ? p.towns.map((t) => t[0]) : p.near.split(/, | and (?=[A-Z])/)).filter((n) => !/nearby/.test(n)).map((name) => ({ "@type": "Place", name: `${name}, Sri Lanka` })) };
  return (
    <Shell tone={p.tone} trail={[...up, [p.name, `/locations/${p.slug}`]]} ld={[ld]}>
      <section className="p-hero town-hero">
        <div className="p-copy">
          <Crumbs trail={up} />
          <h1>{p.h1}</h1>
          <p>{p.lead}</p>
          <div className="row"><a className="btn" href={ask(`Hello Inzeedo, I have a business in ${p.name} and would like to talk about software.`)}>Message us on WhatsApp</a><a className="link" href={`tel:${SITE.tel}`}>{SITE.phone}</a></div>
        </div>
        {p.towns ? <TownMap p={p} /> : <IslandMap p={p} />}
      </section>

      <section className="list" aria-labelledby="w-h">
        <h2 id="w-h">{p.head}</h2>
        <ul>{p.work.map(([n, t, h, l]) => <li key={n}><h3>{n}</h3><div><p>{t}</p><a className="link" href={h}>{l}</a></div></li>)}</ul>
      </section>

      <section className="list" aria-labelledby="v-h">
        <h2 id="v-h">{p.visit[0]}</h2>
        <ol>{p.visit[1].map(([n, t]) => <li key={n}><h3>{n}</h3><p>{t}</p></li>)}</ol>
      </section>

      <section className="proof">
        <a href={`/portfolio/${job.slug}`}>
          <div className="proof-img"><Image src={`${shot(job.id)}.webp`} alt="" width={1600} height={1000} sizes="(min-width: 900px) 60vw, 100vw" /></div>
          <div><h2>{job.name}</h2><p>{job.line}</p><span className="link">Read the project</span></div>
        </a>
      </section>

      <section className="faq" aria-labelledby="q-h">
        <h2 id="q-h">Good to know</h2>
        <div>{p.faq.map(([q, a], i) => <details key={q} name="faq" open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section className="trades" aria-labelledby="n-h">
        <h2 id="n-h">Other places we work</h2>
        <p>{PLACES.filter((x) => x !== p).map((x) => <a key={x.slug} href={`/locations/${x.slug}`}>{x.name}</a>)}<a href="/locations">All areas</a></p>
      </section>

      <nav className="next" aria-label="Related pages">
        {p.next.map(page).map((n) => <a key={n.slug} href={`/${n.slug}`}><span>{n.name}</span><small>{n.menu}</small></a>)}
      </nav>
    </Shell>
  );
}
