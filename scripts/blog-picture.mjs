// Turns content/blog/pictures/NAME.html into public/blog/NAME.webp (1600 x 1000).
//   node scripts/blog-picture.mjs            all pictures
//   node scripts/blog-picture.mjs NAME ...   only these
// Needs Google Chrome or Edge. Set CHROME to its path if it is not found.
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";

const run = promisify(execFile), FROM = resolve("content/blog/pictures"), TO = resolve("public/blog");
const chrome = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((p) => p && existsSync(p));
if (!chrome) throw new Error("Chrome was not found. Set CHROME to its full path.");
const font = pathToFileURL(resolve("node_modules/@fontsource-variable/host-grotesk/files/host-grotesk-latin-wght-normal.woff2"));
const style = `<style>@font-face{font-family:Host;src:url("${font}");font-weight:300 800}${readFileSync(join(FROM, "style.css"), "utf8")}</style>`;
const names = process.argv.length > 2 ? process.argv.slice(2) : readdirSync(FROM).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5));
const work = mkdtempSync(join(tmpdir(), "blog-picture-"));

async function make(name) {
  const page = join(work, `${name}.html`), png = join(work, `${name}.png`);
  writeFileSync(page, `<!doctype html><meta charset="utf-8">${style}<main>${readFileSync(join(FROM, `${name}.html`), "utf8")}</main>`);
  await run(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", `--user-data-dir=${join(work, name)}`, "--window-size=1000,800", "--force-device-scale-factor=1.6", "--virtual-time-budget=1500", `--screenshot=${png}`, pathToFileURL(page).href], { timeout: 40000 });
  const { size } = await sharp(png).extract({ left: 0, top: 0, width: 1600, height: 1000 }).webp({ quality: 88 }).toFile(join(TO, `${name}.webp`));
  console.log(`public/blog/${name}.webp  ${Math.round(size / 1024)} KB`);
}
try { for (let i = 0; i < names.length; i += 3) await Promise.all(names.slice(i, i + 3).map(make)); }
finally { try { rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} }
