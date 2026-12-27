import Shell from "@/components/Shell";
import DeleteForm from "@/components/DeleteForm";
import docs from "@/lib/legal.json";

/* Text comes from lib/legal.json, carried over from the previous website. */
export default function Legal({ id, title, date, trail }) {
  const out = [];
  docs[id].forEach(([t, h]) => { if (t === "li" && out.at(-1)?.t === "ul") out.at(-1).items.push(h); else out.push(t === "li" ? { t: "ul", items: [h] } : { t, h }); });
  const slug = (h) => h.replace(/&amp;/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), heads = out.filter((b) => b.t === "h2");
  return (
    <Shell tone="violet" trail={trail} cta={false}>
      <article className="legal">
        <header><h1>{title}</h1><p>{date}</p></header>
        <nav aria-label="On this page"><ol>{heads.map((b) => <li key={b.h}><a href={`#s-${slug(b.h)}`} dangerouslySetInnerHTML={{ __html: b.h }} /></li>)}</ol></nav>
        <div>
          {out.map((b, i) => b.t === "form" ? <DeleteForm key={i} /> : b.t === "ul" ? <ul key={i}>{b.items.map((h, k) => <li key={k} dangerouslySetInnerHTML={{ __html: h }} />)}</ul>
            : b.t === "h2" ? <h2 key={i} id={`s-${slug(b.h)}`} dangerouslySetInnerHTML={{ __html: b.h }} /> : <p key={i} dangerouslySetInnerHTML={{ __html: b.h }} />)}
        </div>
      </article>
    </Shell>
  );
}
