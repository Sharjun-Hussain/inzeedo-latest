import Shell from "@/components/Shell";
import BlogList from "@/components/BlogList";
import { CATEGORIES, card, category, inCategory } from "@/lib/blog";
import { meta } from "@/lib/site";

const live = CATEGORIES.filter(([id]) => inCategory(id).length);
export const dynamicParams = false;
export const generateStaticParams = () => live.map(([id]) => ({ category: id }));
export async function generateMetadata({ params }) {
  const [id, n, t] = category((await params).category), few = inCategory(id).length < 2;
  return { ...meta({ title: `${n}: Guides for Sri Lanka`, desc: `${t} Guides from the Inzeedo team, written for business owners in Sri Lanka.`, path: few ? "/blog" : `/blog/category/${id}` }), ...(few && { alternates: { canonical: `/blog/category/${id}` }, robots: { index: false, follow: true } }) };
}
export default async function Category({ params }) {
  const [id, n, t] = category((await params).category);
  return (
    <Shell tone={id === "masjids" ? "teal" : id === "tax-and-invoices" ? "blue" : "violet"} trail={[["Blog", "/blog"], [n, `/blog/category/${id}`]]}>
      <section className="top-line"><h1>{n}</h1><p>{t}</p></section>
      <BlogList posts={inCategory(id).map(card)} cats={live} here={id} />
    </Shell>
  );
}
