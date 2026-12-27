import Shell from "@/components/Shell";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return (
    <Shell tone="violet" trail={[]} cta={false}>
      <section className="top-line lost"><h1>That page isn’t here</h1><p>It may have moved. One of these should get you back on track.</p><div className="row"><a className="btn" href="/">Home</a><a className="link" href="/products">Products</a><a className="link" href="/contact">Contact</a></div></section>
    </Shell>
  );
}
