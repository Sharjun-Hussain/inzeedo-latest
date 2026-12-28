"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ask } from "@/lib/site";
import { PRICES, lkr } from "@/lib/pages";

const fmt = (n) => Math.round(n).toLocaleString("en-US");
const money = (n) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function Choice({ label, value, options, onChange }) {
  return (
    <div className="choice" role="group" aria-label={label}>
      {options.map(([v, n, lang]) => <button key={v} type="button" lang={lang} aria-pressed={v === value} onClick={() => onChange(v)}>{n}</button>)}
    </div>
  );
}
function Demo({ title, text, children, className = "" }) {
  return <div className={`demo ${className}`}><header><h2>{title}</h2><p>{text}</p></header><div className="demo-in">{children}</div></div>;
}

/* ---------- POS: three languages, and billing with the internet off ---------- */
const GOODS = [
  ["rice", 260, "Rice 1kg", "அரிசி 1kg", "සහල් 1kg"], ["sugar", 240, "Sugar 1kg", "சீனி 1kg", "සීනි 1kg"], ["tea", 480, "Tea 200g", "தேயிலை 200g", "තේ 200g"],
  ["bread", 140, "Bread", "பாண்", "පාන්"], ["eggs", 420, "Eggs × 10", "முட்டை × 10", "බිත්තර × 10"], ["soap", 165, "Soap", "சவர்க்காரம்", "සබන්"],
];
const WORDS = { en: ["Total", "Thank you", "Pay"], ta: ["மொத்தம்", "நன்றி", "செலுத்து"], si: ["එකතුව", "ස්තූතියි", "ගෙවන්න"] };
function Till() {
  const [cart, setCart] = useState({ rice: 2, tea: 1 }), [lang, setLang] = useState("en"), [on, setOn] = useState(true), [wait, setWait] = useState(0), [paid, setPaid] = useState(0);
  const L = { en: 2, ta: 3, si: 4 }[lang], w = WORDS[lang], lines = GOODS.filter((g) => cart[g[0]]), total = lines.reduce((s, g) => s + g[1] * cart[g[0]], 0);
  const pay = () => { if (!total) return; setCart({}); setPaid(paid + 1); if (!on) setWait(wait + 1); };
  const net = () => { setOn(!on); if (!on) setWait(0); };
  return (
    <Demo className="d-till" title="Try the counter" text="Tap a few items, change the language, then switch the internet off and keep selling.">
      <div className="till-side">
        <div className="till-bar">
          <Choice label="Receipt language" value={lang} onChange={setLang} options={[["en", "English"], ["ta", "தமிழ்", "ta"], ["si", "සිංහල", "si"]]} />
          <button type="button" className="net" role="switch" aria-checked={on} onClick={net}><i />Internet {on ? "on" : "off"}</button>
        </div>
        <div className="goods" lang={lang}>{GOODS.map((g) => <button key={g[0]} type="button" onClick={() => setCart({ ...cart, [g[0]]: (cart[g[0]] || 0) + 1 })}><span>{g[L]}</span><b>{g[1]}</b>{cart[g[0]] ? <em key={cart[g[0]]}>{cart[g[0]]}</em> : null}</button>)}</div>
        <p className="hint" role="status">{!on ? `Still billing. ${wait === 0 ? "Bills are saved on this machine." : `${wait} ${wait === 1 ? "bill" : "bills"} saved on this machine, waiting to sync.`}` : paid ? `${paid} ${paid === 1 ? "bill" : "bills"} paid and synced.` : "Bills sync as you sell."}</p>
      </div>
      <div className="receipt" lang={lang} key={paid}>
        <p className="r-shop">Kumar Stores</p>
        <ul>{lines.map((g) => <li key={g[0]}><span>{g[L]} <small>× {cart[g[0]]}</small></span><span>{fmt(g[1] * cart[g[0]])}</span><button type="button" aria-label={`Remove ${g[2]}`} onClick={() => setCart({ ...cart, [g[0]]: 0 })}>×</button></li>)}</ul>
        <p className="r-total"><span>{w[0]}</span><b>{fmt(total)}</b></p>
        <button type="button" className="r-pay" disabled={!total} onClick={pay}>{w[2]}</button>
        <p className="r-thanks">{w[1]}</p>
      </div>
    </Demo>
  );
}

