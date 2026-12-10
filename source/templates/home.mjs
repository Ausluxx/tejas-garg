// The homepage, section by section. Words come from content/site.mjs.
import * as c from "../content/site.mjs";
import * as dd from "./doodles.mjs";
import { projects } from "../content/projects.mjs";
import { attr, href, ext, icon, linkIcon, tg, seal, img, shot, print, contactLinks, footer } from "./parts.mjs";

const root = "";
const h = (x) => href(root, x, true);
const bySlug = (s) => {
  const p = projects.find((x) => x.slug === s);
  if (!p) throw new Error(`content/site.mjs names a project that is not in projects.mjs: ${s}`);
  return p;
};

const cover = () => `
  <section class="cover" id="top" aria-labelledby="name">
    <div class="cover-in">
      <h1 class="name" id="name"><span>Tejas</span> <span>Garg</span></h1>
      ${dd.contours("hero-contours")}
      ${dd.ticks()}
      <div class="me" data-print>${img(root, "me-sweater", [640, 1100], c.hero.photoAlt, "(max-width: 1023px) 80vw, 49vw", { eager: true })}</div>
      <div class="cover-a">
        <p class="thesis">${c.hero.thesis}</p>
        <p class="sub">${c.hero.sub}</p>
      </div>
      <div class="cover-b">
        <p class="cover-role">${c.site.role}</p>
        <div class="ctas">
          <a class="btn btn-hi" href="#work">View work ${icon("right")}</a>
          <a class="btn btn-line" href="${c.site.resume}" download>Download résumé ${icon("down")}</a>
          <a class="textlink" href="${c.site.linkedin}" target="_blank" rel="noopener">LinkedIn ${icon("out")}</a>
        </div>
      </div>
    </div>
  </section>`;

const about = () => `
  <section class="sec" id="about" aria-labelledby="about-h">
    ${dd.sticker(root, "tg")}
    <div class="wrap about">
      <div class="about-text">
        <h2 class="h2 rv" id="about-h">${c.about.heading.replace("spreadsheets", `<span class="ul-word">spreadsheets${dd.underline()}</span>`)}</h2>
        <div class="prose rv">${c.about.paragraphs.map((p) => `<p>${p}</p>`).join("")}</div>
      </div>
      <figure class="about-me rv">
        <span class="swatch" aria-hidden="true"></span>
        ${img(root, "me-cafe", [480, 800], c.about.photoAlt, "(max-width: 899px) 70vw, 400px")}
      </figure>
    </div>
  </section>`;

const numbers = () => `
  <section class="sec ledger" id="numbers" aria-labelledby="num-h">
    <div class="wrap">
      <div class="sec-head rv">
        <h2 class="h2" id="num-h">${c.numbers.heading}</h2>
        <p class="lead">${c.numbers.lead}</p>
      </div>
      <ul class="figs">
        ${c.numbers.items.map((n) => `<li class="rv">
          <p class="fig">${n.fig}${n.unit ? `<small>${n.unit}</small>` : ""}</p>
          <p class="what">${n.what}</p>
          <p class="src"><a href="${h(n.href)}">${icon("check")}${n.source}</a><span>${n.when}</span></p>
        </li>`).join("\n        ")}
      </ul>
    </div>
  </section>`;

const experience = () => `
  <section class="sec" id="experience" aria-labelledby="xp-h">
    <div class="wrap xp">
      <div class="xp-side">
        <h2 class="h2 rv" id="xp-h">${c.experience.heading}</h2>
        <p class="lead rv">${c.experience.lead}</p>
        <dl class="meta rv">${c.experience.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
        <figure class="xp-me rv">${img(root, "me-suit", [520, 900], c.experience.photoAlt, "(max-width: 899px) 56vw, 300px")}</figure>
      </div>
      <div class="xp-main">
        <ol class="streams">
          ${c.experience.streams.map((s) => `<li class="rv">
            <h3 class="h3">${s.name}</h3>
            <p class="stream-fig"><mark>${s.fig}</mark></p>
            <p>${s.text}</p>
          </li>`).join("\n          ")}
        </ol>
        <p class="sectors rv"><b>Sectors covered</b> ${c.experience.sectors.join(", ")}</p>
      </div>
    </div>
  </section>`;

