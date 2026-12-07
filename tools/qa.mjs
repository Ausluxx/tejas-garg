// Layout, accessibility and behaviour checks on the built site, in a real browser.
//   node tools/qa.mjs            all pages, all widths
//   node tools/qa.mjs --json     also write docs/qa-results.json
// Exit code 1 if anything fails. Nothing here is estimated: every line is measured.
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { launch, serve, ROOT } from "./browser.mjs";

const WIDTHS = [320, 375, 430, 768, 1024, 1440, 1920];
const PAGES = ["index.html", "projects.html", ...readdirSync(join(ROOT, "work")).filter((f) => f.endsWith(".html")).map((f) => "work/" + f), "404.html"];
const fails = []; const notes = [];
const fail = (page, w, msg) => { fails.push(`${page} @${w}: ${msg}`); };

// Runs inside the page. Returns a list of problems.
const IN_PAGE = `(async () => {
  const out = [];
  document.querySelectorAll('.rv').forEach(e => e.classList.add('in'));
  document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager');
  await Promise.all([...document.images].map(i => i.decode().catch(() => 0)));
  await new Promise(r => setTimeout(r, 250));
  const W = innerWidth, de = document.documentElement;

  // 1. no sideways scrolling
  if (de.scrollWidth > W + 1) {
    const off = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > W + 1) && !e.closest('.cover, .desk, .menu'); }).slice(0, 4).map(e => e.tagName.toLowerCase() + '.' + e.className);
    out.push('sideways overflow: page is ' + de.scrollWidth + 'px wide in a ' + W + 'px window (' + off.join(', ') + ')');
  }
  // 2. text that spills out of its own box (drawings are aria-hidden decoration, so they are set aside while measuring)
  const ddOff = document.createElement('style'); ddOff.textContent = '.dd{display:none!important}'; document.head.appendChild(ddOff);
  for (const e of document.querySelectorAll('h1,h2,h3,p,li,dt,dd,a,span,button,figcaption')) {
    if (e.closest('.sr, .skip, .menu, .preview') || !e.offsetParent || e.querySelector('.print, .shot')) continue;
    if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline' && e.clientWidth > 0) out.push('text spills: "' + e.textContent.trim().slice(0, 40) + '" (' + e.scrollWidth + ' in ' + e.clientWidth + ')');
    const r = e.getBoundingClientRect();
    if (r.width && (r.right > W + 1 || r.left < -1) && !e.closest('.cover, .desk')) out.push('off-screen text: "' + e.textContent.trim().slice(0, 40) + '"');
  }
  ddOff.remove();
  // 3. images
  for (const i of document.images) {
    if (!i.naturalWidth) out.push('broken image: ' + i.getAttribute('src'));
    if (!i.hasAttribute('alt')) out.push('image without alt: ' + i.getAttribute('src'));
    if (!i.getAttribute('width') || !i.getAttribute('height')) out.push('image without width/height: ' + i.getAttribute('src'));
  }
  // 4. headings
  const hs = [...document.querySelectorAll('h1,h2,h3,h4')].map(h => +h.tagName[1]);
  if (hs.filter(h => h === 1).length !== 1) out.push('expected exactly one h1, found ' + hs.filter(h => h === 1).length);
  hs.reduce((p, h) => { if (h > p + 1) out.push('heading level skips from h' + p + ' to h' + h); return h; }, 0);
  // 5. tap targets on touch widths (WCAG 2.2 target size minimum is 24px; we hold standalone controls to 40)
  if (W < 900) for (const e of document.querySelectorAll('.btn, .chip, .burger, .c-links a, .back-link, .mail, .cover .textlink, .row, .more a, .case-nav a')) {
    if (!e.offsetParent || e.closest('.menu')) continue;
    const r = e.getBoundingClientRect(); if (r.height < 40) out.push('small tap target (' + Math.round(r.height) + 'px): "' + e.textContent.trim().slice(0, 30) + '"');
  }
  // 6. colour contrast of every piece of visible text (WCAG AA: 4.5, or 3 for large text)
  const parse = c => { const m = c.match(/[0-9.]+/g); if (!m) return null; let [r, g, b, a] = m.map(Number); if (c.startsWith('color(')) { r *= 255; g *= 255; b *= 255; } return [r, g, b, a === undefined ? 1 : a]; };
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const over = (top, under) => { const a = top[3]; return [0, 1, 2].map(i => top[i] * a + under[i] * (1 - a)).concat(1); };
  const bgOf = el => { const stack = []; for (let n = el; n && n.nodeType === 1; n = n.parentElement) { const cs = getComputedStyle(n); if (n.tagName === 'MARK') stack.push([242, 217, 74, 1]); const c = parse(cs.backgroundColor); if (c && c[3] > 0) stack.push(c); if ((c && c[3] === 1) || n.matches('.nav')) break; } let base = el.closest('.nav.on-cover') ? [14, 42, 32, 1] : [243, 238, 225, 1]; for (const c of stack.reverse()) base = over(c, base); return base; };
  const seen = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode, el = t.parentElement;
    if (!t.textContent.trim() || !el.offsetParent || el.closest('.sr, .skip, script, style, .menu, .pv:not(.on)')) continue;
    const cs = getComputedStyle(el); if (+cs.opacity === 0 || cs.visibility === 'hidden') continue;
    const fg0 = parse(cs.color); if (!fg0) continue;
    const bg = bgOf(el), fg = over(fg0, bg);
    const L1 = lum(fg), L2 = lum(bg), ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
    const px = parseFloat(cs.fontSize), big = px >= 24 || (px >= 18.66 && +cs.fontWeight >= 700);
    if (ratio < (big ? 3 : 4.5)) { const k = el.className + '|' + cs.color + '|' + bg.join(); if (!seen.has(k)) { seen.add(k); out.push('low contrast ' + ratio.toFixed(2) + ' (' + Math.round(px) + 'px): "' + t.textContent.trim().slice(0, 36) + '" .' + el.className); } }
  }
  // 7. every control has a name
  for (const e of document.querySelectorAll('a[href], button')) { if (e.getAttribute('aria-hidden') === 'true') continue; const name = (e.getAttribute('aria-label') || e.textContent || '').trim(); if (!name) out.push('control with no name: ' + e.outerHTML.slice(0, 80)); }
  // 8. the name on the cover stays fully inside the window
  const nm = document.querySelector('.name'); if (nm) for (const s of nm.children) { const r = s.getBoundingClientRect(); if (r.left < 0 || r.right > W) out.push('cover name clipped: ' + s.textContent + ' ' + Math.round(r.left) + '..' + Math.round(r.right)); }
  return out;
})()`;