/* ---------- Invoice ---------- */
function Num({ label, value, set, ...r }) {
  return <label className="num"><span>{label}</span><input type="number" inputMode="decimal" min="0" value={value} onChange={(e) => set(e.target.value)} {...r} /></label>;
}
function Invoice() {
  const [who, setWho] = useState("Green Leaf Hotel"), [item, setItem] = useState("Rice 25kg"), [qty, setQty] = useState("4"), [price, setPrice] = useState("6500"), [vat, setVat] = useState("18");
  const n = (v) => Math.max(0, Number(v) || 0), sub = n(qty) * n(price), tax = sub * n(vat) / 100;
  return (
    <Demo className="d-invoice" title="Change a number" text="The invoice adds itself up as you type.">
      <div className="fields">
        <label className="num"><span>Customer</span><input value={who} maxLength={34} onChange={(e) => setWho(e.target.value)} /></label>
        <label className="num"><span>Item</span><input value={item} maxLength={34} onChange={(e) => setItem(e.target.value)} /></label>
        <Num label="Quantity" value={qty} set={setQty} max="9999" /><Num label="Price (LKR)" value={price} set={setPrice} max="9999999" /><Num label="VAT %" value={vat} set={setVat} max="100" />
      </div>
      <div className="a4" aria-live="polite">
        <div className="a4-top"><strong>Your business</strong><span>Tax invoice</span></div>
        <p className="a4-to"><small>Bill to</small>{who || "Customer"}</p>
        <table><thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead><tbody><tr><td>{item || "Item"}</td><td>{n(qty)}</td><td>{money(sub)}</td></tr></tbody></table>
        <dl><div><dt>Subtotal</dt><dd>{money(sub)}</dd></div><div><dt>VAT {n(vat)}%</dt><dd>{money(tax)}</dd></div><div className="sum"><dt>Total LKR</dt><dd>{money(sub + tax)}</dd></div></dl>
      </div>
    </Demo>
  );
}

/* ---------- Stock: move the date forward ---------- */
const BATCHES = [["Paracetamol 500mg", "A12", 118], ["Milk powder 400g", "M07", 84], ["Cough syrup", "C31", 55], ["Fruit juice 1L", "J90", 38], ["Yoghurt", "Y44", 16]];
function Expiry() {
  const [day, setDay] = useState(0);
  const state = (d) => d <= 0 ? ["bad", "Expired. Taken off sale"] : d <= 30 ? ["hot", "30-day alert"] : d <= 60 ? ["warm", "60-day alert"] : d <= 90 ? ["mild", "90-day alert"] : ["ok", "Fine"];
  return (
    <Demo className="d-expiry" title="Move time forward" text="Drag the date and watch the warnings arrive before the loss does.">
      <label className="time"><span>{day === 0 ? "Today" : `${day} ${day === 1 ? "day" : "days"} from today`}</span><input type="range" min="0" max="120" value={day} style={{ "--v": day / 120 }} aria-label="Days from today" onChange={(e) => setDay(+e.target.value)} /></label>
      <ul className="batches">{BATCHES.map(([n, b, d]) => { const left = d - day, [c, t] = state(left); return <li key={b} className={c}><strong>{n}<small>Batch {b}</small></strong><i><b style={{ transform: `scaleX(${Math.max(0, left) / 120})` }} /></i><span>{left > 0 ? `${left} ${left === 1 ? "day" : "days"} left` : "0 days left"}</span><em>{t}</em></li>; })}</ul>
    </Demo>
  );
}

