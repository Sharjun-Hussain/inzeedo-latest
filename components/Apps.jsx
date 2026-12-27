import Image from "next/image";
import { APPS } from "@/lib/pages";
import { ask } from "@/lib/site";

/* Drawn screens that only show things the app really does. A real screenshot in APPS[id].shot replaces the drawing. */
const DRAW = {
  codesk: <><h4>Today</h4><p className="ph-big">Rs 84,250</p><div className="ph-bars">{[42, 60, 38, 74, 56, 90, 68].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div><ul><li><span>Rice 5kg</span><b>12 sold</b></li><li><span>Milk powder</span><b>3 left</b></li><li><span>Kumar Stores</span><b>owes 4,200</b></li></ul><p className="ph-btn">New bill</p></>,
  distributors: <><h4>Shops</h4><ul className="ph-shops"><li><span>Noor Stores</span><b>Owes 12,400</b><em>Call</em><em>WhatsApp</em><em>Map</em></li><li><span>City Mart</span><b>Paid</b><em>Call</em><em>WhatsApp</em><em>Map</em></li><li><span>Fresh Corner</span><b>Owes 3,150</b><em>Call</em><em>WhatsApp</em><em>Map</em></li></ul><p className="ph-btn">New shop order</p></>,
  emosque: <><h4>Sanda</h4><ul className="ph-sanda">{[["Faleel", 6], ["Rasheed", 4], ["Nawaz", 5], ["Kareem", 2]].map(([n, k]) => <li key={n}><span>{n}</span><div>{[1, 2, 3, 4, 5, 6].map((i) => <i key={i} className={i <= k ? "on" : undefined} />)}</div></li>)}</ul><ul><li><span>Donations</span><b>38,500</b></li><li><span>Expenses</span><b>21,200</b></li></ul><p className="ph-btn">Record payment</p></>,
};

export default function Apps({ ids, title }) {
  return (
    <section className={`apps n${ids.length}`} id="apps" aria-labelledby="apps-h">
      <h2 id="apps-h">{title || (ids.length > 1 ? "Two apps, one system" : "On your phone too")}</h2>
      <div className="apps-in">
        {ids.map((id) => {
          const a = APPS[id];
          return (
            <article key={id} className={`app-card app-${a.tone}`}>
              <div className="app-text">
                <span className="tag">{a.status}</span>
                <h3>{a.name}</h3><p>{a.text}</p>
                <ul>{a.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <div className="row">{a.play ? <a className="btn" href={a.play} target="_blank" rel="noopener">Get it on Google Play</a> : <a className="btn" href={ask(a.join)}>{a.cta || "Join the test"}</a>}<a className="link" href={a.href}>Details<span className="sr"> of {a.name}</span></a></div>
              </div>
              <div className={a.shot ? "phone real" : "phone"} aria-hidden={!a.shot}>{a.shot ? <Image src={a.shot} alt={a.alt} width={780} height={1688} sizes="330px" /> : <div className="ph">{DRAW[id]}</div>}</div>
              {ids.length === 1 && a.screens && (
                <ul className={`screens s${a.screens.length}`} aria-label={`Screens of the ${a.name} app`}>
                  {a.screens.map(([src, label, alt]) => <li key={src}><div className="phone real"><Image src={src} alt={alt} width={780} height={1688} sizes="(max-width: 760px) 44vw, 270px" /></div><p>{label}</p></li>)}
                </ul>
              )}
            </article>
          );
        })}
      </div>
      <p className="apps-note">{ids.every((id) => APPS[id].shot) ? "These are real screens with sample data." : ids.map((id) => APPS[id]).filter((a) => a.shot).map((a) => `${a.name} screens are real and show sample data. `)}{ids.some((id) => !APPS[id].shot) && (ids.some((id) => APPS[id].shot) ? "The other screens are simplified drawings." : "Screens are simplified drawings.")}</p>
    </section>
  );
}
