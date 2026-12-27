"use client";
import { useState } from "react";
import PostCards from "@/components/PostCards";

/* Category links plus a search box. Without JavaScript every article is still listed. */
export default function BlogList({ posts, cats, here }) {
  const [q, setQ] = useState(""), words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = posts.filter((p) => { const t = `${p.title} ${p.excerpt} ${p.catName}`.toLowerCase(); return words.every((w) => t.includes(w)); });
  return (
    <section className="blog-list" aria-labelledby="articles-h">
      <h2 className="sr" id="articles-h">Articles</h2>
      <div className="blog-bar">
        <nav className="choice big-choice" aria-label="Categories">
          <a href="/blog" aria-current={here ? undefined : "page"}>All</a>
          {cats.map(([id, n]) => <a key={id} href={`/blog/category/${id}`} aria-current={here === id ? "page" : undefined}>{n}</a>)}
        </nav>
        <label><span className="sr">Search articles</span><input type="search" placeholder="Search articles" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      </div>
      <p className="sr" role="status">{q ? `${found.length} articles found` : ""}</p>
      {found.length ? <PostCards posts={found} big={!q && !here} /> : <p className="none-found">Nothing about “{q}” yet. <a href="/contact">Ask us directly</a> and we may write it.</p>}
    </section>
  );
}
