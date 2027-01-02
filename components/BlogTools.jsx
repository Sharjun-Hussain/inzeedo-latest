"use client";
import { useState } from "react";

const lkr = (n) => `LKR ${Math.round(n).toLocaleString("en-US")}`;
const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
function Box({ title, text, children, className = "" }) { return <div className={`demo ${className}`}><header><h2>{title}</h2><p>{text}</p></header><div className="demo-in">{children}</div></div>; }

/* The number layout from IRD circular SEC/2026/E/03: YYMMM_QQQQ_XXXXX, 40 characters at most, no spaces. */
function Serial() {
  const [date, setDate] = useState("2026-12-27"), [code, setCode] = useState("SHOP1"), [no, setNo] = useState("42");
  const [y, m] = date.split("-").map(Number), mid = code.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 15), num = no.replace(/\D/g, "").slice(0, 18).padStart(5, "0");
  const head = m ? `${String(y).slice(2)}${MON[m - 1]}` : "?????", out = `${head}_${mid || "?"}_${num}`;
  return (
    <Box className="d-serial" title="Build an invoice number" text="Change the parts and see the number your next tax invoice would carry.">
      <div className="fields">
        <label className="num"><span>Invoice date</span><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label className="num"><span>Branch, till or department code</span><input value={code} maxLength={15} onChange={(e) => setCode(e.target.value)} /></label>
        <label className="num"><span>Running number</span><input inputMode="numeric" value={no} maxLength={18} onChange={(e) => setNo(e.target.value)} /></label>
      </div>
      <div className="serial" aria-live="polite">
        <p><b>{head}</b><i>_</i><b>{mid || "?"}</b><i>_</i><b>{num}</b></p>
        <ul><li>Year and month</li><li>Your own code</li><li>Next number in the sequence</li></ul>
        <small>{mid ? `${out.length} of 40 characters` : "The middle part needs at least one letter or number"}</small>
      </div>
    </Box>
  );
}

/* One-time price against a monthly plan. */
function Compare() {
  const [once, setOnce] = useState("150000"), [month, setMonth] = useState("8500"), [years, setYears] = useState(3);
  const a = Math.max(0, +once || 0), b = Math.max(0, +month || 0), all = b * 12 * years, top = Math.max(a, all, 1), even = b ? Math.ceil(a / b) : 0;
  return (
    <Box className="d-compare" title="Once, or every month?" text="Put in the two prices you were quoted and choose how long you plan to use the system.">
      <div className="fields">
        <label className="num"><span>One-time price (LKR)</span><input type="number" min="0" inputMode="numeric" value={once} onChange={(e) => setOnce(e.target.value)} /></label>
        <label className="num"><span>Monthly price (LKR)</span><input type="number" min="0" inputMode="numeric" value={month} onChange={(e) => setMonth(e.target.value)} /></label>
        <label className="time"><span>{years} {years === 1 ? "year" : "years"}</span><input type="range" min="1" max="7" value={years} style={{ "--v": (years - 1) / 6 }} aria-label="Years of use" onChange={(e) => setYears(+e.target.value)} /></label>
      </div>
      <div className="versus" aria-live="polite">
        <p><span>Pay once</span><b>{lkr(a)}</b><i><em style={{ transform: `scaleX(${a / top})` }} /></i></p>
        <p><span>Pay monthly</span><b>{lkr(all)}</b><i><em style={{ transform: `scaleX(${all / top})` }} /></i></p>
        <p className="says">{!a || !b ? "Enter both prices to compare." : `The monthly plan passes the one-time price after ${even} ${even === 1 ? "month" : "months"}. Add any yearly support charge to the one-time side before you decide.`}</p>
      </div>
    </Box>
  );
}

/* A small calculator: number boxes on top, results below. `rows` returns [label, amount, strong] or one line of text. */
function Calc({ title, text, fields, rows }) {
  const [v, setV] = useState(() => Object.fromEntries(fields.map(([k, , d]) => [k, String(d)])));
  const n = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, Math.max(0, +x || 0)]));
  return (
    <Box className="d-calc" title={title} text={text}>
      <div className="fields">{fields.map(([k, label]) => <label key={k} className="num"><span>{label}</span><input type="number" min="0" step="any" inputMode="decimal" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} /></label>)}</div>
      <div className="sums" aria-live="polite">{rows(n).map((r) => (typeof r === "string" ? <p key={r} className="says">{r}</p> : <p key={r[0]} className={r[2] ? "sum" : undefined}><span>{r[0]}</span><b>{r[1]}</b></p>))}</div>
    </Box>
  );
}
const pct = (n) => `${(Math.round(n * 10) / 10).toLocaleString("en-US")}%`;
const Margin = () => <Calc title="Profit on one item" text="Change the numbers and see what you really keep." fields={[["cost", "Your cost (LKR)", 800], ["price", "Selling price (LKR)", 1000], ["off", "Discount (%)", 0]]}
  rows={({ cost, price, off }) => { const net = price * (1 - Math.min(off, 100) / 100), p = net - cost; return [["You sell at", lkr(net)], ["Profit", lkr(p).replace("LKR -", "- LKR "), true], ["Margin (share of the selling price)", net ? pct(p / net * 100) : "0%"], ["Markup (added to the cost)", cost ? pct(p / cost * 100) : "0%"], ...(p < 0 ? ["You lose money at this price."] : [])]; }} />;