const leadership = () => {
  const L = c.leadership;
  return `
  <section class="sec" id="leadership" aria-labelledby="lead-h">
    <div class="wrap">
      <div class="lead-head">
        <div>
          <h2 class="h2 rv" id="lead-h">${L.heading}</h2>
          <p class="lead rv">${L.lead}</p>
        </div>
        <div class="council-wrap">${print(root, L.councilPrint, "(max-width: 899px) 88vw, 440px", "rv tilt-r")}${dd.sticker(root, "megaphone")}</div>
      </div>
      <ol class="rail">
        ${L.roles.map((r) => `<li class="role rv${r.now ? " now" : ""}">
          <p class="role-when">${r.when}${r.now ? ' <span class="hand nowtag">now</span>' : ""}</p>
          <div class="role-body">
            <h3 class="h3">${r.title}</h3>
            <ul class="role-figs">${r.figs.map(([f, t]) => `<li><b>${f}</b> ${t}</li>`).join("")}</ul>
            <div class="role-text${r.print ? " has-print" : ""}">
              <div>${r.text.map((t) => `<p>${t}</p>`).join("")}</div>
              ${r.print ? print(root, r.print, "(max-width: 899px) 80vw, 320px", "tilt-l") : ""}
            </div>
          </div>
        </li>`).join("\n        ")}
      </ol>
      <div class="campus">
        <div>
          <h3 class="h3 rv">${L.campusHeading}</h3>
          <ul class="campus-list rv">
            ${L.campus.map(([org, what, when]) => `<li><span class="org">${org}</span><span class="what">${what}</span><span class="when">${when}</span></li>`).join("\n            ")}
          </ul>
        </div>
        ${print(root, L.stagePrint, "(max-width: 899px) 88vw, 400px", "rv tilt-r")}
      </div>
    </div>
  </section>`;
};

const feature = (slug, i) => {
  const p = bySlug(slug);
  const im = p.images[0];
  const page = `work/${p.slug}.html`;
  const res = (p.home?.results ?? []).map((k) => p.results[k]);
  return `<article class="feature${i % 2 ? " flip" : ""}" aria-labelledby="f-${p.slug}">
        <a class="shot rv${im.light ? " shot-light" : ""}" href="${page}" tabindex="-1" aria-hidden="true"><span class="tape"></span>${shot(root, im.file, "")}</a>
        <div class="feature-text rv">
          <p class="kind">${p.kind}</p>
          <h3 class="h3 feature-name" id="f-${p.slug}"><a href="${page}">${p.name}</a></h3>
          <p class="feature-q">${p.question}</p>
          <dl class="results">${res.map(([k, v, n]) => `<div><dt>${k}</dt><dd><span class="num">${v}</span>${n ? `<span class="vs">${n}</span>` : ""}</dd></div>`).join("")}</dl>
          <div class="links">
            <a class="link strong" href="${page}">Read the full write-up ${icon("right")}</a>
            ${p.links.slice(0, 2).map(([t, u]) => `<a class="link" href="${h(u)}"${ext(u)}>${t} ${linkIcon(u)}</a>`).join("\n            ")}
          </div>
          <p class="sr">${attr(im.alt)}</p>
        </div>
      </article>`;
};

