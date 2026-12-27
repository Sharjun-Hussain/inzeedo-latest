import Legal from "@/components/Legal";
import { meta } from "@/lib/site";

export const metadata = meta({ title: "Privacy Policy", desc: "How Inzeedo collects, uses and protects information on its website, software and client services.", path: "/privacy-policy" });
export default function Page() {
  return <Legal id="privacy" title="Privacy policy" date="Last updated March 2026" trail={[["Privacy", "/privacy-policy"]]} />;
}
