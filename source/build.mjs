// Builds the static site into the v2 folder. No dependencies.
//   node source/build.mjs
// Reads the words from source/content/, wraps them in source/templates/,
// and writes index.html, projects.html, work/*.html, 404.html and sitemap.xml.
import { writeFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { site, projectsPage } from "./content/site.mjs";
import { projects } from "./content/projects.mjs";
import { layout } from "./templates/parts.mjs";
import { home, jsonld } from "./templates/home.mjs";
import { projectsIndex, projectPage, notFound } from "./templates/projects.mjs";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..");

// PREVIEW=0 node source/build.mjs builds the go-live version (indexable) without editing site.mjs.
if (process.env.PREVIEW === "0") site.preview = false;

// A bare "&" in the words becomes "&amp;" so the HTML stays valid. Scripts are left alone.
const amp = (html) => html.split(/(<script[\s\S]*?<\/script>)/).map((part, i) => (i % 2 ? part : part.replace(/&(?!#?\w+;)/g, "&amp;"))).join("");
const write = (path, html) => { writeFileSync(join(OUT, path), amp(html)); console.log("wrote", path); };

// A phone number must never reach the public site.
const guard = (html, path) => { if (/\+91|\b9\d{9}\b/.test(html.replace(/<script[\s\S]*?<\/script>/g, ""))) throw new Error(`Possible phone number in ${path}. Remove it before publishing.`); return html; };

const pages = [];
const page = (path, opts) => { pages.push(path); write(path, guard(layout({ path: path === "index.html" ? "" : path, ...opts }), path)); };

page("index.html", { root: "", page: "home", title: site.title, description: site.description, body: home(), ogType: "profile", jsonld: jsonld() });
page("projects.html", { root: "", page: "projects", title: projectsPage.title, description: projectsPage.description, body: projectsIndex() });

mkdirSync(join(OUT, "work"), { recursive: true });
for (const f of readdirSync(join(OUT, "work"))) if (f.endsWith(".html")) rmSync(join(OUT, "work", f));
for (const p of projects) {
  page(`work/${p.slug}.html`, {
    root: "../", page: "case",
    title: `${p.name} · Tejas Garg`,
    description: `${p.question} ${p.kind}.`,
    body: projectPage(p), ogType: "article",
  });
}

write("404.html", layout({ root: "", page: "nf", path: "404.html", title: "Page not found · Tejas Garg", description: "This page isn’t here.", body: notFound() }).replace('<meta name="robots" content="noindex">\n', "").replace("<title>", `<meta name="robots" content="noindex">\n<base href="${new URL(site.url).pathname}">\n<title>`));

writeFileSync(join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site.url}${p === "index.html" ? "" : p}</loc></url>`).join("\n")}
</urlset>
`);
writeFileSync(join(OUT, ".nojekyll"), "");
console.log(`built ${pages.length + 1} pages${site.preview ? " (preview: noindex)" : ""}`);
