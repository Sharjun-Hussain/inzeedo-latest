import Image from "next/image";
import Shell from "@/components/Shell";
import { CASES } from "@/lib/pages";
import { meta } from "@/lib/site";

export const metadata = meta({ title: "Our Work: Software and Websites We Built", desc: "Projects by Inzeedo: a distribution system for Jannah Marketing, a learning platform for IVTC Campus and the WedHub wedding marketplace.", path: "/portfolio" });

export default function Portfolio() {
  return (
    <Shell tone="violet" trail={[["Work", "/portfolio"]]}>
      <section className="top-line"><h1>Work that is live and in use</h1><p>A drinks distributor, a campus and a wedding marketplace. Open any of them and try it yourself.</p></section>
      <section className="cases">
        {CASES.map((c, i) => (
          <a key={c.id} href={`/portfolio/${c.slug}`} className={`case-${c.id}`}>
            <div className="index-img"><Image src={`/work/${c.id}.webp`} alt={`${c.name} website`} width={1600} height={1000} sizes="(min-width: 900px) 70vw, 100vw" priority={i === 0} /></div>
            <div><h2>{c.name}</h2><p>{c.line}</p><small>{c.sector}</small></div>
          </a>
        ))}
      </section>
    </Shell>
  );
}
