import Shell from "@/components/Shell";
import IndexRows from "@/components/IndexRows";
import { STEPS, meta } from "@/lib/site";
import { kind, page } from "@/lib/pages";

export const metadata = meta({ title: "Software Development Services in Sri Lanka", desc: "Custom software, websites, online stores, mobile apps and ERP integrations, designed and built by Inzeedo in Sainthamaruthu, Sri Lanka.", path: "/services" });

export default function Services() {
  const erp = { ...page("codesk"), kind: "", name: "ERP and POS systems", lead: "We install our own ERP or POS, move your data and train your staff in Tamil, Sinhala or English." };
  return (
    <Shell tone="indigo" trail={[["Services", "/services"]]}>
      <section className="top-line"><h1>One team, from the first sketch to the support call</h1><p>We design it, build it, launch it and keep it running. The people you meet at the start are the people who write the code.</p></section>
      <IndexRows items={[...kind("service"), erp]} />
      <section className="list" aria-labelledby="how-h"><h2 id="how-h">How we work</h2><ul>{STEPS.map(([n, t]) => <li key={n}><h3>{n}</h3><p>{t}</p></li>)}</ul></section>
    </Shell>
  );
}
