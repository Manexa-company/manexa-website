// Generates the Open Graph images (1200×630) for every page, FR and AR, into public/og/{locale}-{route}.png.
// Uses headless Chrome through the DevTools Protocol (no dependency). Re-run after changing page titles:
//   npm run og
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const fr = JSON.parse(readFileSync("src/i18n/fr.json", "utf8"));
const ar = JSON.parse(readFileSync("src/i18n/ar.json", "utf8"));
const en = JSON.parse(readFileSync("src/i18n/en.json", "utf8"));
const ROUTES = { home: "home", software: "software", assistant: "assistant", contact: "contact", mentions: "mentions", privacy: "privacy", terms: "terms", deletion: "deletion" };
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
mkdirSync("public/og", { recursive: true });

const mark = `<svg viewBox="-2 -2 104 104" width="300" height="300"><rect x="40" y="18.8" width="20" height="4.3" fill="#2a5594"/><rect x="18.7" y="40" width="4.3" height="20" fill="#1b417c"/><rect x="77" y="40" width="4.3" height="20" fill="#2a8fa8"/><rect x="40" y="77" width="20" height="4.3" fill="#2a8fa8"/><rect width="42" height="42" rx="8.4" fill="#4d79bf"/><rect x="58" width="42" height="42" rx="8.4" fill="#1b417c"/><rect y="58" width="42" height="42" rx="8.4" fill="#1b417c"/><rect x="58" y="58" width="42" height="42" rx="8.4" fill="#4cc2df"/><circle cx="50" cy="50" r="6.2" fill="#3c66b8"/></svg>`;

function html(locale, title, subtitle) {
  const rtl = locale === "ar";
  return `<!doctype html><html lang="${locale}" dir="${rtl ? "rtl" : "ltr"}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@800&family=Tajawal:wght@500&display=block" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box} body{width:1200px;height:630px;background:#14254a;color:#fff;font-family:Tajawal,sans-serif;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px);background-size:40px 40px}
.wrap{position:absolute;inset:0;display:flex;align-items:center;gap:64px;padding:0 80px}
.mark{flex:none;background:#14254a;padding:20px;border-radius:40px}
h1{font-family:Cairo,sans-serif;font-weight:800;font-size:${rtl ? 58 : 60}px;line-height:${rtl ? 1.35 : 1.12};margin-bottom:22px}
p{font-size:28px;color:#c3cee2;line-height:1.4}
.brand{position:absolute;bottom:44px;${rtl ? "left" : "right"}:80px;font-family:Cairo,sans-serif;font-weight:800;font-size:34px;color:#4cc2df;direction:ltr}
.seg{position:absolute;left:0;right:0;bottom:0;height:10px;display:flex}.seg i{flex:1}
</style></head><body><div class="grid"></div>
<div class="wrap" dir="ltr"><div class="mark">${mark}</div><div dir="${rtl ? "rtl" : "ltr"}" style="flex:1"><h1>${title}</h1><p>${subtitle}</p></div></div>
<div class="brand">Manexa</div><div class="seg"><i style="background:#0d1a36"></i><i style="background:#4d79bf"></i><i style="background:#4cc2df"></i><i style="background:#2a8fa8"></i></div>
</body></html>`;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9500 + Math.floor(Math.random() * 200);
const proc = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, "--hide-scrollbars", `--user-data-dir=${mkdtempSync(join(tmpdir(), "og-"))}`, "about:blank"], { stdio: "ignore" });
let target;
for (let i = 0; i < 60 && !target; i++) { try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page"); } catch {} if (!target) await sleep(200); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0; const pend = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });

// software slugs/names from src/config/software.ts (read as text to stay dependency-free)
const swSrc = readFileSync("src/config/software.ts", "utf8");
const SOFTWARE = [...swSrc.matchAll(/slug: "([\w-]+)", name: "([^"]+)"/g)].map((m) => ({ slug: m[1], name: m[2] }));

for (const [locale, dict] of [["fr", fr], ["ar", ar], ["en", en]]) {
  const pages = Object.entries(ROUTES).map(([route, metaKey]) => {
    const m = dict.meta[metaKey];
    return { key: route, title: m.title, description: m.description };
  });
  dict.services.items.forEach((s) => pages.push({ key: `service-${s.id}`, title: `${s.name} · Manexa`, description: s.desc }));
  SOFTWARE.forEach((s) => pages.push({ key: `software-${s.slug}`, title: `${s.name} · Manexa`, description: dict.software.items[s.slug].promise }));
  for (const { key: route, title: fullTitle, description } of pages) {
    const m = { description };
    const title = fullTitle.split(" · ")[0] === "Manexa" ? fullTitle.split(" · ")[1] : fullTitle.split(" · ")[0];
    const file = join(tmpdir(), `og-${locale}-${route}.html`);
    writeFileSync(file, html(locale, title, m.description.length > 150 ? m.description.slice(0, 147) + "…" : m.description));
    await send("Page.navigate", { url: `file://${file}` });
    await sleep(1200);
    const shot = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(`public/og/${locale}-${route}.png`, Buffer.from(shot.result.data, "base64"));
    console.log(`public/og/${locale}-${route}.png`);
  }
}
ws.close();
proc.kill();
