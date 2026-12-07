// The hand-drawn layer on the cover: contour lines, a grid, emphasis marks,
// a highlighter loop, a sticky note, a small chart, a word list, the campus
// and a stack of books. All decoration (aria-hidden), all inline SVG/HTML so
// it stays sharp at any size and can draw itself in.
//
// Every stroke that animates carries pathLength="1" and the class "ink".

const r = (n) => Math.round(n * 10) / 10;

/** A scalloped tree crown or bush: arcs between points round an ellipse. */
function cloud(cx, cy, rx, ry, n = 9, seed = 1) {
  const pts = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + seed * 0.37;
    const wob = 1 + 0.12 * Math.sin(k * 2.3 + seed);
    pts.push([cx + Math.cos(a) * rx * wob, cy + Math.sin(a) * ry * wob]);
  }
  let d = `M${r(pts[0][0])} ${r(pts[0][1])}`;
  for (let k = 1; k <= n; k++) {
    const [x, y] = pts[k % n], [px, py] = pts[k - 1];
    const rad = Math.hypot(x - px, y - py) * 0.62;
    d += `A${r(rad)} ${r(rad)} 0 0 1 ${r(x)} ${r(y)}`;
  }
  return d + "Z";
}

const lines = (list) => list.map(([x1, y1, x2, y2]) => `M${x1} ${y1}L${x2} ${y2}`).join("");
const range = (a, b, s) => { const o = []; for (let v = a; v <= b + 1e-6; v += s) o.push(r(v)); return o; };

function contours() {
  const paths = [];
  // topographic rings round the top-left corner: one wavy curve, scaled outward
  const P = (k, x, y) => `${r(x * k)} ${r(y * k)}`;
  for (let i = 0; i < 6; i++) {
    const k = 1 + i * 0.34;
    paths.push(`<path class="ink" pathLength="1" style="--t:${(0.2 + i * 0.09).toFixed(2)}s" d="M${P(k, 128, -4)}C${P(k, 122, 30)} ${P(k, 92, 34)} ${P(k, 70, 58)}S${P(k, 26, 92)} ${P(k, -4, 104)}"/>`);
  }
  return `<svg class="art-contours" viewBox="0 0 300 210" preserveAspectRatio="xMinYMin meet">${paths.join("")}</svg>`;
}

function sparks() {
  return `<svg class="art-sparks" viewBox="0 0 60 60"><path class="ink" pathLength="1" d="M5.2 30.6L9 8.8"/><path class="ink" pathLength="1" style="--t:1.38s" d="M19.3 36.9L33.4 20"/><path class="ink" pathLength="1" style="--t:1.46s" d="M28.2 49.7L48.9 42.2"/></svg>`;
}

function swirl() {
  // drawn in the reference's own coordinates; it passes behind the head
  return `<svg class="art-swirl" viewBox="600 260 600 300"><path class="ink" pathLength="1" d="M718 545C650 505 638 410 700 352C760 296 900 278 1030 284C1110 288 1166 310 1158 346C1150 386 1092 416 1040 432"/></svg>`;
}

function grid() {
  return `<div class="art-grid"></div>`;
}

function sticky() {
  const items = ["Analyse", "Build", "Present", "Repeat"];
  return `<div class="art-sticky">
        <span class="tape"></span>
        <ul>${items.map((t, i) => `<li${i === 3 ? ' class="done"' : ""} style="--k:${i}"><i>${i === 3 ? '<svg viewBox="0 0 12 12"><path d="M2.5 6.5l2.4 2.4L10 3"/></svg>' : ""}</i><span>${t}</span></li>`).join("")}</ul>
        <svg class="art-arrow" viewBox="0 0 48 44"><path class="ink" pathLength="1" d="M3 41C9 28 20 15 40 9"/><path class="ink" pathLength="1" style="--t:1.9s" d="M30 5L41 8.5L35 18"/></svg>
      </div>`;
}

function chart() {
  const grid = lines([...range(10, 170, 16).map((x) => [x, 12, x, 132]), ...range(12, 132, 16).map((y) => [10, y, 170, y])]);
  const data = [[108, 96], [98, 88], [92, 101], [97, 82], [86, 76], [80, 89], [85, 68], [71, 58], [62, 45]];
  const candles = data.map(([o, c], i) => {
    const x = 30 + i * 14, top = Math.min(o, c), h = Math.abs(o - c), up = c < o;
    return `<g class="candle" style="--k:${i}"><path d="M${x} ${top - 6}V${top + h + 6}"/><rect x="${x - 3.5}" y="${top}" width="7" height="${h}"${up ? ' class="up"' : ""}/></g>`;
  }).join("");
  return `<svg class="art-chart" viewBox="0 0 175 137"><path class="grid" d="${grid}"/>${candles}<path class="ink cream" pathLength="1" style="--t:2.1s" d="M142 50L170 12"/><path class="ink cream" pathLength="1" style="--t:2.35s" d="M159 14L170 12L169 23"/></svg>`;
}

