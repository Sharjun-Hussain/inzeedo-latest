"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/* Starts once the 3D world is running (it adds the "gl" class that turns on the pinned layouts). */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const mm = gsap.matchMedia();
    let gone = false;

    const build = async () => {
      await document.fonts.ready;
      if (gone) return;
      mm.add("(min-width: 1px)", () => {
        const lenis = new Lenis({ lerp: 0.1, anchors: true });
        const tick = (t) => lenis.raf(t * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
        return () => { gsap.ticker.remove(tick); lenis.destroy(); };
      });
      mm.add({ wide: "not all and (max-aspect-ratio: 19/20)", narrow: "(max-aspect-ratio: 19/20)" }, (c) => {
        const { wide } = c.conditions;
        const all = (s) => gsap.utils.toArray(s);
        const scrub = (trigger, start, end, s = true) => ({ trigger, start, end, scrub: s });

        // Hero: the copy lifts away and the camera goes through the logo.
        gsap.to(".hero-copy", { autoAlpha: 0, y: -120, ease: "power1.in", scrollTrigger: scrub(".hero", "top top", () => "+=" + innerHeight * 0.6) });

        const words = SplitText.create(".about p", { type: "words", aria: "none" });
        gsap.fromTo(words.words, { opacity: 0.42 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: scrub(".about", "top 65%", "bottom 80%", 0.3) });

        // Pinned sections show one item at a time.
        const swaps = [];
        all("[data-swap]").forEach((sec) => {
          const sets = [...sec.querySelectorAll("[data-set]")].map((s) => [...s.children]);
          const n = sets[0].length, set = (i) => sets.forEach((l) => l.forEach((e, k) => { e.classList.toggle("on", k === i); e.classList.toggle("past", k < i); }));
          const gauge = sec.querySelector(".ticks, .bar"); // only the meter needs the number: setting it on the section restyles everything inside
          let cur = 0; set(0); if (!wide && gauge?.classList.contains("ticks")) gauge.style.setProperty("--p", 1 / n);
          swaps.push(() => sets.flat().forEach((e) => e.classList.remove("on", "past")));
          ScrollTrigger.create({ trigger: sec, start: "top top", end: "bottom bottom", onUpdate: (s) => {
            const i = Math.round(s.progress * (n - 1)), moved = i !== cur; if (moved) set((cur = i));
            // Upright phones: the small marks fill one by one, so they are painted six times and not on every frame.
            if (wide || !gauge?.classList.contains("ticks")) gauge?.style.setProperty("--p", s.progress.toFixed(3)); else if (moved) gauge.style.setProperty("--p", (i + 1) / n);
          } });
        });

        // CoDesk screens: the front one lifts away and shows the next.
        const shots = all(".deck figure");
        const deck = gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: scrub(".codesk", "top 60%", "bottom bottom", 0.4) });
        deck.from(".deck", { rotateX: 48, rotateZ: -10, yPercent: 40, scale: 0.7, duration: 0.8 }, 0);
        shots.forEach((s, i) => {
          gsap.set(s, { zIndex: 9 - i, y: -i * (wide ? 30 : 12), z: -i * 120 });
          for (let k = 1; k <= i; k++) deck.to(s, { y: -(i - k) * (wide ? 30 : 12), z: -(i - k) * 120, duration: 0.8 }, k * 1.2);
          if (i < shots.length - 1) deck.to(s, { yPercent: -130, rotateX: 40, rotateZ: i % 2 ? 9 : -9, opacity: 0, duration: 0.8 }, (i + 1) * 1.2);
        });
        deck.to({}, { duration: 0.5 });

        all(".bento article").forEach((b) => gsap.from(b, { y: 140, rotateX: -24, transformPerspective: 1100, opacity: 0, ease: "power2.out", scrollTrigger: scrub(b, "top 105%", "top 60%", 0.4) }));

        // Contact: the sentence settles in line by line while the message card turns to face you.
        all(".say > *").forEach((e) => gsap.from(e, { y: 90, opacity: 0, ease: "power2.out", scrollTrigger: scrub(e, "top 100%", "top 72%", 0.4) }));
        gsap.from(".chat", { y: 160, rotateY: wide ? -38 : 0, rotateX: 18, rotateZ: wide ? 6 : 0, transformPerspective: 1200, ease: "power2.out", scrollTrigger: scrub(".chat", "top 105%", "top 45%", 0.5) });

        if (wide) {
          const people = all(".people li"), fan = gsap.timeline({ scrollTrigger: scrub(".team", "top 45%", "bottom bottom", 0.5) });
          people.forEach((p, i) => {
            const k = i - (people.length - 1) / 2;
            gsap.set(p, { zIndex: 9 - Math.round(Math.abs(k)) });
            fan.fromTo(p, { x: k * 10, y: 260, rotate: k * 2.5, scale: 0.8 }, { x: () => k * innerWidth * Math.min(0.2, 0.78 / (people.length - 1)), y: Math.abs(k) ** 1.7 * innerHeight * 0.02, rotate: k * (people.length > 4 ? 2.6 : 4), scale: 1, ease: "power2.out", duration: 1 }, 0);
          });
          fan.to({}, { duration: 0.35 });
        } else {
          all(".people li").forEach((p, i, l) => { if (i < l.length - 1) gsap.to(p, { scale: 0.88, rotate: i % 2 ? 4 : -4, ease: "none", scrollTrigger: scrub(l[i + 1], "top bottom", "top 20%") }); });
        }

        // Cards lean towards the pointer.
        const offs = [];
        if (matchMedia("(hover: hover)").matches) all("[data-tilt]").forEach((e) => {
          const mv = (ev) => { const b = e.getBoundingClientRect(), x = (ev.clientX - b.left) / b.width, y = (ev.clientY - b.top) / b.height; e.style.setProperty("--mx", x * 100 + "%"); e.style.setProperty("--my", y * 100 + "%"); gsap.to(e.firstElementChild, { rotateY: (x - 0.5) * 9, rotateX: (0.5 - y) * 9, transformPerspective: 900, duration: 0.6, overwrite: "auto" }); };
          const lv = () => gsap.to(e.firstElementChild, { rotateY: 0, rotateX: 0, duration: 0.9, ease: "power3.out", overwrite: "auto" });
          e.addEventListener("pointermove", mv); e.addEventListener("pointerleave", lv);
          offs.push(() => { e.removeEventListener("pointermove", mv); e.removeEventListener("pointerleave", lv); });
        });
        return () => { words.revert(); swaps.forEach((f) => f()); offs.forEach((f) => f()); };
      });
      ScrollTrigger.refresh();
      if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    };
    addEventListener("world", build, { once: true });
    return () => { gone = true; removeEventListener("world", build); mm.revert(); };
  }, []);
  return null;
}
