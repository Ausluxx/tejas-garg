// Screenshots of the built site.
//   node tools/shoot.mjs                      every page at 1440 and 375, into docs/screenshots/
//   node tools/shoot.mjs index.html 1440 out.jpg [--fold] [--y=1200]
// Captures with reduced motion so nothing is caught mid-animation, and tiles tall pages.
import { writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { launch, serve, ROOT } from "./browser.mjs";

const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const flag = (n) => process.argv.find((a) => a.startsWith("--" + n));
const fold = !!flag("fold"), motion = !!flag("motion");
const y0 = +(flag("y")?.split("=")[1] ?? 0);

const srv = await serve();
const b = await launch();
const stop = setTimeout(() => { b.close(); srv.close(); process.exit(2); }, 240000);
if (!motion) await b.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });

async function shot(page, width, out, height = width < 700 ? 812 : 900) {
  await b.size(width, height);
  await b.go(srv.url + page, motion ? 2600 : 700);
  await b.ev("document.querySelectorAll('.rv').forEach(e=>e.classList.add('in')); document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager'); Promise.all([...document.images].map(i=>i.decode().catch(()=>0))).then(()=>1)");
  await b.sleep(400);
  if (y0) { await b.ev(`scrollTo(0,${y0})`); await b.sleep(500); }
  const full = await b.ev("Math.ceil(document.documentElement.scrollHeight)");
  // Full page: make the window as tall as the page and photograph that, so
  // fixed and sticky elements land where a reader would see them at the top.
  if (!fold) { await b.size(width, Math.min(full, 16000)); await b.sleep(500); }
  const r = await b.send("Page.captureScreenshot", { format: out.endsWith(".png") ? "png" : "jpeg", quality: 80 });
  writeFileSync(out, Buffer.from(r.data, "base64"));
  console.log(out, `${width}x${fold ? height : full}`);
}

if (args.length >= 3) {
  await shot(args[0], +args[1], args[2], +(args[3] ?? 0) || undefined);
} else {
  const dir = join(ROOT, "docs", "screenshots"); mkdirSync(dir, { recursive: true });
  const pages = ["index.html", "projects.html", ...readdirSync(join(ROOT, "work")).filter((f) => f.endsWith(".html")).map((f) => "work/" + f)];
  for (const p of pages) for (const w of [1440, 375]) await shot(p, w, join(dir, `${p.replace(/\//g, "-").replace(".html", "")}-${w}.jpg`));
}
clearTimeout(stop); b.close(); srv.close(); process.exit(0);