function words() {
  const list = ["Finance", "Strategy", "Markets", "Policy", "Impact"];
  return `<div class="art-words"><ul>${list.map((w, i) => `<li style="--k:${i}">${w}</li>`).join("")}</ul>
        <svg class="art-ring" viewBox="0 0 120 50"><path class="ink" pathLength="1" d="M78 5C44 1 7 9 4 25C1 42 50 48 86 42C112 37 121 22 109 11C99 3 74 2 58 5"/></svg>
        <svg class="art-under" viewBox="0 0 120 16"><path class="ink" pathLength="1" d="M3 12C40 6 80 4 117 3"/></svg>
      </div>`;
}

function campus() {
  const g = 165;
  const tall = `M70 ${g}V48H250V${g}M62 48H262M66 42H258V48M66 42V48`;
  const tallWin = lines([...range(85, 235, 15).map((x) => [x, 58, x, 155]), ...[58, 90, 122, 155].map((y) => [78, y, 242, y])]);
  const wing = `M250 ${g}V82H440V${g}M246 82H446M248 76H444V82M248 76V82`;
  const wingWin = lines([...range(262, 428, 14).map((x) => [x, 92, x, 150]), ...[92, 120, 150].map((y) => [256, y, 434, y])]);
  const door = `M298 130H362M304 130V${g}M356 130V${g}M318 140H342V${g}M318 140V${g}`;
  const trunks = `M38 ${g}V126M482 ${g}V118M482 140L469 127M482 132L495 119M562 ${g}V110M562 136L548 120M562 128L577 112`;
  const crowns = [cloud(38, 110, 22, 19, 8, 1), cloud(482, 94, 34, 30, 10, 2), cloud(562, 80, 44, 40, 11, 3), cloud(612, 150, 20, 13, 7, 4), cloud(150, 158, 26, 9, 8, 5), cloud(338, 158, 34, 9, 9, 6)].join("");
  const ground = `M0 ${g}H640M30 ${g + 6}H220M380 ${g + 6}H600`;
  return `<svg class="art-campus" viewBox="0 0 640 175">
        <path class="ink" pathLength="1" style="--t:.5s;--d:1.8s" d="${ground}"/>
        <path class="ink" pathLength="1" style="--t:.7s;--d:2.2s" d="${tall}${wing}${door}"/>
        <path class="ink thin" pathLength="1" style="--t:1.1s;--d:2.4s" d="${tallWin}${wingWin}"/>
        <path class="ink" pathLength="1" style="--t:1s;--d:2.4s" d="${trunks}${crowns}"/>
      </svg>`;
}

function books() {
  const labels = ["Economics", "Finance", "Strategy", "Data"];
  const offs = [18, 6, 14, 4];
  const book = (k) => {
    const x = offs[k], y = 22 + k * 30, w = 140, h = 27;
    const rot = k === 0 ? ` transform="rotate(-4 ${x + w / 2} ${y + h / 2})"` : "";
    return `<g${rot}><path class="ink" pathLength="1" style="--t:${(1.2 + (3 - k) * 0.15).toFixed(2)}s" d="M${x} ${y}H${x + w}V${y + h}H${x}ZM${x + 10} ${y}V${y + h}M${x + w - 9} ${y + 7}H${x + w - 2}M${x + w - 9} ${y + 13.5}H${x + w - 2}M${x + w - 9} ${y + 20}H${x + w - 2}"/><text x="${x + 18}" y="${y + 19}">${labels[k]}</text></g>`;
  };
  const mug = `M165 80V128Q165 142 179 142H206Q220 142 220 128V80ZM170 89H215M220 92C241 92 241 122 220 122`;
  const steam = `M184 70C176 60 193 53 185 41C180 33 191 27 186 18M200 68C193 58 208 51 201 38`;
  return `<svg class="art-books" viewBox="0 0 250 150">
        ${[3, 2, 1, 0].map(book).join("")}
        <path class="ink" pathLength="1" style="--t:1.5s" d="${mug}"/>
        <path class="ink steam" pathLength="1" style="--t:2.1s" d="${steam}"/>
        <path class="ink" pathLength="1" style="--t:1.1s" d="M0 147H250"/>
      </svg>`;
}

export const coverArt = () => `<div class="art" aria-hidden="true">
      ${contours()}
      ${grid()}
      ${campus()}
      ${books()}
      ${swirl()}
      ${sparks()}
      ${sticky()}
      <div class="art-right">${chart()}${words()}</div>
    </div>`;
