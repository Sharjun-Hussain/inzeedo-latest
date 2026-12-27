/* Eight-point star lattice for the mosque product. */
export function StarPattern() {
  const star = (cx, cy, r) => Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8, k = i % 2 ? r * 0.62 : r; return `${(cx + Math.cos(a) * k).toFixed(1)},${(cy + Math.sin(a) * k).toFixed(1)}`; }).join(" ");
  const cells = [];
  for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) cells.push([x * 120 + 60, y * 120 + 60, x + y]);
  return (
    <svg viewBox="0 0 720 600" preserveAspectRatio="xMidYMid slice">
      {cells.map(([x, y, i]) => <g key={`${x}-${y}`} style={{ "--d": i }}><polygon points={star(x, y, 60)} /><polygon points={star(x, y, 34)} /><circle cx={x} cy={y} r="9" /></g>)}
    </svg>
  );
}

/* A building frame drawn as a blueprint, for the construction product. */
export function Building() {
  const P = (x, y, z) => `${(360 + (x - z) * 62).toFixed(0)} ${(560 + (x + z) * 31 - y * 66).toFixed(0)}`;
  const l = [];
  for (let y = 0; y <= 7; y++) l.push(`M${P(-2, y, -2)}L${P(2, y, -2)}L${P(2, y, 2)}L${P(-2, y, 2)}Z`);
  for (const [x, z] of [[-2, 2], [0, 2], [2, 2], [2, 0], [2, -2], [-2, -2]]) l.push(`M${P(x, 0, z)}L${P(x, 7, z)}`);
  l.push(`M${P(-3.6, 0, -2)}L${P(-3.6, 10, -2)}M${P(-3.6, 9.4, -2)}L${P(3.4, 9.4, -2)}M${P(-3.6, 10, -2)}L${P(1.6, 9.4, -2)}M${P(2.6, 9.4, -2)}L${P(2.6, 7.7, -2)}`);
  return <svg viewBox="0 -140 720 820" preserveAspectRatio="xMidYMax slice">{l.map((d, i) => <path key={i} d={d} pathLength="1" style={{ "--d": i }} />)}</svg>;
}