/* ---------- Mosque: the sanda month by month ---------- */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], SANDA = 500;
const MEMBERS = [["M. Faleel", 6], ["A. Rasheed", 4], ["S. Nawaz", 6], ["I. Kareem", 2], ["Z. Hameed", 5]];
function Sanda() {
  const [paid, setPaid] = useState(() => MEMBERS.map(([, n]) => MONTHS.map((_, i) => i < n)));
  const flip = (m, i) => setPaid(paid.map((r, k) => k === m ? r.map((v, j) => j === i ? !v : v) : r));
  const got = paid.flat().filter(Boolean).length, all = MEMBERS.length * MONTHS.length;
  const due = MEMBERS.map(([n], m) => [n, paid[m].filter((v) => !v).length]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]);
  return (
    <Demo className="d-sanda" title="Who has paid this year?" text="Tap a month to mark the sanda as paid. The balance and the reminder list follow.">
      <ul className="months">
        {MEMBERS.map(([n], m) => (
          <li key={n}><strong>{n}</strong><div>{MONTHS.map((t, i) => <button key={t} type="button" aria-pressed={paid[m][i]} aria-label={`${n}, ${t}`} onClick={() => flip(m, i)}>{t}</button>)}</div></li>
        ))}
      </ul>
      <div className="dues" aria-live="polite">
        <p>Collected</p><b>Rs {fmt(got * SANDA)}</b>
        <i><em style={{ transform: `scaleX(${got / all})` }} /></i>
        <p>Still to come: Rs {fmt((all - got) * SANDA)}</p>
        <ul>{due.length ? due.map(([n, k]) => <li key={n}><span>{n}</span><span>{k} {k === 1 ? "month" : "months"}</span></li>) : <li><span>Everyone is up to date</span></li>}</ul>
      </div>
    </Demo>
  );
}

/* ---------- Jewellery: today's rate to a finished bill ---------- */
function Gold() {
  const [w, setW] = useState("12"), [rate, setRate] = useState("40000"), [waste, setWaste] = useState("6"), [make, setMake] = useState("15000"), [old, setOld] = useState("0");
  const n = (v) => Math.max(0, Number(v) || 0), gold = n(w) * n(rate), lost = gold * n(waste) / 100, total = gold + lost + n(make), back = n(old) * n(rate);
  return (
    <Demo className="d-invoice d-gold" title="Weigh it, price it" text="An example rate, not today’s. Change any figure and the bill works itself out.">
      <div className="fields">
        <Num label="Net weight (g)" value={w} set={setW} max="9999" /><Num label="Rate per gram (LKR)" value={rate} set={setRate} max="9999999" />
        <Num label="Wastage %" value={waste} set={setWaste} max="100" /><Num label="Making (LKR)" value={make} set={setMake} max="9999999" /><Num label="Old gold (g)" value={old} set={setOld} max="9999" />
      </div>
      <div className="a4" aria-live="polite">
        <div className="a4-top"><strong>Your shop</strong><span>{(n(w) / 8).toFixed(2)} pavan</span></div>
        <dl><div><dt>Gold</dt><dd>{money(gold)}</dd></div><div><dt>Wastage (சேதாரம்)</dt><dd>{money(lost)}</dd></div><div><dt>Making (கூலி)</dt><dd>{money(n(make))}</dd></div><div><dt>Old gold</dt><dd>{back ? "−" : ""}{money(back)}</dd></div><div className="sum"><dt>{total - back < 0 ? "To give back" : "To pay"}, LKR</dt><dd>{money(Math.abs(total - back))}</dd></div></dl>
      </div>
    </Demo>
  );
}

