import Legal from "@/components/Legal";
import { meta } from "@/lib/site";

export const metadata = meta({ title: "Ledger LK Privacy Policy", desc: "How the Ledger LK mobile app by Inzeedo collects, uses and protects your information.", path: "/privacy-policy/ledger-lk" });
export default function Page() {
  return <Legal id="ledgerPrivacy" title="Ledger LK privacy policy" date="Effective March 2026" trail={[["Privacy", "/privacy-policy"], ["Ledger LK", "/privacy-policy/ledger-lk"]]} />;
}
