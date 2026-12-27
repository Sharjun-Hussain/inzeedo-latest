import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const C = { blue: "#3412ff", violet: "#7d22f5", pink: "#f41fd8", rose: "#ff2f86", red: "#ff4a1f", amber: "#ffb000", white: "#f7f2ff", ink: "#150a2b" };

export const gloss = (color, o = {}) =>
  new T.MeshPhysicalMaterial({ color, roughness: 0.24, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08, ...o });

export const canvasTex = (w, h, f) => {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  f(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return t;
};

export const put = (g, geo, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
export const box = (g, w, h, d, mat, x, y, z, r = 0.12) =>
  put(g, new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w * 0.49, h * 0.49, d * 0.49)), mat, x, y, z);

export const roundedPlane = (w, h, r) => {
  const s = new T.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new T.ShapeGeometry(s, 8), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - x) / w, (p.getY(i) - y) / h);
  return g;
};
export const screen = (g, tex, w, h, x, y, z, r = 0.1) => put(g, roundedPlane(w, h, r), new T.MeshBasicMaterial({ map: tex }), x, y, z);

/* A product screenshot shown as an open window on a desktop computer. */
export const desktopTex = (shot, logo) => canvasTex(1600, 868, (c, w, h) => {
  c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#f1edf8"; c.fillRect(0, 0, w, 54); c.fillStyle = "#e6e0f2"; c.fillRect(0, h - 68, w, 68);
  c.drawImage(logo.image, 22, 12, 47, 30); c.fillStyle = "#2a1c44"; c.font = '500 24px "Host Grotesk Variable", Arial'; c.textBaseline = "middle"; c.fillText("CoDesk", 82, 28);
  c.strokeStyle = "#4a3c66"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(1454, 28); c.lineTo(1472, 28); c.rect(1504, 20, 16, 16); c.moveTo(1553, 20); c.lineTo(1569, 36); c.moveTo(1569, 20); c.lineTo(1553, 36); c.stroke();
  c.drawImage(shot.image, 0, 54, w, 746);
  ["#3412ff", "#7d22f5", "#f41fd8", "#ff4a1f", "#ffb000"].forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.roundRect(684 + i * 50, h - 50, 32, 32, 8); c.fill(); });
});

