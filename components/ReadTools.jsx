"use client";
import { useEffect, useRef, useState } from "react";

/* Reading progress line, and the contents list that follows the reader. */
export function Contents({ toc }) {
  const bar = useRef(null), box = useRef(null), [at, setAt] = useState("");
  useEffect(() => {
    const body = document.querySelector(".prose"), heads = toc.map(([id]) => document.getElementById(id));
    const go = () => {
      const r = body.getBoundingClientRect(), k = Math.min(1, Math.max(0, (innerHeight * 0.4 - r.top) / r.height));
      bar.current.style.transform = `scaleX(${k})`;
      setAt(heads.filter((h) => h && h.getBoundingClientRect().top < innerHeight * 0.35).pop()?.id || "");
    };
    if (innerWidth <= 900) box.current.open = false;
    go(); addEventListener("scroll", go, { passive: true }); addEventListener("resize", go);
    return () => { removeEventListener("scroll", go); removeEventListener("resize", go); };
  }, [toc]);
  return (
    <>
      <div className="read-bar" aria-hidden="true"><i ref={bar} /></div>
      <details ref={box} className="toc" open>
        <summary>In this article</summary>
        <ol>{toc.map(([id, t]) => <li key={id}><a href={`#${id}`} aria-current={at === id ? "true" : undefined} dangerouslySetInnerHTML={{ __html: t }} /></li>)}</ol>
      </details>
    </>
  );
}

export function Share({ title, url }) {
  const [done, setDone] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(url); setDone(true); setTimeout(() => setDone(false), 2500); } catch { prompt("Copy this link", url); } };
  return (
    <div className="share">
      <a className="btn" href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener">Share on WhatsApp</a>
      <button type="button" className="link notranslate" translate="no" onClick={copy}>{done ? "Link copied" : "Copy the link"}</button>
    </div>
  );
}
