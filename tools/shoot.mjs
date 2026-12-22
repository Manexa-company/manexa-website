// Screenshot helper via Chrome DevTools Protocol (Node >= 22: built-in WebSocket, no dependency).
// Usage: node tools/shoot.mjs <url> <out.png> <width> <height> [scale=1] [mobile=0] [scrollY=0] [fullPage=0]
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, out, w, h, scale = '1', mobile = '0', scrollY = '0', full = '0'] = process.argv.slice(2);
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, '--hide-scrollbars', '--no-first-run',
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'shoot-'))}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page'); } catch {}
  if (!target) await sleep(200);
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

await send('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: +scale, mobile: mobile === '1' });
if (mobile === '1') await send('Emulation.setTouchEmulationEnabled', { enabled: true });
await send('Page.enable');
await send('Page.navigate', { url });
await sleep(2500);                                   // fonts + intro animation
if (+scrollY) { await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${+scrollY})` }); await sleep(1200); }
const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: full === '1' });
writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
const dims = await send('Runtime.evaluate', { expression: 'JSON.stringify([document.documentElement.scrollWidth, innerWidth])', returnByValue: true });
console.log(out, 'scrollWidth/innerWidth =', dims.result.result.value);
ws.close(); chrome.kill();