const srv = await serve();
const b = await launch();
const guard = setTimeout(() => { console.log("timed out"); b.close(); srv.close(); process.exit(2); }, 420000);
await b.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });

for (const page of PAGES) {
  for (const w of WIDTHS) {
    await b.size(w, w < 700 ? 780 : w < 1100 ? 1000 : 900);
    await b.go(srv.url + page, 250);
    for (const m of await b.ev(IN_PAGE)) fail(page, w, m);
    for (const e of b.events) {
      if (e.method === "Runtime.exceptionThrown") fail(page, w, "script error: " + (e.params.exceptionDetails.exception?.description || e.params.exceptionDetails.text).slice(0, 140));
      if (e.method === "Log.entryAdded" && e.params.entry.level === "error") fail(page, w, "console error: " + e.params.entry.text.slice(0, 140) + " " + (e.params.entry.url || ""));
      if (e.method === "Network.loadingFailed" && !e.params.canceled) fail(page, w, "request failed: " + e.params.errorText);
    }
  }
  process.stdout.write(".");
}
console.log("");

// --- behaviour checks on the homepage and projects page ---
await b.size(375, 780); await b.go(srv.url + "index.html", 300);
// phone menu opens, traps the page behind it, closes on Escape
const menu = await b.ev(`(async()=>{const bt=document.querySelector('[data-burger]');bt.click();await new Promise(r=>setTimeout(r,350));const m=document.querySelector('.menu');const open=getComputedStyle(m).visibility==='visible'&&bt.getAttribute('aria-expanded')==='true'&&document.querySelector('#main').inert;document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));await new Promise(r=>setTimeout(r,350));return [open,getComputedStyle(m).visibility,bt.getAttribute('aria-expanded')]})()`);
if (!(menu[0] && menu[1] === "hidden" && menu[2] === "false")) fail("index.html", 375, "phone menu did not open and close correctly: " + JSON.stringify(menu));
notes.push("phone menu: opens, sets aria-expanded, makes the page behind inert, closes on Escape");

