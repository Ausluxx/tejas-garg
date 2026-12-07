// Link checker.
//   node tools/links.mjs            internal links and anchors (offline)
//   node tools/links.mjs --external also request every outside link once
// Internal: every href/src must point at a file that exists, and every #anchor at a real id.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname, normalize, sep } from "node:path";
import { ROOT } from "./browser.mjs";
import { site } from "../source/content/site.mjs";

const pages = ["index.html", "projects.html", "404.html", ...readdirSync(join(ROOT, "work")).filter((f) => f.endsWith(".html")).map((f) => "work/" + f)];
const html = Object.fromEntries(pages.map((p) => [p, readFileSync(join(ROOT, p), "utf8")]));
const ids = Object.fromEntries(pages.map((p) => [p, new Set([...html[p].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const bad = []; const external = new Map(); let n = 0;

for (const p of pages) {
  const base = p === "404.html" ? "" : dirname(p) === "." ? "" : dirname(p) + "/";
  for (const m of html[p].matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = m[1].replace(/&amp;/g, "&");
    if (/^(mailto:|data:)/.test(u)) continue;
    if (/^https?:/.test(u)) { if (!u.startsWith(site.url)) { if (!external.has(u)) external.set(u, []); external.get(u).push(p); } continue; }
    n++;
    // a ?v= version tag is not part of the file name
    const path = u.split(/[?#]/)[0], hash = u.split("#")[1] || "";
    const target = path ? normalize(join(base, path)).split(sep).join("/") : p;
    if (path.startsWith("/")) { if (p !== "404.html") bad.push(`${p}: absolute path ${u}`); continue; }
    if (!existsSync(join(ROOT, target))) { bad.push(`${p}: missing file ${u}`); continue; }
    if (hash && target.endsWith(".html") && !ids[target]?.has(hash)) bad.push(`${p}: no #${hash} in ${target}`);
  }
  for (const m of html[p].matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(",")) { n++; const f = part.trim().split(" ")[0]; if (!existsSync(join(ROOT, normalize(join(base, f))))) bad.push(`${p}: missing srcset file ${f}`); }
}
console.log(`${n} internal references checked across ${pages.length} pages: ${bad.length ? bad.length + " broken" : "all resolve"}`);
bad.forEach((b) => console.log("  x  " + b));

if (process.argv.includes("--external")) {
  console.log(`\n${external.size} outside links:`);
  for (const [u] of external) {
    let line;
    try {
      const r = await fetch(u, { redirect: "follow", signal: AbortSignal.timeout(20000), headers: { "user-agent": "Mozilla/5.0 (link check)", accept: "text/html,*/*" } });
      line = `${r.status}  ${u}${r.url !== u ? "  ->  " + r.url.slice(0, 90) : ""}`;
    } catch (e) { line = `ERR  ${u}  (${e.name})`; }
    console.log("  " + line);
  }
}
process.exit(bad.length ? 1 : 0);