const Salary = () => <Calc title="EPF and ETF for one employee" text="Use monthly amounts. Overtime is kept apart, because EPF is not counted on it." fields={[["basic", "Basic salary (LKR)", 50000], ["extra", "Allowances that count (LKR)", 10000], ["ot", "Overtime (LKR)", 5000]]}
  rows={({ basic, extra, ot }) => { const e = basic + extra; return [["Earnings for EPF and ETF", lkr(e)], ["EPF taken from the employee, 8%", lkr(e * .08)], ["EPF paid by you, 12%", lkr(e * .12)], ["ETF paid by you, 3%", lkr(e * .03)], ["Employee receives", lkr(e * .92 + ot), true], ["Total cost to you", lkr(e * 1.15 + ot), true], "Income tax, loans, no-pay days and other deductions are not included."]; }} />;
const Gateway = () => <Calc title="What a month of card payments costs" text="Local Visa and Mastercard, at the rates each company showed in December 2026." fields={[["sales", "Online card sales in a month (LKR)", 150000]]}
  rows={({ sales }) => [["PayHere Lite, 3.30%", sales > 200000 ? "Over the limit" : lkr(sales * .033)], ["PayHere Plus, 2.99% and LKR 3,990", sales > 3000000 ? "Over the limit" : lkr(sales * .0299 + 3990)], ["PayHere Premium, 2.69% and LKR 9,990", lkr(sales * .0269 + 9990)], ["WEBXPAY Starter, 3.80% and LKR 10,000 a year", lkr(sales * .038 + 10000 / 12)], "Setup fees, taxes on the fees and foreign cards are not included. Ask for a written quote before you sign."]} />;
const Bnpl = () => <Calc title="What you really keep on one sale" text="Compare cash, LANKAQR, card and buy now, pay later. Change the BNPL rate to match your written quote." fields={[["sale", "Selling price (LKR)", 10000], ["cost", "Your item cost (LKR)", 7500], ["bnpl", "BNPL merchant fee (%)", 12]]}
  rows={({ sale, cost, bnpl }) => {
    const qrFee = sale <= 5000 ? 0 : sale * 0.01;
    const cardFee = sale * 0.033;
    const bnplFee = sale * (Math.min(bnpl, 100) / 100);
    const fmt = (fee) => `${lkr(sale - fee)} (profit ${lkr(sale - fee - cost).replace("LKR -", "- LKR ")})`;
    return [
      ["Cash (0% fee)", fmt(0)],
      [sale <= 5000 ? "LANKAQR (0% up to LKR 5,000)" : "LANKAQR (1% example above LKR 5,000)", fmt(qrFee)],
      ["Local card, PayHere Lite (3.30%)", fmt(cardFee)],
      [`BNPL at ${bnpl}% (fee ${lkr(bnplFee)})`, fmt(bnplFee), true],
      "Taxes on gateway fees and any separate fixed monthly charges are not included. Confirm exact rates in your merchant contract.",
    ];
  }} />;
const Reorder = () => <Calc title="When should you order again?" text="Your reorder level for one item." fields={[["day", "Sold in a day", 6], ["wait", "Days until delivery", 5], ["safe", "Extra days to be safe", 2]]}
  rows={({ day, wait, safe }) => [["Used while you wait", `${Math.ceil(day * wait)} pieces`], ["Safety stock", `${Math.ceil(day * safe)} pieces`], ["Order when you have", `${Math.ceil(day * (wait + safe))} left`, true]]} />;
const Cake = () => <Calc title="What should this cake cost?" text="The numbers are the butter cake from this article. Change them to your own." fields={[["mix", "Ingredients (LKR)", 1761], ["waste", "Waste (% of ingredients)", 5], ["box", "Packaging (LKR)", 180], ["power", "Gas or electricity (LKR)", 100], ["hours", "Hours of work", 1.5], ["pay", "Pay for one hour (LKR)", 400], ["keep", "Margin you want (%)", 25]]}
  rows={({ mix, waste, box, power, hours, pay, keep }) => { const work = hours * pay, lost = mix * waste / 100, cost = mix + lost + box + power + work, ok = keep < 100, price = ok ? Math.ceil(Math.round(cost / (1 - keep / 100) * 100) / 5000) * 50 : 0; return [["Waste", lkr(lost)], ["Your work", lkr(work)], ["Full cost of the cake", lkr(cost), true], ...(ok ? [["Price to charge, rounded up to LKR 50", lkr(price), true], ["Profit after paying for your work", lkr(price - cost)]] : ["The margin must be less than 100%."])]; }} />;
