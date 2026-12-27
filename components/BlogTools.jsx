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
const ALL = { serial: Serial, compare: Compare };
export default function Tool({ id }) { const T = ALL[id]; return <T />; }
