// projects.html (the list) and work/<slug>.html (one page per project).
import { site, projectsPage as P, exploring } from "../content/site.mjs";
import { projects } from "../content/projects.mjs";
import { covers } from "./doodles.mjs";
import { href, ext, icon, linkIcon, tg, seal, shot, contactLinks, footer } from "./parts.mjs";

const closing = (root, heading, lead) => `
  <section class="back back-short" aria-labelledby="close-h">
    <div class="wrap">
      <div class="back-grid">
        <div>
          <h2 class="h2 big rv" id="close-h">${heading}</h2>
          <p class="lead rv">${lead}</p>
          <a class="mail rv" href="mailto:${site.email}">${site.email} ${icon("out")}</a>
          ${contactLinks(root)}
        </div>
        ${seal()}
      </div>
      ${footer()}
    </div>
  </section>`;

const status = (p) => (p.building ? `<span class="hand status-hand">in development</span>` : `<span class="status">${p.status}</span>`);

export function projectsIndex() {
  const root = "";
  return `
  <section class="ph">
    <div class="wrap">
      <h1 class="display enter">${P.heading}</h1>
      <p class="lead enter e2">${P.lead}</p>
    </div>
  </section>

  <section class="plist" aria-label="All projects">
    <div class="wrap">
      <div class="filters enter e3" role="group" aria-label="Filter projects" data-filters>
        ${P.filters.map(([k, t], i) => `<button type="button" class="chip" data-filter="${k}" aria-pressed="${i === 0}">${t}</button>`).join("\n        ")}
      </div>
      <p class="sr" aria-live="polite" data-count></p>
      <div class="plist-grid">
        <ol class="rows" data-rows>
          ${projects.map((p) => `<li data-group="${p.group}" data-slug="${p.slug}">
            <a class="row" href="work/${p.slug}.html">
              <span class="row-name">${p.name}</span>
              <span class="row-q">${p.question}</span>
              <span class="row-meta"><span>${p.kind}</span>${status(p)}</span>
              ${icon("right")}
            </a>
          </li>`).join("\n          ")}
        </ol>
        <div class="preview" aria-hidden="true" data-preview>
          ${projects.map((p, i) => `<div class="pv${i === 0 ? " on" : ""}" data-for="${p.slug}">${
            p.images?.length
              ? `<span class="tape"></span>${shot(root, p.images[0].file, "")}`
              : covers[p.slug] ? covers[p.slug]() : `<p class="pv-q">${p.question}</p>${p.building ? '<p class="hand">in development</p>' : ""}`
          }</div>`).join("\n          ")}
        </div>
      </div>
    </div>
  </section>

  <section class="sec" id="writing" aria-labelledby="w-h">
    <div class="wrap writing">
      <div class="rv">
        <h2 class="h3" id="w-h">Also written</h2>
        <p>Research and strategy pieces, on LinkedIn</p>
      </div>
      <ul class="wlist rv">
        ${exploring.writing.map((w) => `<li><a href="${w.href}" target="_blank" rel="noopener"><span class="w-title">${w.title}</span><span class="w-text">${w.text}</span><span class="w-kind">${w.kind} ${icon("out")}</span></a></li>`).join("\n        ")}
      </ul>
    </div>
  </section>
${closing(root, P.closeHeading, P.closeLead)}`;
}

const bars = (b) => `<figure class="bars rv">
        <figcaption>${b.caption}</figcaption>
        ${b.rows.map(([label, w, val, kind]) => `<div class="bar${kind ? " " + kind : ""}"><span class="bar-label">${label}</span><span class="bar-fill" style="--w:${w}%"></span><span class="bar-val">${val}</span></div>`).join("\n        ")}
      </figure>`;

export function projectPage(p) {
  const root = "../";
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const [first, ...rest] = p.images ?? [];
  const fig = (im, eager) => `<figure class="case-shot ${eager ? "enter e3" : "rv"}${im.light ? " shot-light" : ""}"><span class="tape" aria-hidden="true"></span>${shot(root, im.file, im.alt, { eager })}<figcaption>${im.cap}</figcaption></figure>`;
  return `
  <article class="case" aria-labelledby="case-h">
    <header class="case-head">
      <div class="wrap enter">
        <a class="back-link" href="../projects.html">${icon("left")} All projects</a>
        <p class="kind">${p.kind}</p>
        <h1 class="display" id="case-h" style="view-transition-name:case-title">${p.name}</h1>
        <p class="case-q">${p.question}</p>
        <div class="case-meta">
          ${status(p)}
          ${p.links.map(([t, u]) => `<a class="link" href="${href(root, u)}"${ext(u)}>${t} ${linkIcon(u)}</a>`).join("\n          ")}
        </div>
      </div>
    </header>
    ${first ? `<div class="wrap">${fig(first, true)}</div>` : covers[p.slug] ? `<div class="wrap"><figure class="case-shot case-cover enter e3" aria-hidden="true">${covers[p.slug]()}</figure></div>` : ""}
    <div class="wrap case-body enter e3">
      <dl class="case-dl">
        ${p.sections.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("\n        ")}
      </dl>
      <aside class="case-side" aria-label="Key details">
        ${p.results ? `<dl class="results stack">${p.results.map(([k, v, n]) => `<div><dt>${k}</dt><dd><span class="num">${v}</span>${n ? `<span class="vs">${n}</span>` : ""}</dd></div>`).join("")}</dl>` : ""}
        <div class="concepts">
          <h2>Concepts</h2>
          <ul>${p.concepts.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
      </aside>
    </div>
    ${p.bars || rest.length ? `<div class="wrap case-more">
      ${p.bars ? bars(p.bars) : ""}
      ${rest.map((im) => fig(im, false)).join("\n      ")}
    </div>` : ""}
    ${p.fine ? `<div class="wrap"><p class="fine">${p.fine}</p></div>` : ""}
    <nav class="case-nav" aria-label="More projects">
      <div class="wrap">
        <a href="${prev.slug}.html"><span>${icon("left")} Previous</span><b>${prev.name}</b></a>
        <a href="${next.slug}.html"><span>Next ${icon("right")}</span><b>${next.name}</b></a>
      </div>
    </nav>
  </article>
${closing(root, P.closeHeading, P.closeLead)}`;
}

export const notFound = () => `
  <section class="ph nf">
    <div class="wrap">
      <h1 class="display">This page isn’t in the notebook.</h1>
      <p class="lead">The link may be old, or the page may have moved.</p>
      <div class="ctas"><a class="btn btn-ink" href="index.html">Back to the start ${icon("right")}</a><a class="btn btn-line dark" href="projects.html">See the projects</a></div>
    </div>
  </section>`;
