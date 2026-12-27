/* One drawing per article idea. `art` in the article file chooses it. */
const row = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const ART = {
  scan: <><rect className="f" x="74" y="54" width="224" height="150" rx="14" />{[0, 14, 22, 40, 50, 66, 74, 92, 106, 114, 132, 142, 158, 168].map((x, i) => <rect key={x} className="f3" x={100 + x} y="80" width={i % 3 ? 5 : 9} height="78" />)}<path d="M100 180h110" /><path className="a" d="M84 120h204" /><g className="m"><path className="f2" d="M318 86h82a20 20 0 0 1 20 20v26a20 20 0 0 1-20 20h-20l18 92h-46l-18-92h-16z" /><path className="dk" d="M338 104v30M362 176h16" /></g></>,
  price: <><path className="f" d="M150 40h130v196l-16-12-17 12-16-12-16 12-17-12-16 12-16-12-16 12z" /><path d="M172 74h86M172 98h54M172 122h70" /><path className="a" d="M172 160h86M172 180h48" /><g className="m"><path className="f2" d="M286 118l66-22 50 50-70 70-50-50z" /><circle className="hole" cx="312" cy="140" r="7" /><path d="M326 168l28-28M342 184l28-28" /></g></>,
  nest: <><rect className="f" x="62" y="38" width="356" height="224" rx="34" /><text x="92" y="92">ERP</text><rect className="f2 m" x="224" y="120" width="164" height="112" rx="24" /><text className="d" x="252" y="188">POS</text><path d="M92 124h84M92 156h64M92 188h84M92 220h48" /></>,
  tax: <><rect className="f" x="128" y="28" width="224" height="244" rx="10" /><text className="s" x="152" y="66">TAX INVOICE</text><path d="M152 132h92M152 156h70M152 180h84M286 132h42M298 156h30M290 180h38" /><rect className="f2 m" x="92" y="78" width="222" height="34" rx="17" /><text className="s d" x="114" y="101">26DEC_SHOP1_00042</text><path className="a" d="M152 222h176" /><path d="M254 246h74" /></>,
  zero: <><rect className="f" x="92" y="48" width="230" height="160" rx="14" /><path d="M178 208l-10 42h78l-10-42M150 250h114" /><text x="124" y="146" className="xl">0</text><g className="m"><rect className="f2" x="256" y="142" width="126" height="98" rx="18" /><path className="dk" d="M288 142v-22a31 31 0 0 1 62 0v22M319 180v24" /></g></>,
  web: <><rect className="f" x="78" y="42" width="316" height="204" rx="16" /><path d="M78 80h316M104 62h2M122 62h2M140 62h2" /><path className="a" d="M108 116h128M108 142h88" /><rect className="f2" x="262" y="106" width="104" height="110" rx="10" /><path d="M108 180h70M108 204h108" /><path className="cur m" d="M226 170l58 24-25 9-10 25z" /></>,
  blocks: <>{[[92, 170, 72], [172, 130, 112], [252, 84, 158], [332, 36, 206]].map(([x, y, h], i) => <rect key={x} className={i === 3 ? "f2 m" : "f"} x={x} y={y} width="66" height={h} rx="12" />)}<path d="M108 200h34M108 220h22M188 160h34M188 180h22M188 200h34M268 114h34M268 134h22M268 154h34M268 174h22" /></>,
  offline: <><path className="f" d="M150 132a48 48 0 0 1 92-26 38 38 0 0 1 62 28 32 32 0 0 1-6 64H154a34 34 0 0 1-4-66z" /><path className="a" d="M120 60l226 164" /><g className="m"><path className="f2" d="M296 146h98v116l-12-9-12 9-13-9-12 9-12-9-13 9-12-9-12 9z" /><path className="dk" d="M314 172h62M314 192h40M314 212h62" /></g></>,
  moon: <><path className="f2 m" d="M178 54a76 76 0 1 0 62 118 62 62 0 0 1-62-118z" />{row(3, (y) => row(5, (x) => <rect key={`${x}${y}`} className={x < 4 - y ? "f3" : "f"} x={246 + x * 34} y={92 + y * 42} width="26" height="30" rx="7" />))}</>,
};
const TONE = { "pos-and-billing": ["#4a0c74", "#a81788"], erp: ["#221a94", "#5a3fe0"], "tax-and-invoices": ["#14267e", "#2f55d8"], websites: ["#3d1391", "#8a2be0"], masjids: ["#053d35", "#0f7468"] };

export default function Cover({ art, cat }) {
  const [a, b] = TONE[cat];
  return <div className="cover" style={{ "--a": a, "--b": b }} aria-hidden="true"><svg viewBox="0 0 480 300">{ART[art]}</svg></div>;
}
