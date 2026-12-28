import Shell from "@/components/Shell";
import Person from "@/components/Person";
import { SITE, TEAM, meta } from "@/lib/site";

export const metadata = meta({ title: "About Us: a Software Company in Sainthamaruthu", desc: "Inzeedo is a software company in Sainthamaruthu, Sri Lanka, led by its three founders. Meet them and see how we work.", path: "/about" });
const HOW = [
  ["We listen first", "We watch how the work is done before we suggest anything. The best answer is sometimes smaller than what was asked for."],
  ["You talk to engineers", "There is no call centre. The person who answers can open the code and fix it."],
  ["Three languages", "Our software, receipts and training come in Tamil, Sinhala and English, because your team does too."],
  ["Clear prices", "We print our prices. For custom work, you get a figure in writing before we start."],
];

export default function About() {
  return (
    <Shell tone="violet" trail={[["About", "/about"]]}>
      <section className="top-line"><h1>Three founders in a small town, building software for busy people</h1></section>
      <ul className="crew" id="team">
        {TEAM.map((p, i) => <li key={p.id} className={`t-${p.id}`}><Person p={p} sizes="(min-width: 900px) 32vw, 92vw" priority={i < 2} /></li>)}
      </ul>
      <section className="founder" aria-labelledby="f-h">
        <h2 id="f-h">A message from our founder</h2>
        <blockquote>
          <p className="f-first">Behind every small shop there is a family. The owner opens early, closes late, and then sits down with the account book when the children are already asleep.</p>
          <p>We started Inzeedo because good software should not be only for big companies. The corner shop, the small distributor and the village masjid deserve it too.</p>
          <p>Our promise is simple. We will take the heavy part of your work, stand beside you when you need help, and give you back time for the people you work so hard for.</p>
          <footer>Sharjoon<span>Founder and CEO</span></footer>
        </blockquote>
      </section>
      <section className="story"><p className="read">Inzeedo is a registered company in Sainthamaruthu, on the east coast of Sri Lanka. We build software for shops, distributors, campuses and masjids around us, and for clients who have never seen our office. The three founders work every day beside the rest of the team.</p></section>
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
