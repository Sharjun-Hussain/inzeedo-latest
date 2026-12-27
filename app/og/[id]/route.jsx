import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ROUTES } from "@/lib/routes";

const id = (path) => path.slice(1).replaceAll("/", "--");
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => ROUTES.map(([p]) => ({ id: id(p) }));
export async function GET(_, { params }) {
  const key = (await params).id, title = ROUTES.find(([p]) => id(p) === key)[1];
  const symbol = `data:image/png;base64,${await readFile(join(process.cwd(), "app/icon.png"), "base64")}`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "#f5eff9", background: "linear-gradient(120deg, #0d0716 30%, #3b0f8c)" }}>
      <div style={{ display: "flex", alignItems: "center", fontSize: 44 }}><img src={symbol} width={84} height={84} style={{ marginRight: 20 }} />Inzeedo</div>
      <div style={{ fontSize: 82, lineHeight: 1.04, letterSpacing: -3, display: "flex", width: 1000 }}>{title}</div>
    </div>, { width: 1200, height: 630 });
}
