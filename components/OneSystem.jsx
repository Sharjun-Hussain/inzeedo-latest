"use client";
import { useState } from "react";

/* POS, Inventory and CoDesk are one system. Pick a size and its parts light up.
   A part may only be listed here if the product's own page says it has it. */
const PARTS = ["Billing", "Customer credit", "Stock", "Goods received", "Batches and expiry", "Branch transfers", "Production", "Accounts", "Staff and payroll"];
const SIZES = [
  { id: "pos", name: "Inzeedo POS", need: "I need billing", price: "LKR 150,000, one-time", href: "/pos-system", has: [0, 1, 2] },
  { id: "stock", name: "Inzeedo Inventory", need: "I need stock control", price: "LKR 120,000, one-time", href: "/inventory-system", has: [2, 3, 4, 5, 6] },
  { id: "codesk", name: "CoDesk", need: "I need everything", price: "Monthly subscription", href: "/codesk", has: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
];

export default function OneSystem() {
  const [id, setId] = useState("pos"), size = SIZES.find((s) => s.id === id);
  return (
    <section className="one" aria-labelledby="one-h">
      <div className="one-text">
        <h2 id="one-h">One system. Take only what you need.</h2>
        <p>Start with billing. Add stock, accounts and staff when your business grows.</p>
        <fieldset>
          <legend className="sr">What does your business need?</legend>
          {SIZES.map((s) => (
            <label key={s.id}>
              <input type="radio" name="one-size" value={s.id} checked={s.id === id} onChange={() => setId(s.id)} />
              <span><b>{s.need}</b><small>{s.name}</small></span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className="one-box">
        <ul aria-label={`Parts of the system in ${size.name}`}>
          {PARTS.map((p, i) => <li key={p} className={size.has.includes(i) ? "on" : undefined} style={{ "--i": i }}>{p}{!size.has.includes(i) && <span className="sr">, not included</span>}</li>)}
        </ul>
        <p aria-live="polite"><span><b>{size.name}</b>{size.price}</span><a className="btn" href={size.href}>See {size.name}</a></p>
      </div>
    </section>
  );
}