/* The Inzeedo mark, traced from the logo: four ribbons with exact linear gradients. */
export function buildMark() {
  const X = (x) => (x - 300) / 75, Y = (y) => (302 - y) / 75;
  const ramp = (stops) => canvasTex(256, 4, (g) => {
    const l = g.createLinearGradient(0, 0, 256, 0);
    stops.forEach(([o, c]) => l.addColorStop(o, c));
    g.fillStyle = l; g.fillRect(0, 0, 256, 4);
  });
  const root = new T.Group(), pieces = [];
  const add = (d, depth, f, stops, out) => {
    const s = new T.Shape();
    d.forEach(([c, ...n]) => {
      const q = n.map((v, k) => (k % 2 ? Y(v) : X(v)));
      if (c === "M") s.moveTo(...q); else if (c === "L") s.lineTo(...q); else s.quadraticCurveTo(...q);
    });
    s.closePath();
    const geo = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.05, bevelOffset: -0.05, bevelThickness: 0.07, bevelSegments: 6, curveSegments: 28 });
    const p = geo.attributes.position, uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) {
      uv[i * 2] = Math.min(0.995, Math.max(0.005, f(p.getX(i) * 75 + 300, 302 - p.getY(i) * 75)));
      uv[i * 2 + 1] = 0.5;
    }
    geo.setAttribute("uv", new T.BufferAttribute(uv, 2));
    const map = ramp(stops);
    const mesh = new T.Mesh(geo, gloss("#ffffff", { map, emissiveMap: map, emissive: "#ffffff", emissiveIntensity: 0.22 }));
    root.add(mesh);
    pieces.push({ mesh, out: new T.Vector3(...out) });
  };
  add([["M", 97, 343], ["L", 97, 238], ["Q", 97, 208, 122, 193], ["L", 272, 98], ["Q", 300, 82, 330, 98], ["L", 428, 155], ["L", 424, 164], ["Q", 410, 163, 395, 172]],
    0.95, (x) => (x - 97) / 348, [[0, "#3108ff"], [0.4, "#7d1cf5"], [0.68, "#e543f2"], [1, "#f71be8"]], [-1.2, 1.3, 1.4]);
  add([["M", 302, 228], ["L", 395, 172], ["Q", 420, 158, 445, 165], ["L", 486, 191], ["L", 360, 264]],
    0.6, (x) => (x - 302) / 184, [[0, "#1f0052"], [0.5, "#4d0098"], [1, "#9c06e2"]], [0.9, 1.7, -1.6]);
  add([["M", 486, 191], ["Q", 504, 206, 504, 235], ["L", 504, 372], ["Q", 504, 396, 480, 412], ["L", 462, 424], ["Q", 440, 434, 415, 420], ["L", 342, 376], ["L", 342, 295], ["Q", 342, 274, 360, 264]],
    0.95, (x, y) => (y - 190) / 235, [[0, "#ffc400"], [0.4, "#ff8a00"], [0.76, "#ff4a1a"], [1, "#d0142a"]], [1.9, -0.2, 0.9]);
  add([["M", 443, 436], ["L", 328, 505], ["Q", 300, 522, 270, 505], ["L", 114, 410], ["Q", 86, 388, 112, 368], ["L", 190, 318], ["Q", 218, 303, 245, 318], ["L", 342, 376], ["L", 415, 420], ["Q", 427, 427, 438, 427]],
    0.95, (x) => (x - 100) / 362, [[0, "#3108ff"], [0.3, "#a000e8"], [0.56, "#fa00b0"], [1, "#ff2f86"]], [-0.8, -1.7, 0.5]);
  /** k: 0 assembled, 1 scattered; a number or one value per ribbon */
  const explode = (k) => pieces.forEach((p, i) => {
    const v = Array.isArray(k) ? k[i] : k;
    p.mesh.position.set(p.out.x * v * 1.7, p.out.y * v * 1.7, -0.475 + p.out.z * v * 1.7);
    p.mesh.rotation.set(v * (i % 2 ? 1.1 : -0.9), v * 0.8, v * (i % 2 ? 0.7 : -0.6));
  });
  return { root, explode };
}

