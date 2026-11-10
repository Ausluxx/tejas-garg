// A tiny headless-browser driver shared by the test tools. No dependencies:
// it starts Edge (or Chrome) and talks to it over the DevTools protocol.
// Set BROWSER_PATH if your browser lives somewhere else.
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "../source/content/site.mjs";

export const ROOT = join(fileURLToPath(import.meta.url), "..", "..");
const CANDIDATES = [process.env.BROWSER_PATH, "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].filter(Boolean);
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".pdf": "application/pdf", ".xml": "application/xml" };

/** Serve this folder on 127.0.0.1 under the same path it has on GitHub Pages (read from site.url). */
export function serve(port = 0, base = new URL(site.url).pathname) {
  return new Promise((resolve) => {
    const srv = createServer(async (req, res) => {
      let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
      if (!p.startsWith(base)) { res.writeHead(404); return res.end("not found"); }
      p = p.slice(base.length) || "index.html";
      if (p.endsWith("/")) p += "index.html";
      const file = normalize(join(ROOT, p));
      if (!file.startsWith(normalize(ROOT)) || !existsSync(file)) { res.writeHead(404, { "content-type": "text/html" }); return res.end(await readFile(join(ROOT, "404.html")).catch(() => "not found")); }
      res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream", "cache-control": "no-store" });
      res.end(await readFile(file));
    });
    srv.listen(port, "127.0.0.1", () => resolve({ url: `http://127.0.0.1:${srv.address().port}${base}`, close: () => srv.close() }));
  });
}

export async function launch() {
  const exe = CANDIDATES.find((p) => existsSync(p));
  if (!exe) throw new Error("No Edge or Chrome found. Set BROWSER_PATH to a Chromium-based browser.");
  const port = 9300 + Math.floor(Math.random() * 600);
  const proc = spawn(exe, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`, "--no-first-run",
    `--user-data-dir=${process.env.TEMP || "/tmp"}/tgqa${Date.now()}${Math.random().toString(36).slice(2)}`, "about:blank"], { stdio: "ignore" });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let target;
  for (let i = 0; i < 80 && !target; i++) { try { const r = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" }); if (r.ok) target = await r.json(); } catch {} if (!target) await sleep(200); }
  if (!target) { proc.kill(); throw new Error("browser did not start"); }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0; const pending = new Map(); const events = [];
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const { res, rej } = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); } else if (m.method) events.push(m); };
  await new Promise((r) => (ws.onopen = r));
  await send("Page.enable"); await send("Runtime.enable"); await send("Network.enable"); await send("Log.enable");
  const ev = async (expression) => { const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const size = (width, height, mobile = width < 700) => send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
  const go = async (url, wait = 900) => { events.length = 0; await send("Page.navigate", { url }); for (let i = 0; i < 100; i++) { await sleep(100); if (await ev("document.readyState").catch(() => "") === "complete") break; } await ev("document.fonts.ready.then(()=>1)").catch(() => 0); await sleep(wait); };
  const close = () => { try { ws.close(); } catch {} proc.kill(); };
  return { send, ev, sleep, events, size, go, close };
}