const work = () => `
  <section class="sec" id="work" aria-labelledby="work-h">
    <div class="wrap">
      <div class="sec-head split rv">
        <div>
          <h2 class="h2" id="work-h">${c.work.heading}</h2>
          <p class="lead">${c.work.lead}</p>
        </div>
        <a class="link strong" href="projects.html">${c.work.allLabel} ${icon("right")}</a>
      </div>
      ${c.work.featured.map(feature).join("\n      ")}
      <ul class="more rv">
        ${projects.filter((p) => !c.work.featured.includes(p.slug)).map((p) => `<li><a href="work/${p.slug}.html"><span class="more-name">${p.name}</span><span class="more-kind">${p.building ? '<span class="hand">in development</span>' : p.kind.split(/, | \(/)[0]}</span>${icon("right")}</a></li>`).join("\n        ")}
      </ul>
    </div>
  </section>`;

const achievements = () => {
  const A = c.achievements;
  return `
  <section class="sec" id="achievements" aria-labelledby="ach-h">
    <div class="wrap award">
      <figure class="award-me rv">
        <span class="panel" aria-hidden="true"></span>
        ${dd.laurel()}
        ${dd.sticker(root, "burst")}
        ${img(root, "me-award", [520, 900], A.photoAlt, "(max-width: 899px) 78vw, 440px")}
      </figure>
      <div class="award-text">
        <h2 class="h2 big rv" id="ach-h">${A.heading}</h2>
        <p class="lead rv">${A.lead}</p>
        <p class="meta-line rv">${A.meta}</p>
        <ul class="honours rv">
          ${A.others.map((o) => `<li>${o.href ? `<a href="${h(o.href)}"><b>${o.name}</b>${icon("right")}</a>` : `<b>${o.name}</b>`}<span>${o.note}</span></li>`).join("\n          ")}
        </ul>
      </div>
    </div>
    <div class="wrap award-prints">
      ${print(root, A.prints[0], "(max-width: 899px) 88vw, 460px", "rv tilt-l")}
      ${print(root, A.prints[1], "(max-width: 899px) 60vw, 260px", "rv tilt-r")}
      ${print(root, A.prints[2], "(max-width: 899px) 88vw, 400px", "rv tilt-l2")}
    </div>
  </section>`;
};

const fineprint = () => `
  <section class="sec" id="credentials" aria-labelledby="fp-h">
    <div class="wrap">
      <div class="sec-head rv">
        <h2 class="h2" id="fp-h">${c.fineprint.heading}</h2>
        <p class="lead">${c.fineprint.lead}</p>
      </div>
      <div class="fineprint">
        ${c.fineprint.blocks.map((b) => `<div class="fp fp-${b.title.toLowerCase()} rv">
          <h3>${b.title}</h3>
          <ul>${b.items.map(([t, s]) => `<li>${t}${s ? `<span class="sub">${s}</span>` : ""}</li>`).join("")}</ul>
        </div>`).join("\n        ")}
      </div>
    </div>
  </section>`;

const exploring = () => {
  const E = c.exploring;
  return `
  <section class="sec" id="exploring" aria-labelledby="ex-h">
    <div class="wrap">
      <h2 class="h2 rv" id="ex-h">${E.heading}</h2>
      <div class="drafts">
        ${E.building.map(bySlug).map((p) => `<a class="draft rv" href="work/${p.slug}.html">
          <span class="hand">in development</span>
          <span class="draft-name">${p.name}</span>
          <span class="draft-q">${p.question}</span>
          <span class="draft-more">${p.sections[0][1]}</span>
          <span class="link">How it’s going ${icon("right")}</span>
        </a>`).join("\n        ")}
      </div>
      <div class="writing">
        <div class="rv">
          <h3 class="h3">${E.writingHeading}</h3>
          <p>${E.writingLead}</p>
        </div>
        <ul class="wlist rv">
          ${E.writing.map((w) => `<li><a href="${w.href}" target="_blank" rel="noopener"><span class="w-title">${w.title}</span><span class="w-text">${w.text}</span><span class="w-kind">${w.kind} ${icon("out")}</span></a></li>`).join("\n          ")}
        </ul>
      </div>
    </div>
  </section>`;
};

const outside = () => {
  const O = c.outside;
  const tilt = ["tilt-l", "tilt-r", "tilt-l2", "tilt-r"];
  return `
  <section class="sec" id="outside" aria-labelledby="out-h">
    <div class="wrap outside">
      <div class="outside-text">
        <h2 class="h2 rv" id="out-h">${O.heading}</h2>
        <p class="lead rv">${O.text}</p>
        <ul class="interests rv" aria-label="Interests">${O.interests.map((i) => `<li>${i}</li>`).join("")}</ul>
        <div class="doodle-row">${dd.sticker(root, "cat")}</div>
      </div>
      <div class="desk" data-desk>
        ${O.prints.map((p, i) => print(root, p, "(max-width: 899px) 44vw, 300px", `rv ${tilt[i % 4]} d${i + 1}`)).join("\n        ")}
        <p class="desk-hint hand" aria-hidden="true">drag the photos around</p>
        ${dd.sticker(root, "cursor")}
      </div>
    </div>
    <div class="wrap art">
      <h3 class="h3 rv">${O.art.heading}</h3>
      <ul class="art-row">
        ${O.art.pieces.map((p) => `<li class="rv ${p.img}"><figure>${img(root, p.img, [480, 900], p.alt, p.img === "art-samurai" || p.img === "art-valley" ? "(max-width: 899px) 92vw, 420px" : "(max-width: 899px) 46vw, 200px")}<figcaption class="hand">${p.cap}</figcaption></figure></li>`).join("\n        ")}
      </ul>
      <p class="art-foot rv">${O.art.text} <a class="link" href="${O.art.link[1]}" target="_blank" rel="noopener">${O.art.link[0]} ${icon("out")}</a></p>
    </div>
  </section>`;
};

const contact = () => `
  <section class="back" id="contact" aria-labelledby="contact-h">
    <div class="wrap">
      <div class="back-grid">
        <div>
          <h2 class="h2 big rv" id="contact-h">${c.contact.heading}</h2>
          <p class="lead rv">${c.contact.lead}</p>
          <span class="mail-wrap"><a class="mail rv" href="mailto:${c.site.email}">${c.site.email} ${icon("out")}</a>${dd.arrow("mail-arrow")}</span>
          ${contactLinks(root)}
        </div>
        ${seal(img(root, "me-seated", [300, 520], "", "110px", { cls: "sitter" }))}
      </div>
      ${footer()}
    </div>
  </section>`;

export const jsonld = () => `<script type="application/ld+json">
${JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tejas Garg",
  url: c.site.url,
  image: c.site.url + "assets/img/window-900.webp",
  email: "mailto:" + c.site.email,
  jobTitle: "Economics and Finance student",
  affiliation: { "@type": "CollegeOrUniversity", name: "Shiv Nadar University" },
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  award: "Student of the Year 2026, All-Round Achievement, Shiv Nadar University",
  knowsAbout: ["Investment banking", "Valuation", "Financial modelling", "Equity research", "Factor investing"],
  sameAs: [c.site.linkedin, c.site.github],
}, null, 1)}
</script>
`;

export const home = () => [cover(), about(), numbers(), experience(), leadership(), work(), achievements(), fineprint(), exploring(), outside(), contact()].join("\n");
