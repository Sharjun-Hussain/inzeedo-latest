import { SITE, ask } from "@/lib/site";
import { kind } from "@/lib/pages";
import { PLACES } from "@/lib/places";

const list = (k) => kind(k).map((p) => [p.name, `/${p.slug}`]);
const COLS = [
  ["Products", [...list("product"), ["Windows app", "/download"], ["Learning Management System (LMS) for Private Institutes", "https://lms.inzeedo.lk"]]],
  ["Services", list("service")],
  ["Industries", list("solution")],
  ["Locations", [...PLACES.map((p) => [p.name, `/locations/${p.slug}`]), ["All 25 districts", "/locations#districts"]]],
  ["Company", [["Work", "/portfolio"], ["Pricing", "/pricing"], ["Blog", "/blog"], ["About", "/about"], ["Careers", "/career"], ["Contact", "/contact"], ["Privacy", "/privacy-policy"], ["Terms", "/terms"]]],
];

export default function Footer({ cta = true }) {
  return (
    <footer className="end over notranslate" translate="no">
      {cta && (
        <div className="end-cta">
          <h2>Tell us what slows you down.</h2>
          <div className="row"><a className="btn" href="/contact">Start a project</a><a className="link" href={ask("Hello Inzeedo, I have a question.")}>Ask on WhatsApp</a></div>
        </div>
      )}
      <nav className="end-cols" aria-label="All pages">
        {COLS.map(([t, l]) => <div key={t}><p className="col-h">{t}</p><ul>{l.map(([n, h]) => <li key={h}><a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{n}</a></li>)}</ul></div>)}
      </nav>
      <div className="foot">
        <p>© {new Date().getFullYear()} Inzeedo (Pvt) Ltd, {SITE.address.city}, Sri Lanka</p>
        <ul>{SITE.social.map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noopener">{n}</a></li>)}</ul>
      </div>
    </footer>
  );
}
