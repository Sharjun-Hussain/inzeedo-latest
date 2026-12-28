"use client";
import { useEffect, useRef } from "react";
import { TONES } from "@/lib/world/palettes";
import { realGpu } from "@/lib/world/gpu";

const SRC = { desktop: "/app/profit.webp", pos: "/app/pos.webp", codesk: "/brand/codesk.webp", ivtc: "/work/ivtc.webp", wedhub: "/work/wedhub.webp", wedhubPhone: "/work/wedhub-phone.webp", jannahPhone: "/work/jannah-fizz-phone.webp" };

/* Inner pages: a living colour field, plus one 3D object beside the page title when the page has one.
   three.js is only downloaded for pages with an object. */
export default function PageWorld({ object, tone = "violet" }) {
  const bg = useRef(null), fg = useRef(null);
  useEffect(() => {
    const context = realGpu(fg.current, innerWidth < 900), root = document.documentElement;
    if (!context) return () => root.classList.remove("flat");
    let dead = false, raf = 0, three = null, w = 0, h = 0;
    const ptr = { x: 0.5, y: 0.4, cx: 0.5, cy: 0.4 }, small = innerWidth < 900, off = [];
    let woke = 0, seen = scrollY, odd = false;
    const move = (e) => { woke = performance.now(); ptr.x = e.clientX / innerWidth; ptr.y = e.clientY / innerHeight; };
    const part = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
    const top = Float32Array.from(TONES[tone].flatMap((c) => [0, 1, 2].map((i) => part(c, i)))), pal = top.slice();

    (async () => {
      const { createBackdrop } = await import("@/lib/world/backdrop");
      if (dead) return;
      const back = createBackdrop(bg.current);
      if (back) root.classList.add("sky");
      const size = () => {
        const nw = innerWidth, nh = bg.current.clientHeight || innerHeight;
        if (nw === w && nh === h) return;
        w = nw; h = nh; back?.size(w, h); three?.size(w, h);
      };
      size(); addEventListener("resize", size); addEventListener("pointermove", move, { passive: true });
      off.push(() => { removeEventListener("resize", size); removeEventListener("pointermove", move); back?.dispose(); });
      const t0 = performance.now(); let n = 0;
      const frame = () => {
        raf = requestAnimationFrame(frame);
        const t = (performance.now() - t0) / 1000, y = scrollY / innerHeight, calm = 1 - Math.min(1, Math.max(0, y - 0.25)) * 0.4;
        ptr.cx += (ptr.x - ptr.cx) * 0.06; ptr.cy += (ptr.y - ptr.cy) * 0.06;
        for (let i = 0; i < 9; i++) pal[i] += (top[i] * calm - pal[i]) * 0.07;
        if (n++ % 2 === 0) back?.draw(t, ptr.cx, ptr.cy, pal);
        if (scrollY !== seen) { seen = scrollY; woke = performance.now(); }
        odd = !odd; if (odd && t > 4 && performance.now() - woke > 700) return;
        three?.draw(t, y, ptr.cx - 0.5, ptr.cy - 0.5);
      };
      frame();
      if (!object) return;

      const [T, O, M] = await Promise.all([import("@/lib/world/kit"), import("@/lib/world/objects"), import("@/lib/world/more")]);
      const tex = {};
      await Promise.all([document.fonts.ready, ...(M.NEEDS[object] || []).map(async (k) => { tex[k] = await T.loadTex(T, SRC[k], ["desktop", "pos", "codesk"].includes(k)); })]);
      if (dead) return;
      await T.idle();
      let r;
      try { r = new T.WebGLRenderer({ canvas: fg.current, context, antialias: true, alpha: true }); } catch { return; }
      r.debug.checkShaderErrors = false; // asking for errors makes the browser wait for the graphics chip
      const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 60); cam.position.z = 16;
      const env = O.studio(r); await T.rest(); scene.environment = env.texture; scene.environmentIntensity = 0.95;
      const key = new T.DirectionalLight("#ffffff", 1.5); key.position.set(-4, 7, 9); scene.add(key);
      const it = (M.PAGE_BUILDERS[object] || O.SERVICE_BUILDERS[object])(tex), hold = new T.Group(); hold.add(it.root); scene.add(hold);
      await T.rest(); await T.warm(r, cam, scene, hold);
      if (dead) return r.dispose();
      const H = 2 * Math.tan(Math.PI / 12) * 16; let W = 1, wide = true, short = false, start = 0, clean = false, q = 1, slow = 0, prev = 0;
      three = {
        size(a, b) { wide = a > b * 0.95; short = !wide && b < 700; r.setPixelRatio(Math.min(devicePixelRatio, 1.5) * q); r.setSize(a, b, false); cam.aspect = a / b; cam.updateProjectionMatrix(); W = H * cam.aspect; },
        draw(t, y, mx, my) {
          if (y > 1.05) { if (!clean) { r.clear(); clean = true; } prev = 0; return; }
          const now = performance.now(); if (prev && now - prev < 250) slow += (now - prev - slow) * 0.04; prev = now;
          if (slow > 21 && q > 0.55) { q -= 0.15; slow = 16; this.size(w, h); }
          clean = false; start ||= t; const k = 1 - Math.pow(1 - Math.min(1, (t - start) / 1.5), 4);
          hold.scale.setScalar((wide ? Math.min(H / 7.4, W / 13.6) : Math.min(W / 7.5, H / (short ? 14.5 : 11.6))) * (0.55 + k * 0.45));
          hold.position.set(wide ? W * 0.245 : 0, (wide ? 0 : H * (short ? 0.25 : 0.2)) + y * H * 0.92 - (1 - k) * 2.2, 0);
          hold.rotation.set(my * 0.35 + y * 0.35, mx * 0.7 + Math.sin(t * 0.45) * 0.1 + (1 - k) * -1.6 + y * 1.1, 0);
          it.tick(t); r.render(scene, cam);
        },
      };
      three.size(w, h); root.classList.add("has-3d");
      off.push(() => { root.classList.remove("has-3d"); scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose?.(); }); env.dispose(); r.dispose(); });
    })().catch(() => {});
    return () => { dead = true; cancelAnimationFrame(raf); off.forEach((f) => f()); root.classList.remove("sky"); };
  }, [object, tone]);
  return <div aria-hidden="true"><canvas ref={bg} className="world-bg" /><canvas ref={fg} className="world-fg" /><div className="still" /></div>;
}
