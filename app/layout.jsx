import "@fontsource-variable/host-grotesk/index.css";
import "./globals.css";
import "./pages.css";
import { preload } from "react-dom";
import { SITE } from "@/lib/site";

const FONT = new URL("@fontsource-variable/host-grotesk/files/host-grotesk-latin-wght-normal.woff2", import.meta.url).toString();

const title = "Inzeedo | Software Company and POS Systems in Sri Lanka";
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: "%s | Inzeedo" },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { title, description: SITE.description, url: "/", siteName: "Inzeedo", locale: "en_LK", type: "website" },
  twitter: { card: "summary_large_image", title, description: SITE.description },
};
export const viewport = { themeColor: "#0d0716" };

export default function RootLayout({ children }) {
  preload(FONT.slice(FONT.indexOf("/_next/")), { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <html lang="en"><body>{children}</body></html>;
}
