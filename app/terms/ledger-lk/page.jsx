import Legal from "@/components/Legal";
import { meta } from "@/lib/site";

export const metadata = meta({ title: "Ledger LK Terms and Conditions", desc: "The rules for using the Ledger LK mobile app by Inzeedo, including accounts, free and paid features, and your data.", path: "/terms/ledger-lk" });
export default function Page() {
  return <Legal id="ledgerTerms" title="Ledger LK terms and conditions" date="Effective March 2026" trail={[["Terms", "/terms"], ["Ledger LK", "/terms/ledger-lk"]]} />;
}
