// Measured loading numbers for each page, with animations on, at phone and desktop width.
//   node tools/perf.mjs
// Local server, no throttling: these show layout stability and weight, not real-network speed.
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { launch, serve, ROOT } from "./browser.mjs";
const pages = ["index.html", "projects.html", "work/spacex-dcf.html", "work/matiks.html"];
const srv = await serve(); const b = await launch();
setTimeout(() => { b.close(); srv.close(); process.exit(2); }, 180000);
console.log("page".padEnd(26), "width", " LCP ms", "  CLS ", " requests", " KB at load", " KB after scrolling");
for (const p of pages) for (const w of [375, 1440]) {
  await b.size(w, w < 700 ? 780 : 900);
  await b.send("Page.navigate", { url: "about:blank" }); await b.sleep(150);
  await b.send("Page.navigate", { url: srv.url + p }); await b.sleep(3200);
  const first = await b.ev(`(()=>{const r=performance.getEntriesByType('resource');return {n:r.length+1,kb:Math.round((r.reduce((s,e)=>s+(e.encodedBodySize||0),0)+performance.getEntriesByType('navigation')[0].encodedBodySize)/1024)}})()`);
  const m = await b.ev(`new Promise(res=>{let lcp=0,cls=0;new PerformanceObserver(l=>{for(const e of l.getEntries())lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)cls+=e.value}).observe({type:'layout-shift',buffered:true});(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,90))}await new Promise(r=>setTimeout(r,700));const r=performance.getEntriesByType('resource');res({lcp:Math.round(lcp),cls:+cls.toFixed(4),kb:Math.round((r.reduce((s,e)=>s+(e.encodedBodySize||0),0)+performance.getEntriesByType('navigation')[0].encodedBodySize)/1024)})})()})`);
  console.log(p.padEnd(26), String(w).padStart(5), String(m.lcp).padStart(7), String(m.cls).padStart(6), String(first.n).padStart(9), String(first.kb).padStart(11), String(m.kb).padStart(19));
}
b.close(); srv.close(); process.exit(0);
