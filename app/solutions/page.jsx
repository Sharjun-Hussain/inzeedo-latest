import Shell from "@/components/Shell";
import IndexRows from "@/components/IndexRows";
import { meta } from "@/lib/site";
import { kind } from "@/lib/pages";

export const metadata = meta({ title: "POS, Billing and ERP Systems by Industry", desc: "POS and billing systems for restaurants, supermarkets, pharmacies, hardware, textile, phone and jewellery shops, and ERP for factories in Sri Lanka.", path: "/solutions" });

export default function Solutions() {
  return (
    <Shell tone="plum" trail={[["Industries", "/solutions"]]}>
      <section className="top-line"><h1>Every trade sells differently</h1><p>A pharmacy counts tablets and a hardware shop sells wire by the foot. Choose your business to see how our software handles it.</p></section>
      <IndexRows items={kind("solution")} />
    </Shell>
  );
}
