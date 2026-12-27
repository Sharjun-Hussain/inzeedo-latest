import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { C, gloss, canvasTex, put, box, roundedPlane, screen, desktopTex } from "./objects";

const FONT = '"Host Grotesk Variable", Arial';
const alu = () => gloss("#cfccda", { metalness: 0.85, roughness: 0.32, clearcoat: 0.2 });
const black = () => gloss("#08070c", { roughness: 0.16 });
const flat = (o) => new T.MeshBasicMaterial(o);
const smooth = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };

const receiptTex = () => canvasTex(300, 620, (c, w, h) => {
  c.fillStyle = "#fffdf8"; c.fillRect(0, 0, w, h); c.fillStyle = "#1a0f2e"; c.textAlign = "center";
  c.font = "700 36px Arial"; c.fillText("Kumar Stores", w / 2, 62); c.font = "25px Arial"; c.fillText("Main Street", w / 2, 98);
  [["Chicken Burger", "1,000"], ["Almonds 1kg", "16,500"], ["Anchor 1", "233"], ["KitKat", "250"]].forEach(([n, v], i) => { c.textAlign = "left"; c.fillText(n, 18, 164 + i * 48); c.textAlign = "right"; c.fillText(v, w - 18, 164 + i * 48); });
  c.fillRect(18, 340, w - 36, 3); c.font = "700 34px Arial"; c.textAlign = "left"; c.fillText("Total", 18, 394); c.textAlign = "right"; c.fillText("17,983", w - 18, 394);
  for (let x = 30, i = 0; x < 268; i++) { const b = 3 + ((i * 7) % 6); c.fillRect(x, 450, b, 96); x += b + 3 + ((i * 5) % 5); }
});

