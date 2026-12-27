import PageView from "@/components/PageView";
import { PAGES, page } from "@/lib/pages";
import { meta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map((p) => ({ slug: p.slug.split("/") }));
export async function generateMetadata({ params }) {
  const p = page((await params).slug.join("/"));
  return meta({ title: p.title, desc: p.desc, path: `/${p.slug}` });
}
export default async function Page({ params }) {
  return <PageView p={page((await params).slug.join("/"))} />;
}
