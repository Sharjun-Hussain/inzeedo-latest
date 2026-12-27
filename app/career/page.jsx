import Shell from "@/components/Shell";
import { SITE, meta } from "@/lib/site";

export const metadata = meta({ title: "Careers and Internships in Sainthamaruthu", desc: "Internships at Inzeedo, a software company in Sainthamaruthu, Sri Lanka: frontend, backend and digital marketing.", path: "/career" });
const JOBS = [
  ["Frontend developer intern", "Sainthamaruthu, hybrid", "Build the screens people use every day. You should know React and Next.js. Experience with Tailwind CSS or GitHub Actions helps."],
  ["Backend developer intern", "Sainthamaruthu, hybrid", "Work on APIs, databases and the logic behind our products. You should know Node.js or Laravel."],
  ["Digital marketing intern", "Sainthamaruthu", "Plan campaigns, look after our social pages and help people find us on Google."],
];

export default function Career() {
  return (
    <Shell tone="plum" trail={[["Careers", "/career"]]} cta={false}>
      <section className="top-line"><h1>Learn by building things people use</h1><p>We take interns who are curious and careful. You will work beside the founders on real products.</p></section>
      <section className="jobs">
        {JOBS.map(([n, w, t]) => (
          <article key={n} className="index-row"><h2>{n}</h2><p>{t}</p><span>{w}</span><a className="btn small" href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Application: ${n}`)}&body=${encodeURIComponent("Name:\nPhone:\nLink to my work or CV:\nWhy this role:\n")}`}>Apply<span className="sr"> for {n}</span></a></article>
        ))}
      </section>
      <section className="story"><p className="read">Nothing here fits? Send us something you made and tell us what you want to learn.</p><p className="did"><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></section>
    </Shell>
  );
}