/* One object for the top of each page. Same contract as SERVICE_BUILDERS: { root, tick }. */
export const PAGE_BUILDERS = {
  /* A shop counter: till, scanner, and a printer that keeps printing. */
  till(tex) {
    const g = new T.Group(), dark = gloss("#1b1724", { roughness: 0.4 });
    box(g, 6, 0.16, 3, gloss("#2a1a52", { roughness: 0.35 }), 0, -2.06, 0.1, 0.08);
    box(g, 3.3, 0.55, 2.1, dark, -0.45, -1.7, -0.1, 0.08); box(g, 0.7, 0.07, 0.04, alu(), -0.45, -1.68, 0.97, 0.02);
    const head = new T.Group(); head.position.set(-0.45, 0.42, 0); head.rotation.x = -0.2; g.add(head);
    box(head, 4.3, 2.52, 0.2, black(), 0, 0, 0, 0.09);
    screen(head, desktopTex(tex.pos, tex.codesk), 4.06, 4.06 * (868 / 1600), 0, 0, 0.106, 0.04);
    box(g, 0.8, 1.1, 0.28, alu(), -0.45, -0.95, -0.35, 0.08);
    const pr = new T.Group(); pr.position.set(2.2, -1.5, 0.35); pr.rotation.y = -0.25; g.add(pr);
    box(pr, 1.25, 0.95, 1.2, gloss(C.white), 0, 0, 0, 0.14); box(pr, 0.95, 0.04, 0.1, black(), 0, 0.47, 0.1, 0.01);
    const geo = new T.PlaneGeometry(0.8, 1.65, 1, 20).translate(0, 0.825, 0), base = geo.attributes.position.clone();
    const paper = put(pr, geo, flat({ map: receiptTex(), side: T.DoubleSide }), 0, 0.44, 0.1);
    const sc = new T.Group(); sc.position.set(-2.55, -1.15, 1.05); sc.rotation.set(0.1, 0.5, 0); g.add(sc);
    box(sc, 0.34, 1.05, 0.36, dark, 0, -0.3, 0, 0.14); box(sc, 0.5, 0.42, 0.95, gloss(C.violet), 0, 0.36, 0.18, 0.16);
    const beam = put(sc, new T.PlaneGeometry(0.42, 0.05), flat({ color: "#ff4a3a" }), 0, 0.36, 0.665);
    g.rotation.set(0.16, -0.32, 0); g.position.y = 0.2;
    return { root: g, tick: (t) => {
      const k = t % 6, out = 0.15 + smooth(0.4, 2.4, k) * 0.85, away = smooth(4.9, 5.7, k), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const y = base.getY(i) * out; p.setY(i, y); p.setZ(i, -y * y * (0.2 + Math.sin(t * 1.3) * 0.04)); }
      p.needsUpdate = true; paper.position.y = 0.44 + away * 1.6; paper.scale.setScalar(Math.max(0.001, 1 - away));
      beam.visible = Math.sin(t * 5) > -0.3;
    } };
  },

  /* A stock rack. Boxes leave the shelf and are replaced. */
  shelf() {
    const g = new T.Group(), post = alu(), shelf = gloss("#33207a", { roughness: 0.35 });
    [[-2.35, 0.85], [2.35, 0.85], [-2.35, -0.85], [2.35, -0.85]].forEach(([x, z]) => box(g, 0.14, 4.7, 0.14, post, x, 0, z, 0.05));
    const rows = [-2.05, -0.5, 1.05]; rows.forEach((y) => box(g, 5, 0.13, 1.95, shelf, 0, y, 0, 0.05));
    const tag = canvasTex(256, 160, (c, w, h) => { c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); c.fillStyle = "#150a2b"; for (let x = 24, i = 0; x < 228; i++) { const b = 3 + ((i * 7) % 7); c.fillRect(x, 22, b, 82); x += b + 3 + ((i * 5) % 5); } c.font = "600 30px Arial"; c.textAlign = "center"; c.fillText("4 792024 011", w / 2, 142); });
    const cols = [C.violet, C.pink, C.amber, C.blue, C.rose, C.white, C.red], items = [];
    [[-1.65, 0, 1.05, 1.0], [-0.45, 0, 0.95, 0.75], [0.7, 0, 1, 1.1], [1.75, 0, 0.8, 0.8], [-1.55, 1, 1.25, 0.8], [-0.1, 1, 1.2, 1.1], [1.4, 1, 1.35, 0.9], [-1.7, 2, 0.95, 0.9], [-0.6, 2, 0.9, 1.15], [0.55, 2, 1.05, 0.8], [1.7, 2, 0.9, 1]].forEach(([x, r, w, h], i) => {
      const b = new T.Group(), y = rows[r] + 0.065 + h / 2; b.position.set(x, y, 0.1); g.add(b);
      box(b, w, h, 1.2, gloss(cols[i % 7]), 0, 0, 0, 0.09); put(b, new T.PlaneGeometry(0.52, 0.325), flat({ map: tag }), 0, -0.04, 0.606);
      items.push({ b, i });
    });
    g.rotation.set(0.12, -0.5, 0); g.scale.setScalar(0.96);
    return { root: g, tick: (t) => items.forEach(({ b, i }) => {
      const k = (t * 0.55 + i * 3.7) % 11, go = smooth(0, 1.3, k) * (k < 2.4 ? 1 : 0), back = k >= 2.4 ? 1 - smooth(2.4, 3.6, k) : 0;
      b.position.z = 0.1 + (go + back) * 1.5; b.rotation.y = (go + back) * 0.35;
    }) };
  },

  /* A tax invoice on A4, with copies behind it. */
  invoice() {
    const g = new T.Group(), w = 3.25, h = 4.6;
    const art = (accent) => canvasTex(780, 1104, (c, W, H) => {
      c.fillStyle = "#fffdfb"; c.fillRect(0, 0, W, H); c.fillStyle = accent; c.fillRect(0, 0, W, 18); c.beginPath(); c.roundRect(56, 66, 74, 74, 18); c.fill();
      c.fillStyle = "#150a2b"; c.textBaseline = "alphabetic"; c.font = `600 34px ${FONT}`; c.fillText("Kumar Stores", 150, 100); c.font = `400 24px ${FONT}`; c.fillText("Main Street", 150, 134);
      c.font = `500 58px ${FONT}`; c.fillText("Tax invoice", 56, 246); c.font = `400 26px ${FONT}`; c.fillText("INV-0042", 56, 292); c.textAlign = "right"; c.fillText("12 December 2026", W - 56, 292);
      c.fillStyle = "#efe8fa"; c.fillRect(56, 340, W - 112, 58); c.fillStyle = "#150a2b"; c.font = `600 25px ${FONT}`; c.textAlign = "left"; c.fillText("Item", 76, 378); c.textAlign = "right"; c.fillText("Amount", W - 76, 378); c.font = `400 27px ${FONT}`;
      [["Rice 25kg × 4", "26,000.00"], ["Sugar 50kg × 2", "24,000.00"], ["Tea 1kg × 10", "18,500.00"], ["Delivery", "1,500.00"]].forEach(([n, v], i) => { const y = 452 + i * 66; c.textAlign = "left"; c.fillText(n, 76, y); c.textAlign = "right"; c.fillText(v, W - 76, y); c.fillStyle = "#ded4ee"; c.fillRect(56, y + 22, W - 112, 2); c.fillStyle = "#150a2b"; });
      [["Subtotal", "70,000.00"], ["VAT 18%", "12,600.00"]].forEach(([n, v], i) => { c.textAlign = "left"; c.fillText(n, 400, 760 + i * 48); c.textAlign = "right"; c.fillText(v, W - 76, 760 + i * 48); });
      c.fillStyle = accent; c.beginPath(); c.roundRect(372, 846, W - 428, 84, 18); c.fill(); c.fillStyle = "#fff"; c.font = `600 34px ${FONT}`; c.textAlign = "left"; c.fillText("Total", 400, 900); c.textAlign = "right"; c.fillText("82,600.00", W - 76, 900);
      c.fillStyle = "#6a5c82"; c.font = `400 23px ${FONT}`; c.textAlign = "left"; c.fillText("Thank you for your business.", 56, 1040);
    });
    const sheet = (accent, x, y, z, r) => {
      const geo = new T.PlaneGeometry(w, h, 24, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const k = p.getX(i) / w; p.setZ(i, k * k * 0.7 - k * 0.22); } geo.computeVertexNormals();
      const m = put(g, geo, new T.MeshStandardMaterial({ map: art(accent), roughness: 0.7, side: T.DoubleSide, envMapIntensity: 0.55 }), x, y, z); m.rotation.z = r; return { m, y, r };
    };
    const s = [sheet(C.red, 1.15, 0.12, -1.3, -0.24), sheet(C.pink, 0.45, 0.06, -0.65, -0.1), sheet("#5a1ff0", -0.35, 0, 0.1, 0.05)];
    const seal = new T.Group(); seal.position.set(-1.75, -1.5, 0.95); g.add(seal);
    put(seal, new T.CylinderGeometry(0.62, 0.62, 0.2, 56).rotateX(Math.PI / 2), gloss("#12a06a"));
    const tick = new T.Shape([[-0.32, -0.02], [-0.2, 0.1], [-0.07, -0.03], [0.22, 0.26], [0.34, 0.14], [-0.07, -0.27]].map(([x, y]) => new T.Vector2(x, y)));
    put(seal, new T.ExtrudeGeometry(tick, { depth: 0.08, bevelSize: 0.02, bevelThickness: 0.02 }), gloss(C.white), 0, 0, 0.1);
    g.rotation.set(0, -0.3, 0);
    return { root: g, tick: (t) => { s.forEach((k, i) => { k.m.position.y = k.y + Math.sin(t * 0.8 + i) * 0.07; k.m.rotation.z = k.r + Math.sin(t * 0.6 + i) * 0.02; }); seal.rotation.set(Math.sin(t * 0.9) * 0.2, Math.sin(t * 0.7) * 0.45, 0.1); } };
  },

  /* An open account book under an eight-point star. */
  book() {
    const g = new T.Group(), teal = "#0b6b5c", gold = "#f3bd57";
    const page = (title, rows, right) => canvasTex(720, 940, (c, W, H) => {
      c.fillStyle = "#fffaf0"; c.fillRect(0, 0, W, H); const sh = c.createLinearGradient(right ? 0 : W, 0, right ? 150 : W - 150, 0); sh.addColorStop(0, "#c9b99a"); sh.addColorStop(1, "#c9b99a00"); c.fillStyle = sh; c.fillRect(0, 0, W, H);
      c.fillStyle = "#0b3b35"; c.font = `600 50px ${FONT}`; c.fillText(title, 74, 128); c.fillStyle = "#c99433"; c.fillRect(74, 158, W - 148, 4); c.font = `400 32px ${FONT}`;
      rows.forEach(([n, v], i) => { const y = 238 + i * 82; c.fillStyle = "#23342f"; c.textAlign = "left"; c.fillText(n, 74, y); c.textAlign = "right"; c.fillText(v, W - 74, y); c.textAlign = "left"; c.fillStyle = "#dccfb4"; c.fillRect(74, y + 26, W - 148, 2); });
      const s = rows.reduce((a, r) => a + +r[1].replace(/,/g, ""), 0).toLocaleString("en-US"); c.fillStyle = "#0b6b5c"; c.font = `600 40px ${FONT}`; c.fillText("Balance", 74, 800); c.textAlign = "right"; c.fillText(s, W - 74, 800); c.textAlign = "left";
    });
    const bk = new T.Group(); g.add(bk);
    [-1, 1].forEach((d) => {
      const c = box(bk, 2.75, 3.7, 0.12, gloss(teal), d * 1.42, 0, -0.42, 0.06); c.rotation.y = d * -0.16;
      for (let n = 0; n < 6; n++) {
        const geo = new T.PlaneGeometry(2.6, 3.46, 20, 1).translate(d * 1.3, 0, 0), p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) { const k = Math.abs(p.getX(i)) / 2.6; p.setZ(i, Math.sin(k * Math.PI * 0.9) * 0.3 + k * 0.38 - 0.32 + n * 0.035); }
        geo.computeVertexNormals();
        const map = n === 5 ? (d < 0 ? page("Zakat fund", [["Collected", "185,000"], ["Families helped", "-120,000"], ["Medical help", "-25,000"]], false) : page("General fund", [["Friday collection", "46,500"], ["Donations", "72,000"], ["Electricity", "-18,400"], ["Repairs", "-22,000"]], true)) : null;
        put(bk, geo, new T.MeshStandardMaterial({ color: map ? "#ffffff" : "#efe3cb", map, roughness: 0.8, side: T.DoubleSide, envMapIntensity: 0.5 }));
      }
    });
    bk.rotation.set(-0.62, 0, 0); bk.position.y = -0.85;
    const star = new T.Group(); star.position.set(0, 1.95, 0.2); g.add(star);
    const sq = new T.Shape(), hole = new T.Path(), a = 0.62, b = 0.43;
    sq.moveTo(-a, -a); sq.lineTo(a, -a); sq.lineTo(a, a); sq.lineTo(-a, a); sq.closePath(); hole.moveTo(-b, -b); hole.lineTo(-b, b); hole.lineTo(b, b); hole.lineTo(b, -b); hole.closePath(); sq.holes.push(hole);
    const eg = new T.ExtrudeGeometry(sq, { depth: 0.16, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 4 }).translate(0, 0, -0.08), m = gloss(gold, { roughness: 0.3, emissive: gold, emissiveIntensity: 0.28 });
    put(star, eg, m); put(star, eg, m).rotation.z = Math.PI / 4; put(star, new T.SphereGeometry(0.2, 32, 24), m);
    g.rotation.y = -0.22;
    return { root: g, tick: (t) => { star.rotation.y = 0.22 + Math.sin(t * 0.8) * 0.5; star.position.y = 1.95 + Math.sin(t * 0.9) * 0.08; bk.position.y = -0.85 + Math.sin(t * 0.7) * 0.05; } };
  },

  /* A tower going up beside its crane. */
  site() {
    const g = new T.Group(), slab = gloss("#dfe6ff"), col = gloss("#8ea2e8"), yellow = gloss(C.amber), glass = gloss("#2f55ff", { roughness: 0.1 });
    box(g, 5.6, 0.18, 3.6, gloss("#1b2a78", { roughness: 0.4 }), 0, -2.3, 0, 0.08);
    const floors = Array.from({ length: 6 }, (_, i) => {
      const f = new T.Group(); f.position.set(-0.75, -2.15 + i * 0.68, 0.1); g.add(f);
      box(f, 2.7, 0.12, 2.1, slab, 0, 0.62, 0, 0.03);
      [[-1.15, 0.85], [0, 0.85], [1.15, 0.85], [-1.15, -0.85], [0, -0.85], [1.15, -0.85]].forEach(([x, z]) => box(f, 0.14, 0.58, 0.14, col, x, 0.29, z, 0.02));
      if (i < 4) { box(f, 2.36, 0.52, 0.05, glass, 0, 0.29, 0.93, 0.02); box(f, 0.05, 0.52, 1.7, glass, 1.24, 0.29, 0, 0.02); }
      return f;
    });
    const crane = new T.Group(); crane.position.set(1.75, -2.2, -0.35); g.add(crane);
    const strut = (p, ax, ay, bx, by, z, r = 0.035) => { const a = new T.Vector3(ax, ay, z), b = new T.Vector3(bx, by, z), m = put(p, new T.CylinderGeometry(r, r, a.distanceTo(b), 8), yellow); m.position.copy(a).lerp(b, 0.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize()); };
    [-0.19, 0.19].forEach((z) => { strut(crane, -0.19, 0, -0.19, 4.5, z, 0.05); strut(crane, 0.19, 0, 0.19, 4.5, z, 0.05); for (let i = 0; i < 9; i++) strut(crane, i % 2 ? 0.19 : -0.19, i * 0.5, i % 2 ? -0.19 : 0.19, (i + 1) * 0.5, z); });
    const jib = new T.Group(); jib.position.y = 4.55; crane.add(jib);
    strut(jib, -3.3, 0, 1, 0, 0, 0.06); strut(jib, 0, 0.75, -3.1, 0.05, 0); strut(jib, 0, 0.75, 0.9, 0.05, 0); strut(jib, 0, 0, 0, 0.75, 0, 0.06);
    box(jib, 0.55, 0.5, 0.45, gloss(C.red), 0.85, -0.22, 0, 0.06); box(jib, 0.42, 0.42, 0.42, gloss(C.white), 0, -0.22, 0.3, 0.08);
    const load = new T.Group(); jib.add(load); const rope = put(load, new T.CylinderGeometry(0.018, 0.018, 1, 6), gloss(C.white)); const block = box(load, 0.95, 0.14, 0.7, slab, 0, 0, 0, 0.03);
    g.rotation.set(0.14, -0.42, 0); g.position.set(-0.12, 0.05, 0); g.scale.setScalar(0.88);
    return { root: g, tick: (t) => {
      const k = (t * 0.5) % 9;
      floors.forEach((f, i) => { const s = i < 3 ? 1 : smooth(i - 2.4, i - 1.7, k) * (1 - smooth(8.2, 8.8, k)); f.visible = s > 0.01; f.scale.setScalar(Math.max(0.01, s)); });
      jib.rotation.y = -0.15 + Math.sin(t * 0.35) * 0.42; const l = 0.85 + Math.sin(t * 0.7) * 0.3; load.position.x = -2.3 + Math.sin(t * 0.35) * 0.4; rope.scale.y = l; rope.position.y = -l / 2; block.position.y = -l;
    } };
  },

  /* A Windows laptop receiving the app. */
  laptop(tex) {
    const g = new T.Group(), a = alu();
    box(g, 5.1, 0.16, 3.3, a, 0, -1.45, 0.75, 0.07);
    const keys = new T.InstancedMesh(new RoundedBoxGeometry(0.27, 0.05, 0.22, 2, 0.03), gloss("#1b1724", { roughness: 0.4 }), 56), k = new T.Object3D();
    for (let i = 0; i < 56; i++) { k.position.set(-2.05 + (i % 14) * 0.315, -1.365, -0.15 + Math.floor(i / 14) * 0.29); k.updateMatrix(); keys.setMatrixAt(i, k.matrix); }
    g.add(keys); box(g, 1.5, 0.02, 0.85, gloss("#b9b4c8", { roughness: 0.4 }), 0, -1.365, 1.72, 0.01);
    const lid = new T.Group(); lid.position.set(0, -1.38, -0.88); lid.rotation.x = -0.16; g.add(lid);
    box(lid, 5.1, 3, 0.1, a, 0, 1.52, -0.03, 0.05); box(lid, 5.02, 2.92, 0.06, black(), 0, 1.52, 0.02, 0.03);
    screen(lid, desktopTex(tex.pos, tex.codesk), 4.84, 4.84 * (868 / 1600), 0, 1.53, 0.056, 0.03);
    const s = new T.Shape([[-0.2, 0.75], [0.2, 0.75], [0.2, 0.05], [0.58, 0.05], [0, -0.65], [-0.58, 0.05], [-0.2, 0.05]].map(([x, y]) => new T.Vector2(x, y)));
    const arrow = put(g, new T.ExtrudeGeometry(s, { depth: 0.3, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 5 }).translate(0, 0, -0.15), gloss(C.pink), 2.1, 0.6, 1.2);
    g.rotation.set(0.2, -0.42, 0); g.position.set(0.12, 0.1, 0); g.scale.setScalar(0.9);
    return { root: g, tick: (t) => { arrow.position.y = 0.55 + Math.cos(t * 1.8) * 0.22; arrow.rotation.y = Math.sin(t * 0.9) * 0.6; } };
  },
};
// Textures each object needs.
export const NEEDS = { erp: ["desktop", "pos", "codesk"], web: ["ivtc", "wedhub"], mobile: ["jannahPhone", "wedhubPhone"], connect: ["codesk"], till: ["pos", "codesk"], laptop: ["pos", "codesk"] };
