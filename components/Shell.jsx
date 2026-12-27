import Header from "@/components/Header";
import PageWorld from "@/components/PageWorld";
import PageMotion from "@/components/PageMotion";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

/* Frame shared by every inner page. trail: [[name, path], …] ending with this page. */
export default function Shell({ children, object, tone, trail, ld = [], cta }) {
  const crumbs = [["Home", ""], ...trail];
  const graph = { "@context": "https://schema.org", "@graph": [
    { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + path })) }, ...ld,
  ] };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <a className="skip" href="#main">Skip to content</a>
      <PageWorld object={object} tone={tone} />
      <Header />
      <PageMotion />
      <main id="main" className="inner over">{children}</main>
      <Footer cta={cta} />
    </>
  );
}

export function Crumbs({ trail }) {
  return <nav className="crumbs" aria-label="Breadcrumb"><ol>{trail.map(([n, h]) => <li key={h}><a href={h}>{n}</a></li>)}</ol></nav>;
}
