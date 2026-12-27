import Legal from "@/components/Legal";
import { meta } from "@/lib/site";

export const metadata = meta({ title: "Delete Your Ledger LK Account and Data", desc: "Ask for your Ledger LK account and all its data to be deleted permanently. No login required.", path: "/privacy-policy/ledger-lk/account-deletion" });
export default function Page() {
  return <Legal id="ledgerDelete" title="Delete your Ledger LK account" date="No login required" trail={[["Privacy", "/privacy-policy"], ["Ledger LK", "/privacy-policy/ledger-lk"], ["Delete account", "/privacy-policy/ledger-lk/account-deletion"]]} />;
}
