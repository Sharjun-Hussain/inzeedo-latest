import { ISLAND, OFFICE, PLACES, PROVINCES } from "@/lib/places";

/* All 25 districts, with a line from our office. With `p` it points at one city, without it at every city page. */
const W = 640, H = 700, K = 158;
const at = (a, o) => [+(W / 2 + (o - 80.77) * K).toFixed(1), +(H / 2 - (a - 7.88) * K).toFixed(1)];
const LEFT = ["Colombo", "Kurunegala", "Galle", "Ampara"];
export default function IslandMap({ p }) {
  const dots = PROVINCES.flatMap(([, d]) => d), [hx, hy] = at(OFFICE[1], OFFICE[2]);
  const go = p ? [[p.name, ...p.at]] : dots.filter(([n]) => PLACES.some((x) => x.name === n));
  return (
    <figure className="town-map island">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={p ? `Map of Sri Lanka from our office in Sainthamaruthu to ${p.name}` : "Map of Sri Lanka with all 25 districts and our office in Sainthamaruthu"}>
        {ISLAND.map((r, i) => <path key={i} className="isle" d={`M${r.map(([a, o]) => at(a, o).join(" ")).join("L")}Z`} />)}
        {dots.map(([n, a, o]) => { const [x, y] = at(a, o); return <circle key={n} className="dot" cx={x} cy={y} r="4" />; })}
        {go.map(([n, a, o], i) => { const [x, y] = at(a, o), b = Math.hypot(x - hx, y - hy) * 0.2; return <path key={n} className="way" pathLength="1" style={{ "--i": i }} d={`M${hx} ${hy}Q${((x + hx) / 2).toFixed(1)} ${((y + hy) / 2 - b).toFixed(1)} ${x} ${y}`} />; })}
        {go.map(([n, a, o], i) => {
          const [x, y] = at(a, o), l = LEFT.includes(n), r = p ? 11 : 7;
          return <g key={n} className={p ? "town main" : "town"} style={{ "--i": i }}><circle cx={x} cy={y} r={r} /><text className={p ? undefined : "sm"} x={x + (l ? -r - 8 : r + 8)} y={y + (p ? 11 : n === "Ampara" ? 30 : 7)} textAnchor={l ? "end" : "start"}>{n}</text></g>;
        })}
        <g className="base"><circle className="ping" cx={hx} cy={hy} r="11" /><circle cx={hx} cy={hy} r="11" /><text x={hx + 20} y={hy + 9}>{OFFICE[0]}</text></g>
      </svg>
      <figcaption>Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></figcaption>
    </figure>
  );
}
