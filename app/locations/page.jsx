import Shell from "@/components/Shell";
import IslandMap from "@/components/IslandMap";
import { PLACES, PROVINCES } from "@/lib/places";
import { SITE, ask, meta } from "@/lib/site";

export const metadata = meta({ title: "Software and POS Support Across Sri Lanka", desc: "Inzeedo sets up POS, ERP and custom software on site in the Eastern Province and Colombo, and online in Kandy, Jaffna, Kurunegala, Galle and every other district.", path: "/locations" });
const row = (p) => [p.slug, p.area, p.short, p.near || p.towns.map((t) => t[0]).join(", "), p.name];
const AREAS = [...PLACES.map(row), ["worldwide", "Outside Sri Lanka", "Websites, custom software and apps for clients abroad, in English.", "Remote work, wherever you are"]];

export default function Locations() {
  return (
    <Shell tone="teal" trail={[["Where we work", "/locations"]]}>
      <section className="p-hero town-hero">
        <div className="p-copy">
          <h1>On site in the East and Colombo, online everywhere else</h1>
          <p>Our office is at {SITE.address.street}, {SITE.address.city}. From there we visit businesses across the Eastern Province and in Colombo, and set up the rest of Sri Lanka online.</p>
          <div className="row"><a className="btn" href={ask("Hello Inzeedo, I would like to talk about software for my business.")}>Message us on WhatsApp</a><a className="link" href="#districts">Find your district</a></div>
        </div>
        <IslandMap />
      </section>
      <ul className="areas">{AREAS.map(([id, n, t, towns, name]) => <li key={id} id={id}><h2>{n}</h2><div><p>{t}</p><small>{towns}</small>{name && <a className="link" href={`/locations/${id}`}>Software in {name}</a>}</div></li>)}</ul>
      <section className="provinces" id="districts" aria-labelledby="d-h">
        <h2 id="d-h">All 25 districts</h2>
        <dl>{PROVINCES.map(([p, d]) => (
          <div key={p}><dt>{p} Province</dt><dd>{d.map(([n], i) => { const x = PLACES.find((q) => q.name === n); return <span key={n}>{i > 0 && ", "}{x ? <a href={`/locations/${x.slug}`}>{n}</a> : n}</span>; })}</dd></div>
        ))}</dl>
      </section>
    </Shell>
  );
}
