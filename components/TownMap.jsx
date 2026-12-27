import { COAST, OFFICE } from "@/lib/places";

/* The towns we drive to, at their true positions beside the real coastline. */
const W = 640, H = 700;
export default function TownMap({ p }) {
  const all = [OFFICE, ...p.towns], la = all.map((t) => t[1]), lo = all.map((t) => t[2]);
  const mid = [(Math.min(...la) + Math.max(...la)) / 2, (Math.min(...lo) + Math.max(...lo)) / 2];
  const k = Math.min(540 / (Math.max(...la) - Math.min(...la)), 440 / (Math.max(...lo) - Math.min(...lo)));
  const shift = { ampara: -70, batticaloa: -30 }[p.slug] ?? 60;
  const at = (a, o) => [+(W / 2 + shift + (o - mid[1]) * k).toFixed(1), +(H / 2 - (a - mid[0]) * k).toFixed(1)];
  const coast = COAST.map(([a, o]) => at(a, o)), line = coast.map((c) => c.join(" ")).join("L"), [hx, hy] = at(OFFICE[1], OFFICE[2]);
  return (
    <figure className="town-map">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Map from our office in Sainthamaruthu to ${p.towns.map((t) => t[0]).join(", ")}`}>
        <defs>
          <linearGradient id="fx"><stop offset=".72" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
          <linearGradient id="fy" x2="0" y2="1"><stop offset="0" stopColor="#000" /><stop offset=".12" stopColor="#fff" /><stop offset=".88" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
          <mask id="mx" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}><rect width={W} height={H} fill="url(#fx)" /></mask>
          <mask id="my" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}><rect width={W} height={H} fill="url(#fy)" /></mask>
        </defs>
        <g mask="url(#mx)"><g mask="url(#my)"><path className="sea" d={`M${line}L${W + 9999} ${coast.at(-1)[1]}L${W + 9999} ${coast[0][1]}Z`} />
        <path className="shore" d={`M${line}`} /></g></g>
        {p.towns.map(([n, a, o], i) => {
          const [x, y] = at(a, o), bend = Math.hypot(x - hx, y - hy) * 0.16;
          return <path key={n} className="way" pathLength="1" style={{ "--i": i }} d={`M${hx} ${hy}Q${((x + hx) / 2 - bend).toFixed(1)} ${((y + hy) / 2).toFixed(1)} ${x} ${y}`} />;
        })}
        {p.towns.map(([n, a, o, side], i) => {
          const [x, y] = at(a, o), left = side === "l", top = side === "t";
          return <g key={n} className={n === p.name ? "town main" : "town"} style={{ "--i": i }}><circle cx={x} cy={y} r={n === p.name ? 10 : 7} /><text x={top ? x : x + (left ? -17 : 17)} y={top ? y - 17 : y + 8} textAnchor={top ? "middle" : left ? "end" : "start"}>{n}</text></g>;
        })}
        <g className="base"><circle className="ping" cx={hx} cy={hy} r="13" /><circle cx={hx} cy={hy} r="13" /><text x={hx + 24} y={hy + 9}>{OFFICE[0]}</text></g>
      </svg>
      <figcaption>Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></figcaption>
    </figure>
  );
}
