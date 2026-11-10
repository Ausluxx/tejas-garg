// Proves the moving parts run: frames of the cover printing in, the scroll reveals, and a photo being dragged.
//   node tools/motion.mjs [outdir]
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { launch, serve, ROOT } from "./browser.mjs";
const out = process.argv[2] || join(ROOT, "docs", "screenshots"); mkdirSync(out, { recursive: true });
const srv = await serve(); const b = await launch();
setTimeout(() => { b.close(); srv.close(); process.exit(2); }, 120000);
const snap = async (name) => { const r = await b.send("Page.captureScreenshot", { format: "jpeg", quality: 78 }); writeFileSync(join(out, name), Buffer.from(r.data, "base64")); };
await b.size(1440, 900);
await b.send("Page.navigate", { url: srv.url + "index.html" });
for (const t of [350, 400, 400, 700]) { await b.sleep(t); await snap(`motion-cover-${String(t).padStart(4, "0")}-${Date.now() % 100000}.jpg`); }
await b.sleep(900);
const cover = await b.ev(`({inked:document.querySelector('.me').classList.contains('inked'),canvasLeft:document.querySelectorAll('.me canvas').length,imgOpacity:getComputedStyle(document.querySelector('.me img')).opacity})`);
console.log("cover after 3.7s:", JSON.stringify(cover));
// scroll: how many blocks are revealed before and after
const before = await b.ev(`document.querySelectorAll('.rv.in').length`);
await b.ev(`(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}})()`);
await b.sleep(600);
console.log("reveals:", before, "at load ->", await b.ev(`document.querySelectorAll('.rv.in').length`), "of", await b.ev(`document.querySelectorAll('.rv').length`), "after scrolling the page");
// drag a print on the desk with real mouse events
await b.ev(`document.querySelector('[data-desk]').scrollIntoView({block:'center'})`); await b.sleep(700);
const r = await b.ev(`(()=>{const p=document.querySelector('.desk .d2').getBoundingClientRect();return {x:p.x+p.width/2,y:p.y+p.height/2,can:document.querySelector('.desk').classList.contains('can-drag')}})()`);
await b.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: r.x, y: r.y });
await b.send("Input.dispatchMouseEvent", { type: "mousePressed", x: r.x, y: r.y, button: "left", clickCount: 1 });
for (let i = 1; i <= 8; i++) await b.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: r.x + i * 15, y: r.y + i * 6, button: "left", buttons: 1 });
await snap("motion-desk-held.jpg");
await b.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: r.x + 120, y: r.y + 48, button: "left", clickCount: 1 });
const after = await b.ev(`(()=>{const p=document.querySelector('.desk .d2');return {dx:p.style.getPropertyValue('--dx'),dy:p.style.getPropertyValue('--dy'),x:Math.round(p.getBoundingClientRect().x+p.getBoundingClientRect().width/2)}})()`);
console.log("desk: draggable =", r.can, "| print moved from x", Math.round(r.x), "to", after.x, JSON.stringify(after));
b.close(); srv.close(); process.exit(0);
