import Image from "next/image";
import Shell, { Crumbs } from "@/components/Shell";
import { CASES } from "@/lib/pages";
import { SITE, meta, shot } from "@/lib/site";

const LONG = { jannah: 3750, ivtc: 3000, wedhub: 1480, foreign: 1500, igen: 3000 }, PHONE = { jannah: 3894, ivtc: 3000, wedhub: 2680, foreign: 3000, igen: 3000 };
const find = (s) => CASES.find((c) => c.slug === s);
export const dynamicParams = false;
export const generateStaticParams = () => CASES.map((c) => ({ client: c.slug }));
export async function generateMetadata({ params }) {
  const c = find((await params).client);
  return meta({ title: `${c.name}: ${c.sector}`, desc: `${c.line} See what Inzeedo built for ${c.name} and why.`, path: `/portfolio/${c.slug}` });
}

export default async function Case({ params }) {
  const c = find((await params).client), n = CASES[(CASES.indexOf(c) + 1) % CASES.length], site = c.url.replace("https://", "");
  const ld = [{ "@type": "CreativeWork", name: `${c.name} by Inzeedo`, about: c.sector, url: `${SITE.url}/portfolio/${c.slug}`, creator: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name } }];
  return (
    <Shell tone={c.tone} trail={[["Work", "/portfolio"], [c.name, `/portfolio/${c.slug}`]]} ld={ld}>
      <section className="top-line"><Crumbs trail={[["Work", "/portfolio"]]} /><h1>{c.h1}</h1><p>{c.line} <a href={c.url} target="_blank" rel="noopener">Visit {site}</a></p></section>
      <section className="reels" aria-label={`${c.name} website`}>
        <div className="reel"><span>{site}</span><div className="reel-in"><Image src={`${shot(c.id)}-long.webp`} alt={`Home page of the ${c.name} website on a computer`} width={1200} height={LONG[c.id]} sizes="(min-width: 900px) 70vw, 100vw" priority /></div></div>
        <div className="reel reel-phone"><div className="reel-in"><Image src={`${shot(c.id)}-phone-long.webp`} alt={`${c.name} website on a phone`} width={600} height={PHONE[c.id]} sizes="(min-width: 900px) 20vw, 60vw" /></div></div>
      </section>
      <section className="story"><h2>{c.before ? "Before" : "The shop"}</h2><p className="read">{c.before || c.about}</p></section>
      <section className="list built" aria-labelledby="b-h"><h2 id="b-h">What we built</h2><ul>{c.built.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ul></section>
      <section className="story"><h2>Today</h2><p className="read">{c.after}</p><p className="did">Services: {c.services.map(([a, h], i) => <span key={h}>{i > 0 && ", "}<a href={h}>{a}</a></span>)}</p></section>
      <nav className="next one" aria-label="Next project"><a href={`/portfolio/${n.slug}`}><span>{n.name}</span><small>Next project</small></a></nav>
    </Shell>
  );
}
