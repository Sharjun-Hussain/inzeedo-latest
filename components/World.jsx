"use client";
import { useEffect, useRef } from "react";
import { PALETTES } from "@/lib/world/palettes";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const SRC = { desktop: "/app/profit.webp", pos: "/app/pos.webp", codesk: "/brand/codesk.webp", ivtc: "/work/ivtc.webp", wedhub: "/work/wedhub.webp", jannah: "/work/jannah.webp", wedhubPhone: "/work/wedhub-phone.webp", jannahPhone: "/work/jannah-phone.webp", customers: "/app/customers.webp" };

/* One 3D scene behind the whole page. Each section with data-stage drives its own part of it.
   Without WebGL, or with reduced motion, the page stays a normal static layout. */
export default function World() {
  const bg = useRef(null), fg = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dead = false, stop = () => {};
    (async () => {
      const [T, O, { createBackdrop }] = await Promise.all([import("three"), import("@/lib/world/objects"), import("@/lib/world/backdrop")]);
      if (dead) return;
      let r;
      try { r = new T.WebGLRenderer({ canvas: fg.current, antialias: true, alpha: true, powerPreference: "high-performance" }); } catch { return; }
      const back = createBackdrop(bg.current);
      const small = innerWidth < 900;
      const root = document.documentElement;
      root.classList.add("gl");

      const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 60);
      cam.position.z = 16;
      const env = O.studio(r);
      scene.environment = env.texture; scene.environmentIntensity = 0.95;
      const key = new T.DirectionalLight("#ffffff", 1.5); key.position.set(-4, 7, 9); scene.add(key);

      const mark = O.buildMark(); scene.add(mark.root);
      const dust = O.buildDust(small ? 34 : 80); scene.add(dust.mesh);

      // Textures and service objects wait until the first screen is running.
      const tex = {}, loader = new T.TextureLoader();
      let project = null, services = [], cards = [], ready = false;
      const load = async () => {
        await document.fonts.ready;
        await Promise.all(Object.entries(SRC).map(async ([k, u]) => { const t = await loader.loadAsync(u); t.colorSpace = T.SRGBColorSpace; t.anisotropy = small ? 4 : 8; tex[k] = t; }));
        for (const id of ["software", "web", "shop", "mobile", "erp", "connect"]) {
          if (dead) return;
          const s = O.SERVICE_BUILDERS[id](tex), holder = new T.Group();
          holder.add(s.root); holder.visible = false; scene.add(holder);
          services.push({ holder, tick: s.tick });
          await new Promise((k) => setTimeout(k, 30));
        }
        project = O.buildProject(tex); project.root.visible = false; scene.add(project.root);
        cards = ["jannah", "ivtc", "wedhub"].map((k) => { const m = O.buildCard(tex[k]); m.visible = false; scene.add(m); return m; });
        // Compile and upload now so nothing stutters mid-scroll.
        const all = [...services.map((s) => s.holder), ...cards, project.root];
        all.forEach((o) => { o.visible = true; });
        await r.compileAsync(scene, cam).catch(() => {});
        Object.values(tex).forEach((t) => r.initTexture(t));
        all.forEach((o) => { o.visible = false; });
        ready = true;
      };

      let quality = 1, slow = 0, prev = 0, n = 0;
      let W = 1, H = 1, w = 0, h = 0, wide = true, short = false, st = {};
      const measure = () => {
        st = {};
        document.querySelectorAll("[data-stage]").forEach((e) => { const b = e.getBoundingClientRect(); st[e.dataset.stage] = { top: b.top + scrollY, h: b.height }; });
      };
      const size = () => {
        const nw = fg.current.clientWidth, nh = fg.current.clientHeight;
        if (nw !== w || nh !== h) {
          w = nw; h = nh; wide = w > h * 0.95; short = !wide && h < 700;
          r.setPixelRatio(Math.min(devicePixelRatio, 1.6) * quality); r.setSize(w, h, false);
          cam.aspect = w / h; cam.updateProjectionMatrix();
          H = 2 * Math.tan(Math.PI / 12) * 16; W = H * cam.aspect;
          back?.size(w, h);
        }
        measure();
      };
      // p: progress while pinned. off: how far (in screens) the section is from being pinned.
      const at = (n) => {
        const s = st[n]; if (!s) return null;
        const run = Math.max(1, s.h - innerHeight), y = scrollY - s.top;
        return { p: clamp(y / run), off: y < 0 ? y / innerHeight : Math.max(0, (y - run) / innerHeight), run: y / run };
      };
      const ptr = { x: 0.5, y: 0.4, cx: 0.5, cy: 0.4 };
      const move = (e) => { ptr.x = e.clientX / innerWidth; ptr.y = e.clientY / innerHeight; };

      const col = new T.Color(), pal = new Float32Array(9), want = new Float32Array(9);
      const aim = (list) => list.forEach((c, i) => { col.setStyle(c, T.LinearSRGBColorSpace); want.set([col.r, col.g, col.b], i * 3); });
      aim(PALETTES.hero); pal.set(want);
      const palette = () => {
        const mid = scrollY + innerHeight * 0.5; let name = "hero";
        for (const k in st) if (st[k].top <= mid) name = k;
        const s = at(name), P = PALETTES[name] || PALETTES.about;
        aim(Array.isArray(P[0]) ? P[Math.round(s.p * (P.length - 1))] : P);
      };

      const d = new T.Object3D(), t0 = performance.now(); let last = scrollY, vel = 0, clean = false, raf = 0;
      const frame = () => {
        raf = requestAnimationFrame(frame);
        const now = performance.now(), t = (now - t0) / 1000;
        // Slow device: lower the 3D resolution in steps until it keeps up.
        if (ready && now - prev < 250) slow += (now - prev - slow) * 0.04;
        prev = now;
        if (slow > 24 && quality > 0.7) { quality -= 0.17; slow = 16; r.setPixelRatio(Math.min(devicePixelRatio, 1.6) * quality); }
        vel += ((scrollY - last) / innerHeight - vel) * 0.14; last = scrollY;
        ptr.cx += (ptr.x - ptr.cx) * 0.06; ptr.cy += (ptr.y - ptr.cy) * 0.06;
        const mx = ptr.cx - 0.5, my = ptr.cy - 0.5;
        palette();
        for (let i = 0; i < 9; i++) pal[i] += (want[i] - pal[i]) * 0.055;
        if (!small || n++ % 2 === 0) back?.draw(t, ptr.cx, ptr.cy, pal);

        const hero = at("hero"), steps = at("steps"), sv = at("services"), wk = at("work");
        let live = false;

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
          project.root.visible = !!steps && steps.off > -1 && steps.off < 1;
          if (project.root.visible) {
            live = true;
            const q = project.root;
            q.scale.setScalar(wide ? Math.min(H / 6.4, W / 10.8) : Math.min(W / 5.7, H / (short ? 13 : 11.5)));
            q.position.set(wide ? W * 0.2 : 0, (wide ? 0 : H * (short ? 0.2 : 0.17)) + steps.off * H, 0);
            q.rotation.set(0.1 + my * 0.35, -0.34 + steps.p * 0.2 + mx * 0.6 + Math.sin(t * 0.5) * 0.06, 0);
            project.tick(steps.p * 4, t);
          }
        }

        services.forEach(({ holder, tick }, i) => {
          holder.visible = false;
          if (!ready || !sv || sv.off <= -1 || sv.off >= 1) return;
          const k = sv.p * (services.length - 1) - i, a = smooth(0.3, 0.7, Math.abs(k)) * Math.sign(k);
          if (Math.abs(a) > 0.995) return;
          holder.visible = live = true;
          holder.scale.setScalar(wide ? Math.min(H / 7.8, W / 13) : Math.min(W / (i > 3 ? 7.3 : 5.9), H / (short ? 13 : 11.5)));
          holder.position.set(wide ? W * 0.21 : a * W * 1.15, (wide ? a * 1.15 * H : H * (short ? 0.19 : 0.17)) + sv.off * H, -Math.abs(a) * 3);
          holder.rotation.set(my * 0.35 - a * 1.1, mx * 0.8 + Math.sin(t * 0.4) * 0.12 + k * 0.7, a * 0.5);
          tick(t);
        });

        cards.forEach((c, i) => {
          c.visible = false;
          if (!ready || !wk || wk.off <= -1 || wk.off >= 1) return;
          const k = i - wk.p * (cards.length - 1), hold = Math.sign(k) * (Math.floor(Math.abs(k)) + smooth(0.12, 0.88, Math.abs(k) % 1)), a = hold * 1.02, R = wide ? 9.5 : 5.2;
          if (Math.abs(k) > 1.6) return;
          c.visible = live = true;
          const s = wide ? Math.min((W * 0.52) / 6, (H * 0.6) / 3.75) : (W * (short ? 0.78 : 0.9)) / 6;
          c.scale.setScalar(s);
          c.position.set(Math.sin(a) * R, (wide ? H * 0.06 : H * (short ? 0.2 : 0.12)) + wk.off * H - hold * 0.5, Math.cos(a) * R - R);
          c.rotation.set(my * 0.22, a * 0.75 + mx * 0.35, -hold * 0.1 - mx * 0.04);
          c.userData.bend(0.022 + Math.min(0.09, Math.abs(vel) * 1.1));
          c.renderOrder = 10 - Math.round(Math.abs(k) * 4);
        });

        const quiet = !hero || hero.p < 0.12 || hero.off > 0.25; // only while flying through the logo
        dust.mesh.visible = !quiet;
        if (!quiet) {
          live = true;
          const fly = hero ? hero.p * 9 : 0, span = H * 2.1, sy = scrollY / innerHeight;
          dust.seeds.forEach(([x, y, z, s, o], i) => {
            const zz = -9 + ((z * 19 + fly) % 19), k = 0.4 + z * 0.7;
            d.position.set(x * W * 1.9, ((((y * span + sy * H * k + t * 0.06) % span) + span) % span) - span / 2, zz);
            d.rotation.set(t * 0.3 + o, t * 0.22 + o * 2, o); d.scale.setScalar(s * (small ? 0.7 : 1) * smooth(0.12, 0.4, hero.p) * (1 - smooth(0, 0.25, hero.off))); d.updateMatrix(); dust.mesh.setMatrixAt(i, d.matrix);
          });
          dust.mesh.instanceMatrix.needsUpdate = true;
        }
        if (live || !clean) r.render(scene, cam);
        clean = !live;
      };

      size();
      const ro = new ResizeObserver(size); ro.observe(document.body); ro.observe(fg.current);
      addEventListener("pointermove", move, { passive: true });
      frame();
      dispatchEvent(new Event("world"));
      const idle = setTimeout(() => load().catch(() => {}), 900);
      stop = () => {
        clearTimeout(idle); cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("pointermove", move);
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
      <div className="grain" />
    </div>
  );
}
