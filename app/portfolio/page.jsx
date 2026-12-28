import Image from "next/image";
import Shell from "@/components/Shell";
import { CASES } from "@/lib/pages";
import { meta, shot } from "@/lib/site";

export const metadata = meta({ title: "Our Work: Software and Websites We Built", desc: "Projects by Inzeedo: a distribution system, a campus learning platform, a wedding marketplace and an online store for Foreign Emporium.", path: "/portfolio" });

export default function Portfolio() {
  return (
    <Shell tone="violet" trail={[["Work", "/portfolio"]]}>
      <section className="top-line"><h1>Work you can open and try</h1><p>A drinks distributor, a campus, a wedding marketplace and an online store. Every one has a website you can visit.</p></section>
      <section className="cases">
        {CASES.map((c, i) => (
          <a key={c.id} href={`/portfolio/${c.slug}`} className={`case-${c.id}`}>
            <div className="index-img"><Image src={`${shot(c.id)}.webp`} alt={`${c.name} website`} width={1600} height={1000} sizes="(min-width: 900px) 70vw, 100vw" priority={i === 0} /></div>
            <div><h2>{c.name}</h2><p>{c.line}</p><small>{c.sector}</small></div>
          </a>
        ))}
      </section>
    </Shell>
  );
}
