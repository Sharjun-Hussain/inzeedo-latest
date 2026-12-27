"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { SERVICES, SITE, ask } from "@/lib/site";

const NEEDS = [...SERVICES.map((s) => s.name), "CoDesk", "QPro early access", "Something else"];

/* An input that grows with its text, so it reads as part of the sentence. */
function Fill({ value, onChange, hint, ...rest }) {
  return (
    <span className="fill" data-v={value || hint}>
      <input size={1} value={value} placeholder={hint} onChange={(e) => onChange(e.target.value)} {...rest} />
    </span>
  );
}

export default function ContactForm({ as: H = "h2" }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [needs, setNeeds] = useState([]);
  const [about, setAbout] = useState("");
  const [error, setError] = useState(null); // { on: field name, text }
  const [sent, setSent] = useState(false);
  const form = useRef(null);

  const n = name.trim(), b = from.trim(), a = about.trim();
  const lines = [
    (n || b) && `Hello Inzeedo, I'm ${n || "…"}${b ? ` from ${b}` : ""}.`,
    needs.length > 0 && `I need: ${needs.join(", ")}`,
    a,
  ].filter(Boolean);
  const text = lines.join("\n\n");

  const edit = (set) => (v) => { set(v); setError(null); setSent(false); };
  const toggle = (x) => edit(setNeeds)(needs.includes(x) ? needs.filter((k) => k !== x) : [...needs, x]);
  const check = () => {
    const e = !n ? { on: "name", text: "Add your name so we know who is writing." }
      : !needs.length && !a ? { on: "about", text: "Choose what you need, or write a line about it." } : null;
    setError(e);
    if (e) form.current.elements[e.on].focus();
    return !e;
  };
  const send = (e) => {
    e.preventDefault();
    if (!check()) return;
    window.open(ask(text), "_blank", "noopener");
    setSent(true);
  };
  const field = (id) => ({ name: id, "aria-invalid": error?.on === id || undefined, "aria-describedby": error?.on === id ? "form-error" : undefined });

  return (
    <form ref={form} onSubmit={send} className="talk" noValidate>
      <div className="say">
        <H id="contact-h">What should we build for you?</H>
        <p className="say-line">
          Hi, I’m <Fill value={name} onChange={edit(setName)} hint="your name" aria-label="Your name" autoComplete="name" maxLength={60} {...field("name")} />{" "}
          from <Fill value={from} onChange={edit(setFrom)} hint="your business" aria-label="Your business (optional)" autoComplete="organization" maxLength={60} {...field("business")} />
        </p>
        <fieldset>
          <legend className="say-line">and I need</legend>
          <div className="picks">
            {NEEDS.map((x) => (
              <label key={x}><input type="checkbox" checked={needs.includes(x)} onChange={() => toggle(x)} /><span>{x}</span></label>
            ))}
          </div>
        </fieldset>
        <label className="more-about">
          <span className="say-line">Here’s the idea</span>
          <textarea rows={2} value={about} onChange={(e) => edit(setAbout)(e.target.value)} placeholder="We run three shops and count stock by hand…" maxLength={1200} {...field("about")} />
        </label>
      </div>

      <div className="chat" data-tilt>
        <div className="chat-in">
          <div className="chat-top">
            <Image src="/brand/symbol.webp" alt="" width={192} height={192} sizes="44px" />
            <p><strong>Inzeedo</strong><span>{SITE.phone}</span></p>
          </div>
          <div className="chat-body">
            <p className="chat-note">Your WhatsApp message</p>
            <div className={lines.length ? "bubble" : "bubble empty"}>
              {lines.length ? lines.map((l, i) => <p key={i}>{l}</p>) : <><i /><i /><i /><span className="sr">Your message appears here as you fill in the form.</span></>}
            </div>
          </div>
        </div>
      </div>

      <div className="send">
        <button className="go"><span>Open in WhatsApp</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
        <a className="link" href={`mailto:${SITE.email}?subject=${encodeURIComponent("New project")}&body=${encodeURIComponent(text)}`} onClick={(e) => { if (!check()) e.preventDefault(); }}>Send by email instead</a>
        <p id="form-error" role="status" className={error ? "bad" : undefined}>{error?.text || (sent ? "WhatsApp opens in a new tab. Press send there and we’ll get your message." : "Nothing is sent until you press send in WhatsApp.")}</p>
      </div>
    </form>
  );
}
