import Image from "next/image";
import Shell from "@/components/Shell";
import OneSystem from "@/components/OneSystem";
import { StarPattern, Building } from "@/components/Drawings";
import { kind, lkr } from "@/lib/pages";
import { meta } from "@/lib/site";

export const metadata = meta({ title: "Software Products: POS, Billing, ERP and More", desc: "Software made by Inzeedo in Sri Lanka: Inzeedo POS for billing, CoDesk ERP, inventory, invoicing, Masjid Ledger for masjids, and QPro for Gulf contractors.", path: "/products" });

const ART = {
  codesk: <Win src="customers" />, "pos-system": <Win src="pos" />,
  "inventory-system": <div className="win"><i /><Image src="/app/stock.webp" alt="" width={824} height={378} sizes="(min-width: 900px) 45vw, 90vw" /></div>,
  "invoice-generator": <div className="mini-a4"><b>Tax invoice</b><i /><i /><i /><p><span>Subtotal</span><span>70,000.00</span></p><p><span>VAT 18%</span><span>12,600.00</span></p><p><strong>Total</strong><strong>82,600.00</strong></p></div>,
  "e-mosque": <StarPattern />, "qpro-erp": <Building />,
};
function Win({ src }) { return <div className="win"><i /><Image src={`/app/${src}.webp`} alt="" width={1600} height={746} sizes="(min-width: 900px) 60vw, 120vw" /></div>; }

export default function Products() {
  return (
    <Shell tone="violet" trail={[["Products", "/products"]]}>
      <section className="top-line"><h1>Software we build and look after</h1><p>Six products. Five you can use today, and one for Gulf contractors that is still being built.</p></section>
      <section className="wall">
        {kind("product").map((p) => (
          <a key={p.slug} href={`/${p.slug}`} className={`w-${p.slug}`}>
            <div className="wall-art" aria-hidden="true">{ART[p.slug]}</div>
            <div className="wall-text"><h2>{p.name}</h2><p>{p.menu}</p><span>{p.tag || (p.price ? `${lkr(p.price.amount)}, one-time` : "Monthly subscription")}</span></div>
          </a>
        ))}
      </section>
      <OneSystem />
    </Shell>
  );
}
