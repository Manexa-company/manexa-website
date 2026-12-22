// Review screenshots via Chrome DevTools Protocol (Node >= 22: built-in WebSocket and fetch, no dependency).
// Usage:
//   npm run build && npx serve out -l 4173        (or: python3 -m http.server 4173 -d out)
//   node tools/shots.mjs [baseUrl=http://localhost:4173] [outDir=screenshots]
// Takes, for FR and AR, desktop (1440×900) and mobile (390×844) screenshots of the home page
// at several scroll positions, and checks for horizontal overflow and console errors.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = process.argv[2] ?? "http://localhost:4173";
const outDir = process.argv[3] ?? "screenshots";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const only = process.env.ONLY; // e.g. ONLY=fr-desktop
mkdirSync(outDir, { recursive: true });

const VIEWS = [
  { name: "desktop", width: 1440, height: 900, scale: 1, mobile: false },
  { name: "mobile", width: 390, height: 844, scale: 2, mobile: true },
];
const PAGES = [
  { name: "fr", path: "/" },
  { name: "ar", path: "/ar/" },
];
// scroll positions as anchors (section ids) or fractions of the page
const POSITIONS = (process.env.POSITIONS ?? "top,#services,#assistant").split(",");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launch() {
  const port = 9300 + Math.floor(Math.random() * 500);
  const proc = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, "--hide-scrollbars", "--no-first-run",
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "shots-"))}`, "about:blank"], { stdio: "ignore" });
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page"); } catch {}
    if (!target) await sleep(200);
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const pending = new Map();
  const events = [];
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    else if (m.method) events.push(m);
  });
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  return { send, events, close: () => { ws.close(); proc.kill(); } };
}

const report = [];
const b = await launch();
await b.send("Runtime.enable");
await b.send("Log.enable");
await b.send("Page.enable");
for (const v of VIEWS) {
  for (const p of PAGES) {
    const key = `${p.name}-${v.name}`;
    if (only && only !== key) continue;
    await b.send("Emulation.setDeviceMetricsOverride", { width: v.width, height: v.height, deviceScaleFactor: v.scale, mobile: v.mobile });
    await b.send("Emulation.setTouchEmulationEnabled", { enabled: v.mobile });
    b.events.length = 0;
    await b.send("Page.navigate", { url: base + p.path });
    await sleep(3500);
    for (const pos of POSITIONS) {
      let expr;
      if (pos === "top") expr = "window.scrollTo(0,0)";
      else if (pos.startsWith("#")) {
        // "#id" or "#id+800": the section top (minus the header) plus an offset in px
        const [sel, off = "0"] = pos.split("+");
        expr = `(() => { const el = document.querySelector('${sel}'); const y = el.getBoundingClientRect().top + scrollY - 72; window.scrollTo(0, y + ${Number(off)}); })()`;
      }
      else expr = `window.scrollTo(0, ${Number(pos)} * (document.documentElement.scrollHeight - innerHeight))`;
      // scroll in steps so scrubbed animations progress like a real visitor
      await b.send("Runtime.evaluate", { expression: expr });
      await sleep(1800);
      const shot = await b.send("Page.captureScreenshot", { format: "png" });
      const file = join(outDir, `home-${key}-${pos.replace(/[#.]/g, "").replace("+", "-") || "top"}.png`);
      writeFileSync(file, Buffer.from(shot.result.data, "base64"));
    }
    const dims = await b.send("Runtime.evaluate", { expression: "JSON.stringify([document.documentElement.scrollWidth, innerWidth])", returnByValue: true });
    const errors = b.events
      .filter((e) => (e.method === "Runtime.exceptionThrown") || (e.method === "Runtime.consoleAPICalled" && e.params.type === "error") || (e.method === "Log.entryAdded" && e.params.entry.level === "error"))
      .map((e) => e.params.exceptionDetails?.exception?.description ?? e.params.args?.map((a) => a.value ?? a.description).join(" ") ?? e.params.entry?.text);
    report.push({ page: key, scrollWidth_innerWidth: JSON.parse(dims.result.result.value), errors });
  }
}
b.close();
console.log(JSON.stringify(report, null, 2));