/* One glossy object per service. Each returns { root, tick }. All are about 4.6 units tall. */
export const SERVICE_BUILDERS = {
  software() {
    const g = new T.Group(), board = new T.Group(), blocks = [];
    g.add(board);
    box(board, 4.6, 0.34, 4.6, gloss(C.white), 0, -0.9, 0, 0.16);
    box(board, 4.2, 0.2, 4.2, gloss(C.ink), 0, -0.68, 0, 0.1);
    [[-1.3, -1.3, 1.3, 1.3, 1.5, C.violet], [0.55, -1.3, 2, 1.3, 0.5, C.white], [-1.3, 0.55, 1.3, 2, 0.6, C.pink], [0.05, 0.15, 0.95, 1.1, 2.3, C.amber], [1.25, 0.15, 0.95, 1.1, 1.2, C.red], [0.65, 1.35, 2.1, 0.75, 0.42, C.blue]]
      .forEach(([x, z, w, d, h, c], i) => blocks.push({ m: box(board, w, h, d, gloss(c), x, -0.56 + h / 2, z, 0.14), y: -0.56 + h / 2, i }));
    board.rotation.set(0.62, 0.72, 0);
    return { root: g, tick: (t) => blocks.forEach((b) => { b.m.position.y = b.y + 0.02 + Math.max(0, Math.sin(t * 1.1 + b.i * 1.05)) * 0.42; }) };
  },
  web(tex) {
    const g = new T.Group();
    const win = (map, x, y, z, c) => {
      const w = new T.Group(); w.position.set(x, y, z); g.add(w);
      box(w, 5, 3.5, 0.26, gloss(c), 0, 0, 0, 0.13);
      ["#ff4a1f", "#ffb000", "#f7f2ff"].forEach((k, i) => put(w, new T.SphereGeometry(0.075, 16, 16), gloss(k), -2.22 + i * 0.24, 1.52, 0.14));
      screen(w, map, 4.7, 2.94, 0, -0.17, 0.145, 0.08);
      return w;
    };
    const b = win(tex.ivtc, 0.75, 0.85, -1.3, C.violet), f = win(tex.wedhub, -0.35, -0.4, 0.3, C.pink);
    const s = new T.Shape([[0, 0], [0, -1.25], [0.32, -0.95], [0.55, -1.45], [0.78, -1.34], [0.56, -0.86], [0.98, -0.84]].map(([x, y]) => new T.Vector2(x, y)));
    const cur = put(g, new T.ExtrudeGeometry(s, { depth: 0.22, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4 }), gloss(C.amber), 1.2, -0.7, 1.1);
    g.rotation.set(0.05, -0.38, 0.03);
    return { root: g, tick: (t) => { b.position.y = 0.85 + Math.sin(t * 0.8) * 0.1; f.position.y = -0.4 + Math.sin(t * 0.8 + 1.4) * 0.1; cur.position.set(1.1 + Math.sin(t * 0.7) * 0.5, -0.7 + Math.cos(t * 0.9) * 0.3, 1.1); } };
  },
  shop(tex) {
    const g = new T.Group();
    const bag = new T.Group(); g.add(bag);
    box(bag, 2.9, 3.1, 1.35, gloss(C.rose), 0, -0.5, 0, 0.16);
    [-0.4, 0.4].forEach((z) => put(bag, new T.TorusGeometry(0.72, 0.085, 16, 48, Math.PI), gloss(C.white), 0, 1.02, z));
    const done = canvasTex(256, 256, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 256, 256); c.strokeStyle = C.rose; c.lineWidth = 26; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(74, 134); c.lineTo(112, 172); c.lineTo(184, 92); c.stroke(); });
    put(bag, new T.CircleGeometry(0.62, 48), new T.MeshBasicMaterial({ map: done }), 0, -0.5, 0.69);
    const parcel = (s, x, y, z, c, tape) => { const p = new T.Group(); p.position.set(x, y, z); g.add(p); box(p, s, s, s, gloss(c), 0, 0, 0, 0.1); box(p, s * 0.22, s * 1.012, s * 1.012, gloss(tape), 0, 0, 0, 0.02); return p; };
    const items = [parcel(1.15, -2.15, -1.25, 0.9, C.amber, C.white), parcel(0.85, 2.1, 0.9, -0.2, C.violet, C.amber), parcel(0.62, -1.95, 1.15, -0.5, C.blue, C.white)];
    const coin = put(g, new T.CylinderGeometry(0.55, 0.55, 0.16, 48), gloss(C.amber, { metalness: 0.45 }), 1.95, -1.35, 0.9);
    coin.rotation.x = Math.PI / 2;
    bag.rotation.y = -0.42;
    return { root: g, tick: (t) => { items.forEach((p, i) => { p.rotation.set(t * 0.25 + i, t * 0.32 + i, 0); p.position.y = [-1.25, 0.9, 1.15][i] + Math.sin(t + i * 2) * 0.16; }); coin.rotation.z = t * 1.1; coin.position.y = -1.35 + Math.sin(t * 1.2) * 0.12; bag.rotation.y = -0.42 + Math.sin(t * 0.6) * 0.14; } };
  },
  mobile(tex) {
    const g = new T.Group();
    const phone = (map, c, x, y, z, ry, rz) => {
      const p = new T.Group(); p.position.set(x, y, z); p.rotation.set(0, ry, rz); g.add(p);
      box(p, 2.24, 4.6, 0.3, gloss(c), 0, 0, 0, 0.15);
      const back = roundedPlane(2.12, 4.48, 0.3); put(p, back, new T.MeshBasicMaterial({ color: "#07030f" }), 0, 0, 0.152);
      screen(p, map, 2.02, 4.37, 0, 0, 0.158, 0.26);
      box(p, 0.5, 0.13, 0.02, new T.MeshBasicMaterial({ color: "#07030f" }), 0, 2.02, 0.165, 0.06);
      return p;
    };
    const a = phone(tex.jannahPhone, C.amber, 1.05, 0.2, -0.7, -0.5, -0.13), b = phone(tex.wedhubPhone, C.violet, -0.85, -0.1, 0.5, 0.34, 0.08);
    return { root: g, tick: (t) => { a.position.y = 0.2 + Math.sin(t * 0.9) * 0.13; b.position.y = -0.1 + Math.sin(t * 0.9 + 2) * 0.13; } };
  },
  /* A desk with a real computer (accounts) and a till (billing). To change what the
     computer shows, change SRC.desktop in components/World.jsx. */
  erp(tex) {
    const g = new T.Group();
    const alu = gloss("#cfccda", { metalness: 0.85, roughness: 0.32, clearcoat: 0.2 }), black = gloss("#08070c", { roughness: 0.16 }), dark = gloss("#1b1724", { roughness: 0.4 });
    box(g, 6, 0.14, 2.9, gloss("#2a1a52", { roughness: 0.35 }), 0, -1.82, 0.2, 0.07);

    const mon = new T.Group(); mon.position.set(-0.45, 0.66, -0.35); g.add(mon);
    box(mon, 4.5, 2.52, 0.09, alu, 0, 0, -0.03, 0.045);
    box(mon, 4.44, 2.46, 0.07, black, 0, 0, 0.02, 0.035);
    screen(mon, desktopTex(tex.desktop, tex.codesk), 4.3, 4.3 * (868 / 1600), 0, 0, 0.058, 0.03);
    const neck = box(g, 0.74, 1.7, 0.07, alu, -0.45, -0.98, -0.62, 0.035); neck.rotation.x = -0.16;
    box(g, 1.5, 0.05, 1.05, alu, -0.45, -1.72, -0.45, 0.025);

    box(g, 2.25, 0.07, 0.78, alu, -0.75, -1.71, 0.85, 0.035);
    const keys = new T.InstancedMesh(new RoundedBoxGeometry(0.125, 0.05, 0.12, 2, 0.02), dark, 57), k = new T.Object3D();
    for (let i = 0; i < 56; i++) { k.position.set(-0.75 - 1.02 + (i % 14) * 0.157, -1.66, 0.6 + Math.floor(i / 14) * 0.148); k.updateMatrix(); keys.setMatrixAt(i, k.matrix); }
    k.position.set(-0.75, -1.66, 1.19); k.scale.set(6, 1, 0.8); k.updateMatrix(); keys.setMatrixAt(56, k.matrix);
    g.add(keys);
    const mouse = put(g, new T.SphereGeometry(0.2, 32, 20), gloss("#ece9f4"), 0.72, -1.71, 0.95); mouse.scale.set(0.78, 0.55, 1.2);

    const till = new T.Group(); till.position.set(1.95, -0.98, 0.72); till.rotation.y = -0.3; g.add(till);
    const head = new T.Group(); head.rotation.x = -0.24; head.position.y = 0.16; till.add(head);
    box(head, 1.86, 1.1, 0.12, black, 0, 0, 0, 0.05);
    screen(head, desktopTex(tex.pos, tex.codesk), 1.74, 1.74 * (868 / 1600), 0, 0, 0.064, 0.02);
    box(till, 0.4, 0.5, 0.16, dark, 0, -0.5, -0.12, 0.06);
    box(till, 1.05, 0.09, 0.8, dark, 0, -0.72, 0, 0.04);

    box(g, 0.78, 0.5, 0.74, dark, -2.4, -1.5, 0.75, 0.09);
    box(g, 0.56, 0.03, 0.08, black, -2.4, -1.25, 0.72, 0.01);
    const paper = canvasTex(256, 460, (c, w, h) => {
      c.fillStyle = "#fffdf8"; c.fillRect(0, 0, w, h); c.fillStyle = "#1a0f2e"; c.textAlign = "center";
      c.font = "700 32px Arial"; c.fillText("Kumar Stores", w / 2, 52);
      c.font = "24px Arial";
      [["Chicken Burger", "1,000"], ["Almonds 1kg", "16,500"], ["Anchor 1", "233"], ["KitKat", "250"]].forEach(([n, v], i) => { c.textAlign = "left"; c.fillText(n, 16, 112 + i * 42); c.textAlign = "right"; c.fillText(v, w - 16, 112 + i * 42); });
      c.fillRect(16, 266, w - 32, 3); c.font = "700 30px Arial"; c.textAlign = "left"; c.fillText("Total", 16, 312); c.textAlign = "right"; c.fillText("17,983", w - 16, 312);
      for (let x = 26, i = 0; x < 228; i++) { const b = 3 + ((i * 7) % 6); c.fillRect(x, 350, b, 66); x += b + 3 + ((i * 5) % 5); }
    });
    const geo = new T.PlaneGeometry(0.52, 0.94, 1, 18), base = geo.attributes.position.clone();
    put(g, geo, new T.MeshBasicMaterial({ map: paper, side: T.DoubleSide }), -2.4, -0.78, 0.72);
    g.rotation.set(0.16, -0.3, 0); g.position.y = 0.25;
    return { root: g, tick: (t) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = base.getY(i) + 0.47; p.setZ(i, -y * y * (0.24 + Math.sin(t * 1.3) * 0.05)); } p.needsUpdate = true; } };
  },
  /* The ERP in the middle, the outside services around it, orders moving between them. */
  connect(tex) {
    const g = new T.Group(), hub = new T.Group(); g.add(hub);
    const label = (t, bg, fg) => canvasTex(512, 232, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = '600 84px "Host Grotesk Variable", Arial'; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, w / 2, h / 2 + 4); });
    box(hub, 1.95, 1.95, 0.4, gloss(C.white), 0, 0, 0, 0.18);
    const face = canvasTex(512, 512, (c, w) => { c.fillStyle = "#f7f2ff"; c.fillRect(0, 0, w, w); c.drawImage(tex.codesk.image, 96, 82, 320, 203); c.fillStyle = "#150a2b"; c.textAlign = "center"; c.font = '600 76px "Host Grotesk Variable", Arial'; c.fillText("Your ERP", w / 2, 402); });
    screen(hub, face, 1.8, 1.8, 0, 0, 0.206, 0.14);
    const nodes = [["Shopify", -1.95, 1.75, "#1f8a4c"], ["Daraz", 1.95, 1.75, "#f0601c"], ["PayHere", -2.35, 0, "#2447d8"], ["WhatsApp", 2.35, 0, "#128c5e"], ["WebXPay", -1.95, -1.75, "#8a1fd0"], ["SMS", 1.95, -1.75, "#d81f7c"]].map(([t, x, y, c], i) => {
      const n = new T.Group(); n.position.set(x, y, 0.15); g.add(n);
      box(n, 1.75, 0.8, 0.3, gloss(c), 0, 0, 0, 0.14);
      screen(n, label(t, c, "#ffffff"), 1.62, 0.7, 0, 0, 0.156, 0.1);
      const v = new T.Vector3(x, y, 0);
      put(g, new T.TubeGeometry(new T.LineCurve3(new T.Vector3(), v), 1, 0.045, 8), gloss("#b9a8e6"));
      return { n, v, y, i, d: put(g, new T.SphereGeometry(0.12, 20, 16), new T.MeshBasicMaterial({ color: "#ffd257" })) };
    });
    g.rotation.set(-0.08, 0.16, 0);
    return { root: g, tick: (t) => {
      hub.rotation.y = Math.sin(t * 0.7) * 0.16;
      nodes.forEach(({ n, v, y, d, i }) => { n.position.y = y + Math.sin(t * 0.9 + i * 1.3) * 0.05; const q = (t * 0.32 + i * 0.29) % 1; d.position.copy(v).multiplyScalar(0.5 + (i % 2 ? q : 1 - q) * 0.4); d.position.z = 0; });
    } };
  },
};

