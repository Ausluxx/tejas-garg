// Runs Google Lighthouse against the local build and prints the four category scores.
//   node tools/lighthouse.mjs [page ...]        (default: index.html projects.html work/spacex-dcf.html)
// Lighthouse is fetched on demand with npx (free, Apache-2.0); nothing is added to the project.
// Scores come from a local server with Lighthouse's simulated slow-4G phone, so they are a
// lab measurement, not a field one. The build's "noindex" preview flag lowers the SEO score
// until site.preview is set to false.
import { spawn } from "node:child_process";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { serve, ROOT } from "./browser.mjs";
const pages = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const desktop = process.argv.includes("--desktop");
const list = pages.length ? pages : ["index.html", "projects.html", "work/spacex-dcf.html"];
const edge = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find(existsSync);
const srv = await serve();
const outDir = join(ROOT, "docs", "lighthouse"); mkdirSync(outDir, { recursive: true });
for (const p of list) {
  const out = join(outDir, p.replace(/[\/.]/g, "-") + (desktop ? "-desktop" : "-mobile") + ".json");
  // async on purpose: a blocking call would freeze the local server Lighthouse is loading from
  const err = await new Promise((done) => {
    const child = spawn("npx", ["--yes", "lighthouse@12", `"${srv.url + p}"`, "--quiet", "--output=json", `--output-path="${out}"`, '--chrome-flags="--headless=new --disable-gpu"', desktop ? "--preset=desktop" : ""], { shell: true, env: { ...process.env, ...(edge && !process.env.CHROME_PATH ? { CHROME_PATH: edge } : {}) } });
    let text = ""; child.stderr.on("data", (d) => (text += d));
    const t = setTimeout(() => child.kill(), 240000);
    child.on("exit", () => { clearTimeout(t); done(text); });
  });
  if (!existsSync(out)) { console.log(p, "Lighthouse did not produce a report.", err.slice(-400)); continue; }
  const j = JSON.parse(readFileSync(out, "utf8")), c = j.categories, a = j.audits;
  console.log(`${p} (${desktop ? "desktop" : "phone"}): performance ${Math.round(c.performance.score * 100)} · accessibility ${Math.round(c.accessibility.score * 100)} · best practices ${Math.round(c["best-practices"].score * 100)} · SEO ${Math.round(c.seo.score * 100)}  |  LCP ${a["largest-contentful-paint"].displayValue}, CLS ${a["cumulative-layout-shift"].displayValue}, TBT ${a["total-blocking-time"].displayValue}`);
  for (const k of ["accessibility", "best-practices", "seo", "performance"]) for (const ref of c[k].auditRefs) { const au = a[ref.id]; if (au.score !== null && au.score < 0.9 && ref.weight > 0) console.log(`    ${k}: ${au.title} (${au.displayValue || "fail"})`); }
}
srv.close(); process.exit(0);
