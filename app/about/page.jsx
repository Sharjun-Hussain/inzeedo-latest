import Image from "next/image";
import Shell from "@/components/Shell";
import { SITE, TEAM, meta } from "@/lib/site";

export const metadata = meta({ title: "About Us: a Software Company in Sainthamaruthu", desc: "Inzeedo is a software company in Sainthamaruthu, Sri Lanka, started by five founders. Meet the team and see how we work.", path: "/about" });
const HOW = [
  ["We listen first", "We watch how the work is done before we suggest anything. The best answer is sometimes smaller than what was asked for."],
  ["You talk to engineers", "There is no call centre. The person who answers can open the code and fix it."],
  ["Three languages", "Our software, receipts and training come in Tamil, Sinhala and English, because your team does too."],
  ["Clear prices", "We print our prices. For custom work, you get a figure in writing before we start."],
];

export default function About() {
  return (
    <Shell tone="violet" trail={[["About", "/about"]]}>
      <section className="top-line"><h1>Five founders in a small town, building software for busy people</h1></section>
      <ul className="crew" id="team">
        {TEAM.map(([id, n, r], i) => (
          <li key={id} className={`t-${id}`}><div className="person"><Image src={`/team/${id}.webp`} alt={`${n}, ${r.toLowerCase()} of Inzeedo`} width={720} height={900} sizes="(min-width: 900px) 20vw, 46vw" priority={i < 2} /><div><h2>{n}</h2><p>{r}</p></div></div></li>
        ))}
      </ul>
      <section className="story"><p className="read">Inzeedo is a registered company in Sainthamaruthu, on the east coast of Sri Lanka. We build software for shops, distributors, campuses and masjids around us, and for clients who have never seen our office.</p></section>
      <section className="list" aria-labelledby="h-h"><h2 id="h-h">How we treat your project</h2><ul>{HOW.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ul></section>
      <section className="facts" aria-labelledby="c-h">
        <h2 id="c-h">Company details</h2>
        <dl>
          <div><dt>Registered name</dt><dd>Inzeedo (Pvt) Ltd</dd></div>
          <div><dt>Office</dt><dd>{SITE.address.street}, {SITE.address.city}, {SITE.address.region}, Sri Lanka</dd></div>
          <div><dt>Where we work</dt><dd><a href="/locations">The Eastern Province, Colombo and online across Sri Lanka</a></dd></div>
          <div><dt>Hours</dt><dd>{SITE.hours}</dd></div>
          <div><dt>Phone</dt><dd><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></dd></div>
          <div><dt>Work with us</dt><dd><a href="/career">Internships and jobs</a></dd></div>
        </dl>
      </section>
    </Shell>
  );
}