/* ---------- Production: a batch eats the raw materials ---------- */
const STOCK = [["Flour", 50, 0.05, "kg", 220], ["Sugar", 12, 0.008, "kg", 240], ["Butter", 8, 0.006, "kg", 2400], ["Yeast", 1.2, 0.001, "kg", 1800]];
function Batch() {
  const [q, setQ] = useState(400), cost = STOCK.reduce((s, x) => s + x[2] * x[4], 0);
  const short = STOCK.filter((x) => x[2] * q > x[1] + 1e-9).map((x) => x[0].toLowerCase());
  return (
    <Demo className="d-expiry d-batch" title="How many buns today?" text="Drag the batch size. The recipe tells you what it uses, what it costs and when you would run out.">
      <label className="time"><span>{fmt(q)} buns</span><input type="range" min="0" max="1500" step="50" value={q} style={{ "--v": q / 1500 }} aria-label="Buns to make" onChange={(e) => setQ(+e.target.value)} /></label>
      <ul className="batches">{STOCK.map(([n, have, per, u]) => { const left = have - per * q; return <li key={n} className={left < -1e-9 ? "hot" : left < have * 0.2 ? "warm" : "ok"}><strong>{n}<small>{have} {u} in the store</small></strong><i><b style={{ transform: `scaleX(${Math.max(0, left / have)})` }} /></i><span>−{+(per * q).toFixed(2)} {u}</span><em>{left < -1e-9 ? `${+(-left).toFixed(2)} ${u} short` : `${+left.toFixed(2)} ${u} left`}</em></li>; })}</ul>
      <p className="hint" role="status">{short.length ? `Not enough ${short.join(" and ")} for this batch.` : `Ingredients cost Rs ${cost.toFixed(2)} a bun, Rs ${fmt(cost * q)} for the batch.`} Example prices.</p>
    </Demo>
  );
}

/* ---------- Phone shop: find a unit by its number ---------- */
const UNITS = [["356938035643809", "Galaxy A16, 128 GB", "Sold on 14 March", "N. Fathima", 9, 12], ["490154203237518", "Redmi 14C, 256 GB", "Sold on 2 January", "R. Kumar", 0, 6], ["352099001761481", "iPhone 13, 128 GB", "In stock", "Shelf 2", 12, 12]];
function Warranty() {
  const [i, setI] = useState(0), u = UNITS[i];
  return (
    <Demo className="d-warranty" title="Whose phone is this?" text="A customer comes back with a problem. Pick a number to see what the system remembers.">
      <Choice label="IMEI number" value={i} onChange={setI} options={UNITS.map((x, k) => [k, `…${x[0].slice(-6)}`])} />
      <div className="unit" key={i} aria-live="polite">
        <p>IMEI {u[0]}</p><h3>{u[1]}</h3>
        <dl><div><dt>{u[2]}</dt><dd>{u[3]}</dd></div><div><dt>Warranty</dt><dd>{u[2] === "In stock" ? `${u[5]} months from the day of sale` : u[4] ? `${u[4]} of ${u[5]} months left` : "Ended"}</dd></div></dl>
        <i><b style={{ width: `${u[4] / u[5] * 100}%` }} /></i>
      </div>
    </Demo>
  );
}

/* ---------- QPro: the next payment certificate ---------- */
function Certificate() {
  const [pct, setPct] = useState(45);
  const value = 1200000, before = 25, done = value * pct / 100, keep = done * 0.1, paid = value * before / 100 * 0.9;
  return (
    <Demo className="d-cert" title="Measure the work, see the certificate" text="An example contract with 10% retention. Drag the progress and the amount due follows.">
      <div className="tower" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} className={pct >= (10 - i) * 10 ? "on" : pct > (9 - i) * 10 ? "half" : undefined} />)}</div>
      <div className="cert">
        <label className="time"><span>{pct}% complete</span><input type="range" min={before} max="100" value={pct} style={{ "--v": (pct - before) / (100 - before) }} aria-label="Work complete, percent" onChange={(e) => setPct(+e.target.value)} /></label>
        <dl><div><dt>Contract value</dt><dd>{fmt(value)}</dd></div><div><dt>Work done to date</dt><dd>{fmt(done)}</dd></div><div><dt>Less retention, 10%</dt><dd>−{fmt(keep)}</dd></div><div><dt>Less paid before</dt><dd>−{fmt(paid)}</dd></div><div className="sum"><dt>Due now, AED</dt><dd>{fmt(done - keep - paid)}</dd></div></dl>
      </div>
    </Demo>
  );
}