/* How a project comes together: talk, wireframe, blocks, live software, support.
   tick(f, t): f runs from 0 (first step) to 4 (last step). */
export function buildProject(tex) {
  const root = new T.Group(), ease = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
  const bubble = (w, h, color, flip) => {
    const g = new T.Group(), s = new T.Shape(), x = w / 2, y = h / 2, r = 0.34, d = flip ? -1 : 1;
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
    const o = { depth: 0.3, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 5, curveSegments: 14 }, m = gloss(color);
    const tail = new T.Shape([[d * (x - 0.75), -y + 0.1], [d * (x - 0.2), -y + 0.1], [d * (x - 0.12), -y - 0.42]].map(([p, q]) => new T.Vector2(p, q)));
    put(g, new T.ExtrudeGeometry(s, o), m, 0, 0, -0.15); put(g, new T.ExtrudeGeometry(tail, { ...o, depth: 0.24, bevelSize: 0.04 }), m, 0, 0, -0.12);
    const dots = [-1, 0, 1].map((k) => put(g, new T.SphereGeometry(0.13, 24, 18), gloss(C.white), k * 0.45, 0, 0.26));
    root.add(g);
    return { g, dots };
  };
  const ask = bubble(2.9, 1.5, C.violet, true), reply = bubble(2.3, 1.2, C.amber, false);

  const win = new T.Group(); root.add(win);
  const W = 4.7, H = W * (868 / 1600);
  box(win, W + 0.24, H + 0.24, 0.2, gloss("#3a1c8c"), 0, 0, -0.12, 0.1);
  put(win, roundedPlane(W, H, 0.06), new T.MeshBasicMaterial({ color: "#150a33" }), 0, 0, -0.012);
  const outline = (w, h) => {
    const s = new T.Shape(), hole = new T.Path(), k = 0.028;
    s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2, h / 2); s.lineTo(-w / 2, h / 2); s.closePath();
    hole.moveTo(-w / 2 + k, -h / 2 + k); hole.lineTo(-w / 2 + k, h / 2 - k); hole.lineTo(w / 2 - k, h / 2 - k); hole.lineTo(w / 2 - k, -h / 2 + k); hole.closePath();
    s.holes.push(hole);
    return new T.ShapeGeometry(s);
  };
  const ink = new T.MeshBasicMaterial({ color: "#cdbcff" });
  const parts = [[-1.93, 0, 0.62, 2.3, C.blue], [0.36, 0.95, 3.66, 0.4, C.white], [-0.91, 0.28, 1.12, 0.7, C.pink], [0.36, 0.28, 1.12, 0.7, C.amber], [1.63, 0.28, 1.12, 0.7, C.violet], [-0.275, -0.68, 2.39, 0.92, C.rose], [1.63, -0.68, 1.12, 0.92, C.red]].map(([x, y, w, h, c], i) => ({
    x, y, i, line: put(win, outline(w, h), ink, x, y, 0.01), block: box(win, w, h, 0.24, gloss(c), x, y, 0.13, 0.08),
  }));
  const live = screen(win, desktopTex(tex.customers, tex.codesk), W, H, 0, 0, 0.03, 0.06);
  live.material.transparent = true;

  return { root, tick(f, t) {
    const talk = 1 - ease(0.3, 0.7, f), help = ease(3.3, 3.8, f), run = ease(2.35, 2.85, f), open = ease(0.4, 0.85, f);
    ask.g.visible = talk > 0.01; ask.g.scale.setScalar(talk); ask.g.position.set(-0.75, 0.95 + Math.sin(t * 1.1) * 0.08, 0.2); ask.g.rotation.set(0, 0.25, 0.05);
    reply.g.visible = talk + help > 0.01; reply.g.scale.setScalar(Math.max(talk, help * 0.72));
    reply.g.position.set(1.05 + help * 0.75, -0.95 - help * 0.35 + Math.sin(t * 1.1 + 2) * 0.08, 0.4 + help * 0.75); reply.g.rotation.set(0, -0.2, -0.04);
    [ask, reply].forEach((b, k) => b.dots.forEach((d, i) => { d.position.y = Math.max(0, Math.sin(t * 4 - i * 0.7 - k * 2)) * 0.13; }));
    win.visible = open > 0.01; win.scale.setScalar(0.6 + open * 0.4); win.position.z = (1 - open) * -4;
    parts.forEach(({ x, y, i, line, block }) => {
      const l = ease(0.55 + i * 0.05, 0.75 + i * 0.05, f), k = ease(1.2 + i * 0.07, 1.55 + i * 0.07, f), away = 1 - k;
      line.visible = l > 0.01 && k < 0.9; line.scale.set(l, l, 1);
      block.visible = k > 0.01 && run < 0.99;
      block.position.set(x + away * (x * 0.9), y + away * (y * 1.4 + 0.5), 0.13 + away * 3.2); block.rotation.set(away * 0.9, away * -1.1, 0);
      block.scale.set(1, 1, Math.max(0.02, (1 - run) * Math.min(1, k * 1.5)));
    });
    live.visible = run > 0.01; live.material.opacity = run; live.position.z = 0.03 + (1 - run) * 0.3;
  } };
}

