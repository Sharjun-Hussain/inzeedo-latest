import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
export const alt = "Inzeedo, a software company in Sri Lanka";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function OG() {
  const symbol = `data:image/png;base64,${await readFile(join(process.cwd(), "app/icon.png"), "base64")}`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "#f5eff9", background: "#0d0716" }}>
      <div style={{ display: "flex", alignItems: "center", fontSize: 56 }}><img src={symbol} width={110} height={110} style={{ marginRight: 24 }} />Inzeedo</div>
      <div style={{ fontSize: 100, lineHeight: 1, letterSpacing: -4, display: "flex", width: 940 }}>We build software that runs businesses.</div>
    </div>, size);
}
