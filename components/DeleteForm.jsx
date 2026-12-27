"use client";
import { useState } from "react";

/* Ledger LK account deletion. Uses the same service as the previous website; set NEXT_PUBLIC_API_BASE_URL to turn it on.
   Without it, the form prepares the request as an email. */
export default function DeleteForm() {
  const [state, setState] = useState(["", ""]);
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  const submit = async (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget)), identifier = v.identifier.trim(), shopName = v.shopName.trim(), reason = v.reason.trim();
    if (!identifier || !shopName) return setState(["bad", "Enter your registered phone number or email, and your shop name."]);
    if (!base) {
      location.href = `mailto:support@inzeedo.lk?subject=${encodeURIComponent("Delete my LedgerLK account")}&body=${encodeURIComponent(`Registered phone or email: ${identifier}\nShop name: ${shopName}\nReason: ${reason || "-"}`)}`;
      return setState(["", "Your email app opens with the request filled in. Press send there to finish."]);
    }
    setState(["busy", "Sending…"]);
    try {
      const r = await fetch(`${base.replace(/\/+$/, "")}/public/request-deletion`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ identifier, shopName, reason: reason || undefined }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || d.success === false) throw new Error(d.message);
      setState(["done", "Request received. We will confirm that the account is yours by SMS or email, then delete the data within 7 days."]);
    } catch (x) { setState(["bad", x.message || "That didn’t go through. Please use the email option below."]); }
  };
  return (
    <form className="del" onSubmit={submit} noValidate>
      <label className="num"><span>Registered phone number or email</span><input name="identifier" autoComplete="tel" maxLength={120} /></label>
      <label className="num"><span>Shop or business name</span><input name="shopName" autoComplete="organization" maxLength={120} /></label>
      <label className="num"><span>Reason (optional)</span><input name="reason" maxLength={400} /></label>
      <button className="btn" disabled={state[0] === "busy" || state[0] === "done"}>Request deletion</button>
      <p role="status" className={state[0] === "bad" ? "bad" : undefined}>{state[1]}</p>
    </form>
  );
}