/* A client's website on a sheet that bends with scroll speed. */
export function buildCard(map) {
  const w = 6, h = 3.75, g = new T.PlaneGeometry(w, h, 40, 1), p = g.attributes.position;
  const alphaMap = canvasTex(512, 320, (c, W, H) => { c.fillStyle = "#000"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.beginPath(); c.roundRect(1, 1, W - 2, H - 2, 20); c.fill(); });
  alphaMap.colorSpace = T.NoColorSpace;
  const m = new T.Mesh(g, new T.MeshBasicMaterial({ map, alphaMap, transparent: true, side: T.DoubleSide }));
  m.userData.bend = (k) => { for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, x * x * k); } p.needsUpdate = true; };
  return m;
}

export function buildDust(n) {
  const m = new T.InstancedMesh(new T.CylinderGeometry(0.13, 0.13, 0.07, 6).rotateX(Math.PI / 2), gloss("#ffffff", { flatShading: true }), n);
  const cols = [C.violet, C.pink, C.amber, C.blue, C.rose], c = new T.Color();
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const seeds = Array.from({ length: n }, (_, i) => { m.setColorAt(i, c.set(cols[i % cols.length])); return [rnd() - 0.5, rnd(), rnd(), 0.35 + rnd() * rnd() * 1.5, rnd() * 6]; });
  m.frustumCulled = false;
  return { mesh: m, seeds };
}

/* Coloured studio lights: these make the reflections on every glossy surface. */
export function studio(renderer) {
  const s = new T.Scene(); s.background = new T.Color("#0b0418");
  const l = (c, k, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  l("#ffffff", 5, 7, 2.2, 0, 7, 3); l("#ffffff", 3.4, 1.4, 7, -6, 1.5, 5); l("#9a5cff", 4, 4, 7, -8, 0, -2);
  l("#ff5fc8", 3.6, 4, 7, 8, 0, -1); l("#ffb066", 3, 9, 3, 0, -7, 2); l("#ffffff", 1.1, 9, 6, 0, 0, 10);
  const pm = new T.PMREMGenerator(renderer), rt = pm.fromScene(s, 0.02);
  pm.dispose(); s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return rt;
}