/* ---------- One order through every system ---------- */
const STORE_HOPS = [["Order", "#1042 arrives from the online store"], ["Payment", "Paid by card and matched to the order"], ["Stock", "Blue shirt, medium: 12 becomes 11"], ["Accounts", "Sale and payment posted"], ["Customer", "“Thank you! Your order is confirmed.”"]];
const SHOP_HOPS = [["Shop", "Open Noor Stores: phone, map and credit limit"], ["Order", "10 cases of orange, 5 of cola"], ["Payment", "Part in cash, the rest on credit"], ["Balance", "What the shop owes is updated"], ["Invoice", "Printed there, or sent as a PDF"]];
function Order({ hops: HOPS = STORE_HOPS, title = "Send one order through", text = "One entry at the start. Everything after it happens by itself.", done = "Order, payment, stock, accounts and customer message are all updated." }) {
  const [at, setAt] = useState(-1), t = useRef([]);
  const run = () => { t.current.forEach(clearTimeout); setAt(-1); t.current = HOPS.map((_, i) => setTimeout(() => setAt(i), 250 + i * 650)); };
  // Runs once when it scrolls into view.
  const box = useRef(null);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); run(); } }, { threshold: 0.6 });
    o.observe(box.current);
    return () => { o.disconnect(); t.current.forEach(clearTimeout); };
  }, []);
  return (
    <Demo className="d-order" title={title} text={text}>
      <ol ref={box} style={{ "--at": Math.max(0, at) / (HOPS.length - 1) }}>{HOPS.map(([n, s], i) => <li key={n} className={i <= at ? "on" : undefined}><i /><strong>{n}</strong><p>{s}</p></li>)}</ol>
      <button type="button" className="btn" onClick={run}>{at === HOPS.length - 1 ? "Send another" : "Place an order"}</button>
      <p className="sr" role="status">{at === HOPS.length - 1 ? done : ""}</p>
    </Demo>
  );
}

