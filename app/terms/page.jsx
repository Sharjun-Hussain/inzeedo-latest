import Legal from "@/components/Legal";
import { meta } from "@/lib/site";

export const metadata = meta({ title: "Terms of Service", desc: "The terms for using the Inzeedo website, products and software development services.", path: "/terms" });
export default function Page() {
  return <Legal id="terms" title="Terms of service" date="Last updated 28 September 2025" trail={[["Terms", "/terms"]]} />;
}
