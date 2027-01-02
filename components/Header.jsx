"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { NAV, SITE, ask } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const btn = useRef(null), path = usePathname();
  const here = (h) => (path === h || path.startsWith(`${h}/`) ? "page" : undefined);
  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.documentElement.style.overflow = "hidden";
    addEventListener("keydown", key);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", key); };
  }, [open]);
  const chat = ask("Hello Inzeedo, I would like to talk about a project.");
  return (
    <header className={open ? "top is-open notranslate" : "top notranslate"} translate="no">
      <a href="/" className="logo" onClick={() => setOpen(false)}>
        <Image src="/brand/symbol.webp" alt="" width={192} height={192} sizes="40px" priority />
        <Image src="/brand/wordmark.webp" alt="Inzeedo" width={585} height={120} sizes="130px" priority />
      </a>
      <nav className="nav" aria-label="Main">
        {NAV.map(([n, h]) => <a key={h} href={h} aria-current={here(h)}>{n}</a>)}
      </nav>
      <a className="btn small desk" href="/contact">Start a project</a>
      <button ref={btn} className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <div id="menu" className="menu" inert={!open} data-lenis-prevent>
        <nav aria-label="Mobile">
          {[...NAV, ["Locations", "/locations"], ["Download", "/download"], ["Contact", "/contact"]].map(([n, h]) => <a key={h} href={h} aria-current={here(h)} onClick={() => setOpen(false)}>{n}</a>)}
        </nav>
        <p><a href={chat}>WhatsApp us</a><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></p>
      </div>
    </header>
  );
}