/* ---------- WhatsApp orders: one vague chat becomes a complete order ---------- */
const WA_ORDERS = [
  {
    id: "1043", customer: "Fathima", place: "Kalmunai", label: "Cake",
    greeting: "Vanakkam, do you have a butter cake for tomorrow?",
    steps: [
      ["What do you need, and how many?", "One 2 lb butter cake.", "Item and quantity", "Butter cake, 2 lb × 1"],
      ["When do you need it?", "Tomorrow at 10 a.m., for pickup.", "Date and time", "Tomorrow, 10:00 a.m."],
      ["Pickup or delivery? Where?", "I will pick it up at the shop.", "Pickup or delivery", "At the shop"],
      ["How will you pay?", "LKR 500 advance by bank transfer.", "Payment", "LKR 500 advance, rest on pickup"],
      ["Is LKR 3,200 in total okay?", "Yes, LKR 3,200 is fine.", "Total agreed", "LKR 3,200"],
    ],
    confirm: "Confirmed, Fathima: 1 butter cake (2 lb), pickup tomorrow at 10 a.m. Total LKR 3,200. LKR 500 advance by bank transfer, LKR 2,700 on pickup. Thank you.",
    note: "Order #1043 is in the book. The cake goes on tomorrow’s baking list.",
  },
  {
    id: "1044", customer: "Nimal", place: "Ampara", label: "Grocery",
    greeting: "Hello, can you deliver a small grocery pack today?",
    steps: [
      ["Which items and how many?", "5 kg samba rice, 1 kg sugar and 2 kg dhal.", "Items and quantity", "Rice 5 kg, sugar 1 kg, dhal 2 kg"],
      ["When do you need it?", "Today before 5 p.m.", "Date and time", "Today, before 5:00 p.m."],
      ["Where should we deliver?", "Near the Ampara clock tower, by the school.", "Delivery address", "Ampara, near the clock tower"],
      ["Cash on delivery or bank transfer?", "Cash on delivery.", "Payment", "Cash on delivery"],
      ["Items LKR 2,560 and delivery LKR 350, so LKR 2,910. Okay?", "Yes, LKR 2,910 is okay.", "Total with delivery", "LKR 2,910"],
    ],
    confirm: "Confirmed, Nimal: rice 5 kg, sugar 1 kg and dhal 2 kg. Delivery today before 5 p.m. near the Ampara clock tower. Items LKR 2,560 plus delivery LKR 350: total LKR 2,910, cash on delivery.",
    note: "Order #1044 is in the book. Stock is reduced before the van leaves.",
  },
  {
    id: "1045", customer: "Kumar", place: "Colombo", label: "Phone case",
    greeting: "Hello, do you have a clear case for a Galaxy A16?",
    steps: [
      ["Which model and how many?", "One clear case for a Galaxy A16.", "Item and quantity", "Clear case, Galaxy A16 × 1"],
      ["Post or pickup?", "Post it to Colombo.", "Date and time", "Post tomorrow"],
      ["Which address and phone number?", "12 Temple Road, Colombo 5. I will send my phone number.", "Address", "12 Temple Road, Colombo 5"],
      ["Bank transfer or cash on delivery?", "Bank transfer now, with the postage.", "Payment", "Bank transfer before post"],
      ["Case LKR 1,900 and postage LKR 400, so LKR 2,300. Okay?", "Okay, I will send LKR 2,300.", "Total with postage", "LKR 2,300"],
    ],
    confirm: "Confirmed, Kumar: 1 clear case for Galaxy A16. Post tomorrow to 12 Temple Road, Colombo 5. Total with postage LKR 2,300, paid by bank transfer. Please send your phone number for the parcel label.",
    note: "Order #1045 is in the book. Pack it after the transfer shows in the bank.",
  },
];
function WhatsApp() {
  const [n, setN] = useState(0), [step, setStep] = useState(0), log = useRef(null), o = WA_ORDERS[n], done = step === o.steps.length;
  useEffect(() => { const el = log.current; if (el) el.scrollTop = el.scrollHeight; }, [step, n]);
  const pick = (k) => { setN(k); setStep(0); };
  return (
    <Demo className="d-wa" title="Turn one chat into a complete order" text="Pick an example customer and press the button. Each question fills one line of the order until nothing is missing.">
      <div className="wa-groups">
        <Choice label="Example customer" value={n} onChange={pick} options={WA_ORDERS.map((x, k) => [k, x.label])} />
        <div className="wa-grid">
          <div className="wa-phone">
            <div className="wa-top"><span className="wa-avatar" aria-hidden="true">{o.customer[0]}</span><div><strong>{o.customer}</strong><small>{o.place} · example chat</small></div></div>
            <div className="wa-log" ref={log} aria-live="polite">
              <p className="wa-b in">{o.greeting}</p>
              {o.steps.slice(0, step).map((x, i) => <Fragment key={`${o.id}-${i}`}><p className="wa-b out">{x[0]}</p><p className="wa-b in">{x[1]}</p></Fragment>)}
              {!done && <p className="wa-typing" aria-hidden="true"><i /><i /><i /></p>}
            </div>
          </div>
          <div className="wa-slip">
            <div className="wa-slip-top"><span>Order #{o.id}</span><b>{done ? "Complete" : `${step} of ${o.steps.length}`}</b></div>
            <i className="wa-progress" aria-hidden="true"><b style={{ width: `${step / o.steps.length * 100}%` }} /></i>
            <ul>
              {o.steps.map((x, i) => <li key={`${o.id}-${x[2]}`} className={i < step ? "on" : i === step ? "now" : undefined}><span>{x[2]}</span><strong>{i < step ? x[3] : i === step ? x[0] : "To ask"}</strong></li>)}
            </ul>
            {done && <p className="wa-saved" role="status"><b>Saved.</b> {o.note}</p>}
          </div>
        </div>
        {done && <div className="wa-confirm" aria-live="polite"><span>Send this confirmation</span><p>{o.confirm}</p></div>}
        <div className="wa-actions">
          {done ? <button type="button" className="btn" onClick={() => setStep(0)}>Start again</button> : <button type="button" className="btn" onClick={() => setStep(step + 1)}>{step === 0 ? "Ask the first question" : `Ask question ${step + 1} of ${o.steps.length}`}</button>}
          <p className="hint">Example customers and example prices.</p>
        </div>
      </div>
    </Demo>
  );
}

