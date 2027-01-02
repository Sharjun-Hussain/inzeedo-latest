import Shell from "@/components/Shell";
import { PriceList } from "@/components/Demos";
import { ask, meta } from "@/lib/site";

export const metadata = meta({ title: "POS, Website and Software Prices in Sri Lanka", desc: "Clear one-time prices in rupees: POS system LKR 150,000, website from LKR 120,000, online store from LKR 140,000, plus inventory and invoicing.", path: "/pricing" });
const FAQ = [
  ["Are these monthly prices?", "No. Everything in the list is paid once. Websites and online stores also have a yearly charge for maintenance and the domain name."],
  ["What is not included?", "Printers, scanners, computers and other hardware. For online stores, connecting a payment gateway is quoted separately."],
  ["Why is there no price for CoDesk?", "CoDesk is a monthly subscription, and the amount depends on your branches and users. Send us both and we will reply with a figure."],
  ["How do you price custom software and apps?", "We agree a written scope first, then give you a fixed price for each stage. You know the full cost before we start."],
  ["Is there a special price for masjids?", "Yes. Masjid Ledger is LKR 45,000, which is our community rate."],
];

export default function Pricing() {
  return (
    <Shell tone="indigo" trail={[["Pricing", "/pricing"]]}>
      <section className="top-line"><h1>Prices you can read before you call</h1><p>Pay once and it’s yours to use. Tick what you need to see the total.</p></section>
      <PriceList />
      <section className="facts" aria-labelledby="m-h">
        <h2 id="m-h">Priced for your size</h2>
        <dl>
          <div><dt><a href="/codesk">CoDesk ERP</a></dt><dd>Monthly subscription, based on branches and users. <a href={ask("Hello Inzeedo, please send me a CoDesk price. Branches: … Users: …")}>Ask for a price</a></dd></div>
          <div><dt><a href="/lms">Inzeedo LMS</a></dt><dd>Quoted for your institute size, branches and integrations. <a href={ask("Hello Inzeedo, please send me an Inzeedo LMS price for my institute.")}>Ask for a price</a></dd></div>
          <div><dt><a href="/custom-software">Custom software</a></dt><dd>A fixed price for each stage, agreed in writing before we begin</dd></div>
          <div><dt><a href="/mobile-apps">Mobile apps</a></dt><dd>Quoted after a first talk about the screens you need</dd></div>
          <div><dt><a href="/integrations">ERP integrations</a></dt><dd>Quoted for each system we connect</dd></div>
          <div><dt><a href="/qpro-erp">QPro ERP</a></dt><dd>In development. Early access companies hear the price first</dd></div>
        </dl>
      </section>
      <section className="faq" aria-labelledby="q-h"><h2 id="q-h">About our prices</h2><div>{FAQ.map(([q, a], i) => <details key={q} name="faq" open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    </Shell>
  );
}
