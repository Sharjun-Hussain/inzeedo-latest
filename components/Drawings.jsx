/* Both drawings are painted once. Only a whole layer moves, which the graphics chip does alone.
   Animating the shapes inside an SVG repaints the card on every frame and makes scrolling lag. */

/* Eight-point star lattice for the mosque product. One spare row and column let it drift by a cell and loop. */
export function StarPattern() {
  const star = (cx, cy, r) => Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8, k = i % 2 ? r * 0.62 : r; return `${(cx + Math.cos(a) * k).toFixed(1)},${(cy + Math.sin(a) * k).toFixed(1)}`; }).join(" ");
  const cells = [];
  for (let y = 0; y < 6; y++) for (let x = 0; x < 7; x++) cells.push([x * 120 + 60, y * 120 + 60]);
  return (
    <div className="art art-stars"><div><div className="move">
      <svg viewBox="0 0 840 720">{cells.map(([x, y]) => <g key={`${x}-${y}`}><polygon points={star(x, y, 60)} /><polygon points={star(x, y, 34)} /><circle cx={x} cy={y} r="9" /></g>)}</svg>
    </div></div></div>
  );
}

/* A building frame drawn as a blueprint, for the construction product. The crane's load is a second layer that slides along the arm. */
export function Building() {
  const P = (x, y, z) => `${(360 + (x - z) * 62).toFixed(0)} ${(560 + (x + z) * 31 - y * 66).toFixed(0)}`;
  const l = [];
  for (let y = 0; y <= 7; y++) l.push(`M${P(-2, y, -2)}L${P(2, y, -2)}L${P(2, y, 2)}L${P(-2, y, 2)}Z`);
  for (const [x, z] of [[-2, 2], [0, 2], [2, 2], [2, 0], [2, -2], [-2, -2]]) l.push(`M${P(x, 0, z)}L${P(x, 7, z)}`);
  l.push(`M${P(-3.6, 0, -2)}L${P(-3.6, 10, -2)}M${P(-3.6, 9.4, -2)}L${P(3.4, 9.4, -2)}M${P(-3.6, 10, -2)}L${P(1.6, 9.4, -2)}`);
  const load = `M${P(2.6, 9.4, -2)}L${P(2.6, 8.3, -2)}M${P(2.2, 8.3, -2)}L${P(3, 8.3, -2)}L${P(3, 7.8, -2)}L${P(2.2, 7.8, -2)}Z`;
  return (
    <div className="art art-frame"><div>
      <svg viewBox="0 -290 720 970">{l.map((d) => <path key={d} d={d} />)}</svg>
      <div className="move"><svg viewBox="0 -290 720 970"><path d={load} /></svg></div>
    </div></div>
  );
}