await b.size(1440, 900); await b.go(srv.url + "projects.html", 300);
const filt = await b.ev(`(async()=>{const res={};for(const bt of document.querySelectorAll('[data-filter]')){bt.click();await new Promise(r=>setTimeout(r,450));res[bt.dataset.filter]=[...document.querySelectorAll('[data-rows] li')].filter(l=>!l.hidden).length;}return res})()`);
if (!(filt.all === 9 && filt.markets === 3 && filt.valuation === 2 && filt.product === 2 && filt.building === 2)) fail("projects.html", 1440, "filters wrong: " + JSON.stringify(filt));
notes.push("project filters: " + JSON.stringify(filt));

// keyboard: first stops on the homepage
await b.go(srv.url + "index.html", 300);
const tabs = [];
for (let i = 0; i < 12; i++) { await b.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 }); await b.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 }); tabs.push(await b.ev(`(()=>{const a=document.activeElement;const o=getComputedStyle(a).outlineStyle;return (a.textContent||'').trim().replace(/\\s+/g,' ').slice(0,22)+(o==='none'?' [NO FOCUS RING]':'')})()`)); }
if (tabs[0] !== "Skip to content") fail("index.html", 1440, "first Tab stop is not the skip link: " + tabs[0]);
if (tabs.some((t) => t.includes("NO FOCUS RING"))) fail("index.html", 1440, "a focused control has no visible focus ring: " + tabs.filter((t) => t.includes("NO FOCUS")).join(" | "));
notes.push("keyboard order: " + tabs.join(" > "));

// reduced motion: nothing is still animating a second after load
const running = await b.ev(`new Promise(r=>setTimeout(()=>r(document.getAnimations().filter(a=>a.playState==='running').length),1200))`);
if (running) fail("index.html", 1440, running + " animation(s) still running under prefers-reduced-motion");
notes.push("reduced motion: " + running + " running animations after load");

// no JavaScript: all content is visible and the links are reachable
await b.send("Emulation.setScriptExecutionDisabled", { value: true });
for (const [page, w] of [["index.html", 1440], ["index.html", 375], ["projects.html", 1440]]) {
  await b.size(w, 900); await b.send("Page.navigate", { url: srv.url + page }); await b.sleep(1500);
  await b.send("Emulation.setScriptExecutionDisabled", { value: false });
  const r = await b.ev(`(()=>{const hid=[...document.querySelectorAll('.rv')].filter(e=>+getComputedStyle(e).opacity<1).length;const nav=[...document.querySelectorAll('.menu a')].filter(a=>a.offsetParent&&getComputedStyle(a).visibility==='visible').length;return {hasJs:document.documentElement.classList.contains('js'),hidden:hid,navLinks:nav,rows:document.querySelectorAll('[data-rows] li').length}})()`);
  if (r.hasJs || r.hidden || r.navLinks < 6) fail(page, w, "without JavaScript: " + JSON.stringify(r));
  notes.push(`no JavaScript, ${page} @${w}: ${r.hidden} hidden blocks, ${r.navLinks} nav links visible`);
  await b.send("Emulation.setScriptExecutionDisabled", { value: true });
}
await b.send("Emulation.setScriptExecutionDisabled", { value: false });

clearTimeout(guard); b.close(); srv.close();
console.log(`${PAGES.length} pages x ${WIDTHS.length} widths checked`);
for (const n of notes) console.log("  ok  " + n);
if (process.argv.includes("--json")) writeFileSync(join(ROOT, "docs", "qa-results.json"), JSON.stringify({ pages: PAGES, widths: WIDTHS, notes, fails }, null, 1));
if (fails.length) { console.log(`\n${fails.length} FAILURES`); for (const f of fails) console.log("  x  " + f); process.exit(1); }
console.log("\nall checks passed"); process.exit(0);
