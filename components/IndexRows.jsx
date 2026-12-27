import { lkr } from "@/lib/pages";
/* Large rows used by the products, services and industries pages. */
export default function IndexRows({ items }) {
  return (
    <div className="index">
      {items.map((p) => (
        <a key={p.slug} className="index-row" href={`/${p.slug}`}>
          <h2>{p.name}</h2>
          <p>{p.lead}</p>
          <span>{p.tag || (p.kind !== "solution" && p.price ? `${p.kind === "service" ? "From " : ""}${lkr(p.price.amount)}` : "")}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
      ))}
    </div>
  );
}
