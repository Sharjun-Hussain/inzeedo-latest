"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/* Scroll motion for inner pages. Every element is looked up, so a page only pays for what it has. */
export default function PageMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -90 } }), tick = (t) => lenis.raf(t * 1000);
    lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    let gone = false, ctx;
    document.fonts.ready.then(() => {
      if (gone) return;
      ctx = gsap.context(() => {
        const all = (s) => gsap.utils.toArray(s), below = (e) => e.getBoundingClientRect().top > innerHeight * 0.92;
        const wide = innerWidth > innerHeight * 0.95;

        // Big headings rise line by line. Names on the team cards stay still.
        all(".inner h2, .end h2").filter((e) => below(e) && !e.closest(".sheet, .person")).forEach((e) => {
          const s = SplitText.create(e, { type: "lines", mask: "lines", linesClass: "ln" });
          gsap.from(s.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: "expo.out", scrollTrigger: { trigger: e, start: "top 92%", once: true }, onComplete: () => s.revert() });
        });
        // List rows slide in one after another.
        all(".list li, .facts dl > div, .faq details, .next a, .prices li, .built li, .index-row, .areas li, .kit li, .posts li, .app-card, .trades a").filter(below).forEach((e) =>
          gsap.from(e, { y: 60, opacity: 0, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: e, start: "top 96%", once: true } }));
        // Screens and demos tip up towards you.
        all(".shot .win, .demo-wrap .demo, .proof-img, .index-img, .reel").forEach((e) =>
          gsap.from(e, { rotateX: 24, y: 90, scale: 0.92, transformPerspective: 1400, transformOrigin: "50% 100%", ease: "power2.out", scrollTrigger: { trigger: e, start: "top 105%", end: "top 45%", scrub: 0.4 } }));
        // A client's whole website scrolls inside its frame.
        all(".reel").forEach((e) => { const im = e.querySelector("img"), v = e.querySelector(".reel-in"); gsap.to(im, { y: () => -Math.max(0, im.offsetHeight - v.offsetHeight), ease: "none", scrollTrigger: { trigger: e, start: "top 55%", end: "bottom 20%", scrub: 0.5, invalidateOnRefresh: true } }); });
        // Prices count up.
        all("[data-count]").filter(below).forEach((e) => { const o = { v: 0 }, n = +e.dataset.count; gsap.to(o, { v: n, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: e, start: "top 88%", once: true }, onUpdate: () => { e.textContent = `LKR ${Math.round(o.v).toLocaleString("en-US")}`; } }); });
        all(".read").forEach((e) => { const s = SplitText.create(e, { type: "words", aria: "none" }); gsap.fromTo(s.words, { opacity: 0.42 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: e, start: "top 78%", end: "bottom 55%", scrub: 0.3 } }); });
        if (wide) all(".crew li").forEach((e, i) => gsap.from(e, { y: 120 + i * 60, rotate: i % 2 ? 5 : -5, ease: "power2.out", scrollTrigger: { trigger: ".crew", start: "top bottom", end: "top 35%", scrub: 0.5 } }));
      });
      ScrollTrigger.refresh();
      const h = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (h) lenis.scrollTo(h, { offset: -90, immediate: true });
    });
    return () => { gone = true; ctx?.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);
  return null;
}
