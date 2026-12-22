// Checks every page (FR + AR) for horizontal overflow and console errors at a given width (default 360).
// Usage: node tools/check-overflow.mjs [baseUrl] [width]
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const base = process.argv[2] ?? "http://localhost:4173";
const width = Number(process.argv[3] ?? 360);
const paths = ["/", "/logiciels/", "/assistant-ia/", "/contact/", "/mentions-legales/", "/confidentialite/", "/conditions/", "/suppression-des-donnees/",
  "/services/visibilite-digitale/", "/services/automatisation-gestion/", "/services/adaptation-logiciels/", "/services/whatsapp-automatisation/",
  "/logiciels/atelier/", "/logiciels/pos/", "/logiciels/payments/", "/logiciels/tasmim3d/"];
const all = [...paths, ...paths.map((p) => `/ar${p}`), ...paths.map((p) => `/en${p}`), "/404.html"];
const CH = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const port = 9700 + Math.floor(Math.random() * 200);
const proc = spawn(CH, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "ov-"))}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t;
for (let i = 0; i < 60 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((x) => x.type === "page"); } catch {} if (!t) await sleep(200); }
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0; const pend = new Map(); const events = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else if (m.method) events.push(m); });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Runtime.enable"); await send("Log.enable"); await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width, height: 800, deviceScaleFactor: 2, mobile: true });
let failed = 0;
for (const p of all) {
  events.length = 0;
  await send("Page.navigate", { url: base + p });
  await sleep(2200);
  const r = await send("Runtime.evaluate", { returnByValue: true, expression: "JSON.stringify({w: document.documentElement.scrollWidth, vw: innerWidth, dir: document.dir, lang: document.documentElement.lang, h1: document.querySelectorAll('h1').length, title: document.title})" });
  const v = JSON.parse(r.result.result.value);
  const errors = events.filter((e) => e.method === "Runtime.exceptionThrown" || (e.method === "Runtime.consoleAPICalled" && e.params.type === "error") || (e.method === "Log.entryAdded" && e.params.entry.level === "error"))
    .map((e) => e.params.exceptionDetails?.exception?.description ?? e.params.entry?.text ?? JSON.stringify(e.params.args?.[0]?.value));
  const ok = v.w <= width && errors.length === 0 && v.h1 === 1;
  if (!ok) failed++;
  console.log(`${ok ? "OK  " : "FAIL"} ${p.padEnd(32)} width ${v.w}/${width}  h1=${v.h1}  ${v.lang}/${v.dir}  ${errors.join(" | ")}`);
}
ws.close(); proc.kill();
process.exit(failed ? 1 : 0);