const SSCL_KINDS = [
  ["retail", "Shop (retail or wholesale)", 0.5, "1.25%"],
  ["dist", "Registered distributor", 0.25, "0.625%"],
  ["make", "Manufacturer", 0.85, "2.125%"],
  ["service", "Service or import", 1, "2.5%"],
];
function Sscl() {
  const [kind, setKind] = useState("retail"), [sales, setSales] = useState("4000000");
  const [, , share, eff] = SSCL_KINDS.find(([id]) => id === kind);
  const gross = Math.max(0, +sales || 0), liable = gross * share, sscl = liable * 0.025, sub = gross + sscl, vat = sub * 0.18;
  return (
    <Box className="d-calc" title="SSCL calculator for Sri Lanka" text="Pick your business type and enter taxable sales (excluding VAT and exempt goods).">
      <div className="choice" role="group" aria-label="Business type">
        {SSCL_KINDS.map(([id, label]) => <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)}>{label}</button>)}
      </div>
      <div className="fields">
        <label className="num"><span>Taxable sales in rupees (LKR)</span><input type="number" min="0" step="any" inputMode="decimal" value={sales} onChange={(e) => setSales(e.target.value)} /></label>
      </div>
      <div className="sums" aria-live="polite">
        <p><span>Liable turnover ({Math.round(share * 100)}% of sales)</span><b>{lkr(liable)}</b></p>
        <p className="sum"><span>SSCL payable (2.5% of liable turnover)</span><b>{lkr(sscl)}</b></p>
        <p><span>Effective rate on total sales</span><b>{eff}</b></p>
        <p><span>If passed on before 18% VAT, VAT is</span><b>{lkr(vat)}</b></p>
        <p><span>Total bill with SSCL and 18% VAT</span><b>{lkr(sub + vat)}</b></p>
        <p className="says">Exempt goods, bad debts and fuel at filling stations are excluded. This is a guide: confirm your rate and product list with your accountant.</p>
      </div>
    </Box>
  );
}
const POS_HARDWARE = [
  ["pc", "All-in-one touch PC, single display", 179000],
  ["scanner", "2D handheld barcode scanner", 14900],
  ["printer", "80mm thermal receipt printer", 23900],
  ["drawer", "Cash drawer", 16500],
];
function PosCost() {
  const [software, setSoftware] = useState("150000"), [picked, setPicked] = useState({ scanner: true, printer: true, drawer: true });
  const soft = Math.max(0, +software || 0), items = POS_HARDWARE.filter(([id]) => picked[id]), hardware = items.reduce((s, [, , p]) => s + p, 0);
  const toggle = (id) => setPicked((x) => ({ ...x, [id]: !x[id] }));
  return (
    <Box className="d-calc d-poscost" title="Work out the counter cost" text="Start with Inzeedo POS and the hardware most shops need, or add a touch PC and change the software price to match another quote.">
      <div className="fields">
        <label className="num"><span>Software price (LKR)</span><input type="number" min="0" inputMode="numeric" value={software} onChange={(e) => setSoftware(e.target.value)} /></label>
      </div>
      <fieldset className="pos-pick">
        <legend>Hardware to include</legend>
        {POS_HARDWARE.map(([id, name, price]) => (
          <label key={id}><input type="checkbox" checked={!!picked[id]} onChange={() => toggle(id)} /><span>{name}</span><b>{lkr(price)}</b></label>
        ))}
      </fieldset>
      <div className="sums" aria-live="polite">
        <p><span>Software, once</span><b>{lkr(soft)}</b></p>
        <p><span>Hardware ({items.length} {items.length === 1 ? "item" : "items"})</span><b>{lkr(hardware)}</b></p>
        <p className="sum"><span>Total to start</span><b>{lkr(soft + hardware)}</b></p>
        <p className="says">Hardware prices are examples from the BISON POS public catalogue, checked 29 December 2026. UPS, monitor, cables, delivery and installation are not included. Confirm compatibility, warranty and current prices before buying.</p>
      </div>
    </Box>
  );
}
const ALL = { serial: Serial, compare: Compare, margin: Margin, salary: Salary, gateway: Gateway, bnpl: Bnpl, reorder: Reorder, sscl: Sscl, poscost: PosCost, cake: Cake };
export default function Tool({ id }) { const T = ALL[id]; return <T />; }