/* ---------- CoDesk: real screens ---------- */
const SCREENS = [
  ["pos", "Billing", "Scan, weigh, hold and pay from one screen.", 1600, 746, "CoDesk billing screen with products, a cart and the total to pay"],
  ["customers", "Customers", "Every customer, what they bought and where they came from.", 1600, 746, "CoDesk customer list with lifetime value and source"],
  ["credit", "Credit", "Open a customer to see what they owe and how late it is.", 1600, 742, "CoDesk customer record showing the balance owed by age"],
  ["profit", "Accounts", "Profit and loss, taken from the sales you already made.", 1600, 746, "CoDesk profit and loss report"],
];
function Modules() {
  const [i, setI] = useState(0), tabs = useRef([]);
  const key = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const n = (i + d + SCREENS.length) % SCREENS.length; setI(n); tabs.current[n].focus(); };
  return (
    <div className="mods">
      <div className="mods-top"><h2>Look around</h2><div role="tablist" aria-label="CoDesk screens" className="choice big-choice" onKeyDown={key}>{SCREENS.map((s, k) => <button key={s[0]} ref={(e) => { tabs.current[k] = e; }} type="button" role="tab" id={`tab-${s[0]}`} aria-controls="screen" aria-selected={k === i} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}>{s[1]}</button>)}</div></div>
      <div className="shot" role="tabpanel" id="screen" aria-labelledby={`tab-${SCREENS[i][0]}`}>
        <div className="win"><i /><div className="mods-in">{SCREENS.map((s, k) => <Image key={s[0]} className={k === i ? "on" : undefined} aria-hidden={k !== i} src={`/app/${s[0]}.webp`} alt={s[5]} width={s[3]} height={s[4]} sizes="(min-width: 900px) 92vw, 180vw" />)}</div></div>
        <p>{SCREENS[i][2]} <small>Real CoDesk screen, sample data.</small></p>
      </div>
    </div>
  );
}

/* ---------- Pricing ---------- */
export function PriceList() {
  const [pick, setPick] = useState([]);
  const sum = PRICES.filter((p) => pick.includes(p.id)), total = sum.reduce((s, p) => s + p.price, 0), yearly = sum.some((p) => p.yearly);
  return (
    <div className="prices">
      <ul>
        {PRICES.map((p) => (
          <li key={p.id} className={pick.includes(p.id) ? "on" : undefined}>
            <label><input type="checkbox" checked={pick.includes(p.id)} onChange={() => setPick(pick.includes(p.id) ? pick.filter((x) => x !== p.id) : [...pick, p.id])} /><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></i><strong>{p.name}</strong><b><small>LKR</small> {fmt(p.price)}</b></label>
            <p>{p.items.join(", ")}. <a href={p.href}>Details<span className="sr"> of {p.name}</span></a></p>
          </li>
        ))}
      </ul>
      <aside aria-live="polite" className={sum.length ? undefined : "none"}>
        <p>{sum.length ? sum.map((p) => p.name).join(" + ") : "Tick what you need"}</p>
        <strong key={total}>{lkr(total)}</strong>
        <p className="small">{sum.length === 0 ? "One-time prices. Your total appears here." : yearly ? "One-time. Yearly maintenance and domain are extra." : "One-time price."}</p>
        <a className="btn" href={sum.length ? ask(`Hello Inzeedo, I would like a quote for: ${sum.map((p) => p.name).join(", ")}.`) : "/contact"}>{sum.length ? "Ask for this quote" : "Talk to us"}</a>
      </aside>
    </div>
  );
}

const Visit = () => <Order hops={SHOP_HOPS} title="One visit to a shop" text="Five steps on the phone, finished before you leave the counter." done="The order, payment, balance and invoice are done." />;
const ALL = { visit: Visit, till: Till, invoice: Invoice, expiry: Expiry, sanda: Sanda, gold: Gold, batch: Batch, warranty: Warranty, certificate: Certificate, order: Order, modules: Modules, whatsapp: WhatsApp };
export default function DemoById({ id }) { const D = ALL[id]; return <D />; }
