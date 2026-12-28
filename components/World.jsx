"use client";
import { useEffect, useRef } from "react";
import { PALETTES } from "@/lib/world/palettes";
import { realGpu } from "@/lib/world/gpu";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const SRC = { desktop: "/app/profit.webp", pos: "/app/pos.webp", codesk: "/brand/codesk.webp", ivtc: "/work/ivtc.webp", wedhub: "/work/wedhub.webp", jannah: "/work/jannah-fizz.webp", wedhubPhone: "/work/wedhub-phone.webp", jannahPhone: "/work/jannah-fizz-phone.webp", customers: "/app/customers.webp" };

/* Phones and upright tablets: the services are pictures placed by the page (.svc-art, same rule in globals.css).
   They are made from SERVICE_BUILDERS and live in public/services. */
const LITE = "(max-aspect-ratio: 19/20), (hover: none) and (max-height: 520px)", FOR_CARDS = ["jannah", "ivtc", "wedhub", "customers", "codesk"];

/* One 3D scene behind the whole page. Each section with data-stage drives its own part of it.
   Without WebGL, or with reduced motion, the page stays a normal static layout. */
export default function World() {
  const bg = useRef(null), fg = useRef(null);

  useEffect(() => {
    const small = innerWidth < 900, root = document.documentElement, context = realGpu(fg.current, small), lite = matchMedia(LITE);
    if (!context) return () => root.classList.remove("flat");
    let dead = false, stop = () => root.classList.remove("gl");
    (async () => {
      root.classList.add("gl");
      await Promise.resolve(); dispatchEvent(new Event("world"));
      const [T, O, { createBackdrop }] = await Promise.all([import("@/lib/world/kit"), import("@/lib/world/objects"), import("@/lib/world/backdrop")]);
      if (dead) return;
      await T.idle();
      let r;
      try { r = new T.WebGLRenderer({ canvas: fg.current, context, antialias: true, alpha: true }); } catch { return; }
      r.debug.checkShaderErrors = false; // asking for errors makes the browser wait for the graphics chip
      const back = createBackdrop(bg.current);
      await T.rest(); if (dead) return;

      const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 60);
      cam.position.z = 16;
      const env = O.studio(r);
      await T.rest(); if (dead) return;
      scene.environment = env.texture; scene.environmentIntensity = 0.95;
      const key = new T.DirectionalLight("#ffffff", 1.5); key.position.set(-4, 7, 9); scene.add(key);

      const mark = O.buildMark(); scene.add(mark.root);
      await T.rest(); await T.warm(r, cam, scene, mark.root);
      if (dead) return;
      const dust = O.buildDust(small ? 34 : 80); scene.add(dust.mesh);

      // Textures and service objects wait until the first screen is running.
      const tex = {}, drawn = ["desktop", "pos", "customers", "codesk"];
      let project = null, ready = false; const services = [], cards = [], TOTAL = 6, SHEETS = 3;
      const pull = (keys) => Promise.all(keys.filter((k) => !tex[k]).map(async (k) => { tex[k] = await T.loadTex(T, SRC[k], drawn.includes(k), small ? 2 : 4); }));
      let asked = false;
      const loadServices = async () => {
        if (asked) return; asked = true;
        await pull(Object.keys(SRC));
        for (const id of ["software", "web", "shop", "mobile", "erp", "connect"]) {
          if (dead) return;
          const s = O.SERVICE_BUILDERS[id](tex), holder = new T.Group();
          holder.add(s.root); holder.visible = false; scene.add(holder);
          await T.idle(300); await T.warm(r, cam, scene, holder);
          services.push({ holder, tick: s.tick });
          await T.idle(300);
        }
      };
      const load = async () => {
        await document.fonts.ready;
        await pull(FOR_CARDS);
        if (!lite.matches) await loadServices();
        for (const k of ["jannah", "ivtc", "wedhub"]) { const m = O.buildCard(tex[k]); m.visible = false; scene.add(m); await T.warm(r, cam, scene, m); cards.push(m); await T.idle(300); }
        const p = O.buildProject(tex); p.root.visible = false; scene.add(p.root);
        await T.idle(300); await T.warm(r, cam, scene, p.root); project = p;
        ready = true;
      };
      const turned = () => { if (!lite.matches && ready) loadServices().catch(() => {}); }; // a tablet was turned on its side
      lite.addEventListener("change", turned);

      let quality = 1, slow = 0, prev = 0, n = 0;
      let W = 1, H = 1, w = 0, h = 0, wide = true, short = false, st = {}, view = innerHeight, room = {};
      const measure = () => {
        st = {};
        document.querySelectorAll("[data-stage]").forEach((e) => { const b = e.getBoundingClientRect(); st[e.dataset.stage] = { top: b.top + scrollY, h: b.height }; });
        // The height of a pinned screen. innerHeight changes while a phone hides its address bar, this does not.
        view = document.querySelector("[data-stage=hero] .pin").offsetHeight || innerHeight;
        // Upright screens: the empty space between the heading and the text, where the object has to fit.
        for (const [k, item] of [["work", ".case-list article"], ["steps", "li"]]) {
          const pin = document.querySelector(`[data-stage=${k}] .pin`); if (!pin) continue;
          const head = pin.querySelector(".kicker"), top = getComputedStyle(head).opacity === "0" ? 80 : head.offsetTop + head.offsetHeight + 12;
          const bottom = Math.min(...[...pin.querySelectorAll(item)].map((e) => e.offsetTop)) - 18;
          room[k] = { mid: (top + bottom) / 2, tall: Math.max(80, bottom - top) };
        }
      };
      const size = () => {
        const nw = fg.current.clientWidth, nh = fg.current.clientHeight;
        if (nw !== w || nh !== h) {
          w = nw; h = nh; wide = w > h * 0.95; short = !wide && h < 700;
          r.setPixelRatio(Math.min(devicePixelRatio, 1.5) * quality); r.setSize(w, h, false);
          cam.aspect = w / h; cam.updateProjectionMatrix();
          H = 2 * Math.tan(Math.PI / 12) * 16; W = H * cam.aspect;
          back?.size(w, h);
        }
        measure();
      };
      let Y = scrollY; // read once per frame
      // p: progress while pinned. off: how far (in screens) the section is from being pinned.
      const at = (n) => {
        const s = st[n]; if (!s) return null;
        const run = Math.max(1, s.h - view), y = Y - s.top;
        return { p: clamp(y / run), off: y < 0 ? y / view : Math.max(0, (y - run) / view), run: y / run };
      };
      const ptr = { x: 0.5, y: 0.4, cx: 0.5, cy: 0.4 };
      let woke = 0;
      const move = (e) => { if (e.pointerType === "touch") return; woke = performance.now(); ptr.x = e.clientX / innerWidth; ptr.y = e.clientY / innerHeight; };

      const col = new T.Color(), pal = new Float32Array(9), want = new Float32Array(9);
      const aim = (list) => list.forEach((c, i) => { col.setStyle(c, T.LinearSRGBColorSpace); want.set([col.r, col.g, col.b], i * 3); });
      aim(PALETTES.hero); pal.set(want);
      const palette = () => {
        const mid = Y + innerHeight * 0.5; let name = "hero";
        for (const k in st) if (st[k].top <= mid) name = k;
        const s = at(name), P = PALETTES[name] || PALETTES.about;
        aim(Array.isArray(P[0]) ? P[Math.round(s.p * (P.length - 1))] : P);
      };

      const d = new T.Object3D(), t0 = performance.now(); let last = Y, vel = 0, clean = false, raf = 0, odd = false;
      const frame = () => {
        raf = requestAnimationFrame(frame);
        Y = scrollY; const now = performance.now(), t = (now - t0) / 1000;
        // Slow device: lower the 3D resolution in steps until it keeps up.
        if (ready && now - prev < 250) slow += (now - prev - slow) * 0.04;
        prev = now;
        if (slow > 21 && quality > 0.55 && now - woke > 160) { // changing it stops the picture for a moment, so not while scrolling
          quality -= 0.15; slow = 16; r.setPixelRatio(Math.min(devicePixelRatio, 1.5) * quality); }
        // Nothing is moving except the slow drift: half the frames look the same and free the graphics chip.
        if (Y !== last) woke = now;
        odd = !odd; if (odd && t > 2.2 && now - woke > 700) return;
        vel += ((Y - last) / innerHeight - vel) * 0.14; last = Y;
        ptr.cx += (ptr.x - ptr.cx) * 0.06; ptr.cy += (ptr.y - ptr.cy) * 0.06;
        const mx = ptr.cx - 0.5, my = ptr.cy - 0.5;
        palette();
        for (let i = 0; i < 9; i++) pal[i] += (want[i] - pal[i]) * 0.055;
        if (n++ % 2 === 0) back?.draw(t, ptr.cx, ptr.cy, pal);

        const hero = at("hero"), steps = at("steps"), sv = at("services"), wk = at("work");
        let live = false;
        const px = H / h, slide = (off) => off * view * px, grow = (off) => (lite.matches ? Math.max(0.001, smooth(0.32, 0.02, Math.abs(off))) : 1); // on phones objects grow in place: following the page always runs a frame late there

        // The logo appears once, as the opening shot.
        const m = mark.root; m.visible = false;
        if (hero && hero.off < 0.02) {
          m.visible = live = true;
          const intro = 1 - Math.pow(1 - clamp((t - 0.05) / 1.7), 4), z = hero.p;
          const s0 = wide ? Math.min(H / 8, W / 13.5) : Math.min(W / 6.8, H / (short ? 17 : 12.5)), zoom = 1 + Math.pow(z, 2.6) * 13;
          mark.explode((1 - intro) * 1.5);
          m.scale.setScalar(s0 * zoom);
          const settle = 1 - smooth(0, 0.55, z);
          m.position.set((wide ? W * 0.23 : 0) * settle + 0.22 * s0 * zoom * smooth(0.1, 0.8, z), (wide ? 0 : H * (short ? 0.235 : 0.17)) * settle, 0);
          m.rotation.set((0.1 + my * 0.5) * settle, (-0.42 + mx * 0.9 + Math.sin(t * 0.5) * 0.12) * settle + (1 - intro) * -2.4, smooth(0.1, 1, z) * 0.55);
          if (z > 0.985) m.visible = false;
        }

        if (project) {
          project.root.visible = !!steps && Math.abs(steps.off) < (lite.matches ? 0.32 : 1);
          if (project.root.visible) {
            live = true;
            const q = project.root;
            q.scale.setScalar((wide ? Math.min(H / 6.4, W / 10.8) : Math.min(W / 6.5, (room.steps.tall * px) / 3.9)) * grow(steps.off));
            q.position.set(wide ? W * 0.2 : 0, wide ? slide(steps.off) : H / 2 - room.steps.mid * px, 0);
            q.rotation.set(0.1 + my * 0.35, -0.34 + steps.p * 0.2 + mx * 0.6 + Math.sin(t * 0.5) * 0.06, 0);
            project.tick(steps.p * 4, t);
          }
        }

        services.forEach(({ holder, tick }, i) => {
          holder.visible = false;
          if (lite.matches || !sv || sv.off <= -1 || sv.off >= 1) return;
          const k = sv.p * (TOTAL - 1) - i, a = smooth(0.3, 0.7, Math.abs(k)) * Math.sign(k);
          if (Math.abs(a) > 0.995) return;
          holder.visible = live = true;
          holder.scale.setScalar(wide ? Math.min(H / 7.8, W / 13) : Math.min(W / 7.3, H / 11.5));
          holder.position.set(wide ? W * 0.21 : a * W * 1.15, (wide ? a * 1.15 * H : H * 0.17) + slide(sv.off), -Math.abs(a) * 3);
          holder.rotation.set(my * 0.35 - a * 1.1, mx * 0.8 + Math.sin(t * 0.4) * 0.12 + k * 0.7, a * 0.5);
          tick(t);
        });

        cards.forEach((c, i) => {
          c.visible = false;
          if (!wk || Math.abs(wk.off) >= (lite.matches ? 0.32 : 1)) return;
          const k = i - wk.p * (SHEETS - 1), hold = Math.sign(k) * (Math.floor(Math.abs(k)) + smooth(0.12, 0.88, Math.abs(k) % 1)), a = hold * 1.02, R = wide ? 9.5 : 5.2;
          if (Math.abs(k) > 1.6) return;
          c.visible = live = true;
          const s = wide ? Math.min((W * 0.52) / 6, (H * 0.6) / 3.75) : Math.min((W * 0.9) / 6, (room.work.tall * px) / 4);
          c.scale.setScalar(s * grow(wk.off));
          c.position.set(Math.sin(a) * R, (wide ? H * 0.06 + slide(wk.off) : H / 2 - room.work.mid * px) - hold * 0.5, Math.cos(a) * R - R);
          c.rotation.set(my * 0.22, a * 0.75 + mx * 0.35, -hold * 0.1 - mx * 0.04);
          c.userData.bend(0.022 + Math.min(0.09, Math.abs(vel) * 1.1));
          c.renderOrder = 10 - Math.round(Math.abs(k) * 4);
        });

        const quiet = !hero || hero.p < 0.12 || hero.off > 0.25; // only while flying through the logo
        dust.mesh.visible = !quiet;
        if (!quiet) {
          live = true;
          const fly = hero ? hero.p * 9 : 0, span = H * 2.1, sy = Y / innerHeight;
          dust.seeds.forEach(([x, y, z, s, o], i) => {
            const zz = -9 + ((z * 19 + fly) % 19), k = 0.4 + z * 0.7;
            d.position.set(x * W * 1.9, ((((y * span + sy * H * k + t * 0.06) % span) + span) % span) - span / 2, zz);
            d.rotation.set(t * 0.3 + o, t * 0.22 + o * 2, o); d.scale.setScalar(s * (small ? 0.7 : 1) * smooth(0.12, 0.4, hero.p) * (1 - smooth(0, 0.25, hero.off))); d.updateMatrix(); dust.mesh.setMatrixAt(i, d.matrix);
          });
          dust.mesh.instanceMatrix.needsUpdate = true;
        }
        if (live || !clean) r.render(scene, cam);
        if (live === clean) fg.current.style.visibility = live ? "" : "hidden"; // an empty layer still costs a phone time
        clean = !live;
      };

      size();
      const ro = new ResizeObserver(size); ro.observe(document.body); ro.observe(fg.current);
      addEventListener("pointermove", move, { passive: true });
      frame();
      // The other objects are made after the opening move, or as soon as someone scrolls.
      let begun = false; const begin = () => { if (begun || dead) return; begun = true; load().catch(() => {}); };
      const idle = setTimeout(begin, 2000); addEventListener("scroll", begin, { once: true, passive: true });
      stop = () => {
        clearTimeout(idle); lite.removeEventListener("change", turned); removeEventListener("scroll", begin); cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("pointermove", move);
        root.classList.remove("gl");
        scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
        env.dispose(); r.dispose();
      };
    })();
    return () => { dead = true; stop(); };
  }, []);

  return (
    <div aria-hidden="true">
      <canvas ref={bg} className="world-bg" />
      <canvas ref={fg} className="world-fg" />
      <div className="still" />
    </div>
  );
}
