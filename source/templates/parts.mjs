// Shared pieces every page uses: the <head>, the navigation, pictures, icons.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { site } from "../content/site.mjs";

// A short fingerprint of each file, added to its link, so browsers fetch a new
// version the moment the file changes instead of using a stale saved copy.
const version = (rel) => createHash("sha1").update(readFileSync(new URL("../../" + rel, import.meta.url))).digest("hex").slice(0, 8);
const cssV = version("assets/css/style.css"), jsV = version("assets/js/main.js");

const sizes = JSON.parse(readFileSync(new URL("../content/images.json", import.meta.url), "utf8"));

export const attr = (s) => String(s).replace(/"/g, "&quot;");
const isOut = (h) => /^(https?:|mailto:)/.test(h);
/** Turn a root-relative href from the content files into one that works from this page. */
export const href = (root, h, home = false) => (isOut(h) ? h : h.startsWith("#") ? (home ? h : `${root}index.html${h}`) : root + h);
export const ext = (h) => (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : "");

// Icon geometry from Lucide (ISC licence), drawn inline so there is no icon font or request.
const paths = {
  out: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  left: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  down: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
};
export const icon = (n) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[n]}</svg>`;
export const linkIcon = (h) => icon(/^https?:/.test(h) ? "out" : /\.pdf$/.test(h) ? "down" : "right");

/** The big TG on the back cover. The script draws it in as if with a pen (a
 *  nib dot follows the stroke); without the script it simply shows. Anything
 *  passed in (the seated photo) shares its column, so both sit on one centre line. */
export const seal = (inner = "") => `<div class="seal-col">${inner}<svg class="seal" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path class="seal-g" pathLength="1" d="M4 14H31A13.5 13.5 0 1 0 44.5 27.5H36V33"/><path class="seal-t" pathLength="1" d="M14 14V44"/><circle class="nib" r="1.9" cx="4" cy="14"/></svg></div>`;

export const tg = (cls = "tg") => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path pathLength="1" d="M4 14H31A13.5 13.5 0 1 0 44.5 27.5H36V33"/><path pathLength="1" d="M14 14V44"/></svg>`;

/** A responsive <img> from assets/img: name + widths -> src, srcset, real width/height. */
export function img(root, name, widths, alt, sizesAttr, { eager = false, cls = "" } = {}) {
  const big = Math.max(...widths);
  const dim = sizes[`img/${name}-${big}.webp`];
  if (!dim) throw new Error(`No image assets/img/${name}-${big}.webp. Run: python tools/images.py`);
  const set = [...widths].sort((a, b) => a - b).map((w) => `${root}assets/img/${name}-${w}.webp ${sizes[`img/${name}-${w}.webp`][0]}w`).join(", ");
  return `<img${cls ? ` class="${cls}"` : ""} src="${root}assets/img/${name}-${big}.webp" srcset="${set}" sizes="${sizesAttr}" width="${dim[0]}" height="${dim[1]}" alt="${attr(alt)}" ${eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'}>`;
}

export function shot(root, file, alt, { eager = false } = {}) {
  const dim = sizes[`projects/${file}`];
  if (!dim) throw new Error(`No image assets/projects/${file}`);
  return `<img src="${root}assets/projects/${file}" width="${dim[0]}" height="${dim[1]}" alt="${attr(alt)}" ${eager ? 'decoding="async"' : 'loading="lazy" decoding="async"'}>`;
}

/** A taped photo print with a handwritten caption. */
export const print = (root, p, sizesAttr, cls = "") =>
  `<figure class="print ${cls}"><span class="tape" aria-hidden="true"></span>${img(root, p.img, p.sizes, p.alt, sizesAttr)}<figcaption class="hand">${p.cap}</figcaption></figure>`;

const nav = (root, page) => {
  const home = page === "home";
  const l = (h, t, cur = false) => `<a href="${href(root, h, home)}"${cur ? ' aria-current="page"' : ""}>${t}</a>`;
  return `<header class="nav${home ? " on-cover" : ""}" data-nav>
  <div class="nav-in">
    <a class="brand" href="${home ? "#top" : root + "index.html"}" aria-label="Tejas Garg, ${home ? "back to top" : "home"}">${tg()}<span>Tejas Garg</span></a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="menu" data-burger>Menu</button>
    <nav id="menu" class="menu" aria-label="Primary">
      ${l("#about", "About")}
      ${l("#experience", "Experience")}
      ${l("#leadership", "Leadership")}
      ${home ? l("#work", "Work") : `<a href="${root}projects.html"${page === "projects" ? ' aria-current="page"' : ""}>Work</a>`}
      ${l("#outside", "Outside")}
      ${l("#contact", "Contact")}
      <a class="btn btn-sm" href="${root}${site.resume}" download>Résumé ${icon("down")}</a>
    </nav>
  </div>
</header>`;
};

export const contactLinks = (root) => `<div class="c-links">
        <button class="copy-mail" type="button" data-copy="${site.email}" hidden>Copy email</button>
        <a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn ${icon("out")}</a>
        <a href="${site.github}" target="_blank" rel="noopener">GitHub ${icon("out")}</a>
        <a href="${root}${site.resume}" download>Résumé, PDF ${icon("down")}</a>
      </div>`;

export const footer = () => `<footer class="foot">
        <span class="brand">${tg()}<span>Tejas Garg</span></span>
        <p>${site.footnote}</p>
        <span>© 2026, New Delhi</span>
      </footer>`;

/** The whole document around a page body. */
export function layout({ root, page, path, title, description, body, ogType = "website", jsonld = "" }) {
  const canonical = site.url + path;
  const og = site.url + "assets/og.jpg";
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${attr(description)}">
<meta name="author" content="Tejas Garg">
${site.preview ? '<meta name="robots" content="noindex">\n' : ""}<meta name="theme-color" content="${page === "home" ? "#0e2a20" : "#f3eee1"}">
<link rel="canonical" href="${canonical}">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Tejas Garg">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Tejas Garg, Economics and Finance, Shiv Nadar University">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${og}">
${jsonld}<link rel="preload" href="${root}assets/fonts/mona-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/css/style.css?v=${cssV}">
<script>
  /* Scroll reveals only hide content once the script layer is confirmed running.
     If it has not started within 2.5s, everything is shown as plain content. */
  document.documentElement.classList.add('js');
  setTimeout(function () { if (!window.__tg) document.documentElement.classList.remove('js'); }, 2500);
</script>
</head>
<body class="p-${page}">
<a class="skip" href="#main">Skip to content</a>
${nav(root, page)}
<main id="main">
${body}
</main>
<script src="${root}assets/js/main.js?v=${jsV}" defer></script>
</body>
</html>
`;
}
