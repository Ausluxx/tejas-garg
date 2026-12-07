// "Margin notes": the small drawn layer across the site.
// One system: forest-green line work on the cream pages, cream line work on the
// green covers, yellow only for marks (underlines, arrows, stars). Strokes that
// draw themselves carry pathLength="1" and the class "ink"; the drawing is
// triggered by the same scroll reveal the rest of the page uses (class "rv").
// Every drawing is decoration: aria-hidden, no text a reader needs.

import { readFileSync } from "node:fs";

const r = (n) => Math.round(n * 10) / 10;

// stickers: cut-out pieces from the owner's sticker set, in assets/stickers
const stickerSizes = JSON.parse(readFileSync(new URL("../../assets/stickers/sizes.json", import.meta.url), "utf8"));
/** A decorative sticker that "lands" when its section arrives. */
export const sticker = (root, name, cls = "") => {
  const [w, h] = stickerSizes[name];
  return `<img class="stk stk-${name} rv ${cls}" src="${root}assets/stickers/${name}.webp" width="${w}" height="${h}" alt="" aria-hidden="true" loading="lazy" decoding="async">`;
};
const ink = (d, extra = "", delay = 0) => `<path class="ink${extra ? " " + extra : ""}" pathLength="1"${delay ? ` style="--dly:${delay}s"` : ""} d="${d}"/>`;
const svg = (cls, vb, body, extra = "") => `<svg class="dd ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false"${extra}>${body}</svg>`;

/* ---------- small marks ---------- */

/** A hand-drawn highlighter underline, two passes, stretched to the word above it. */
export const underline = () => svg("dd-under", "0 0 300 24", ink("M4 15C70 8 160 6 296 9", "mark") + ink("M36 20C120 14 196 13 268 15", "mark", 0.25), ' preserveAspectRatio="none"');

/** Three emphasis ticks. */
export const ticks = () => svg("dd-ticks rv", "0 0 60 60", ink("M5.2 30.6L9 8.8", "mark") + ink("M19.3 36.9L33.4 20", "mark", 0.08) + ink("M28.2 49.7L48.9 42.2", "mark", 0.16));

/** A four-point hand-drawn star. */
export const star = (cls = "") => svg(`dd-star rv ${cls}`, "-12 -12 24 24", ink("M0 -10C1 -3 3 -1 10 0C3 1 1 3 0 10C-1 3 -3 1 -10 0C-3 -1 -1 -3 0 -10Z", "mark"));

/** A curved arrow that points down and to the left, at what follows it. */
export const arrow = (cls = "") => svg(`dd-arrow rv ${cls}`, "0 0 120 90", ink("M112 6C116 40 92 70 40 76", "mark") + ink("M54 63L38 76L55 86", "mark", 0.55));

/* ---------- textures ---------- */

/** Topographic rings round a corner: one wavy curve scaled outward. */
export function contours(cls = "") {
  const P = (k, x, y) => `${r(x * k)} ${r(y * k)}`;
  let body = "";
  for (let i = 0; i < 6; i++) {
    const k = 1 + i * 0.34;
    body += ink(`M${P(k, 128, -4)}C${P(k, 122, 30)} ${P(k, 92, 34)} ${P(k, 70, 58)}S${P(k, 26, 92)} ${P(k, -4, 104)}`, "", 0.1 + i * 0.08);
  }
  return svg(`dd-contours ${cls}`, "0 0 300 210", body, ' preserveAspectRatio="xMinYMin meet"');
}

/* ---------- section drawings ---------- */

/** Internship: a pitch-book page with a valuation "football field" (ranges, one price line). */
export function dealDoc() {
  const bars = [[64, 70, 150], [82, 96, 176], [100, 60, 132], [118, 110, 190]];
  return svg("dd-doc rv", "0 0 240 180",
    ink("M20 8H190L220 38V172H20Z") + ink("M190 8V38H220", "", 0.2) +
    ink("M36 28H124M36 40H98", "thin", 0.3) +
    bars.map(([y, a, b], i) => ink(`M36 ${y}H54`, "thin", 0.4 + i * 0.06) + ink(`M${a} ${y}H${b}`, "bar", 0.45 + i * 0.08)).join("") +
    ink("M36 146H204", "thin", 0.5) + ink("M128 52V146", "mark", 0.9));
}

/** Student Council: an institutional portico (pediment, five columns, steps). */
export function portico() {
  const xs = [58, 94, 130, 166, 202];
  const cols = xs.map((x) => `M${x - 6} 60V126M${x + 6} 60V126M${x - 10} 60H${x + 10}M${x - 9} 126H${x + 9}`).join("");
  return svg("dd-portico rv", "0 0 260 160",
    ink("M30 46L130 12L230 46Z") + ink("M130 26a6 6 0 1 0 0.1 0", "", 0.2) +
    ink("M36 46V54H224V46", "", 0.25) + ink(cols, "thin", 0.35) +
    ink("M40 126H220M30 134H230M20 142H240M10 150H250", "", 0.6));
}

/** Student of the Year: a laurel wreath, leaves generated along two curved stems. */
export function laurel() {
  const bez = (p0, p1, p2, p3, t) => {
    const u = 1 - t;
    return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
  };
  const branch = (s) => {
    const p0 = [100 - 6 * s, 186], p1 = [100 - 62 * s, 170], p2 = [100 - 92 * s, 112], p3 = [100 - 62 * s, 30];
    const stem = `M${p0[0]} ${p0[1]}C${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}`;
    let leaves = "";
    for (let i = 1; i <= 9; i++) {
      const t = i / 10, [x, y] = bez(p0, p1, p2, p3, t), [x2, y2] = bez(p0, p1, p2, p3, t + 0.02);
      const ang = Math.atan2(y2 - y, x2 - x), len = 15 - i * 0.6, w = 5.2;
      for (const side of [-1, 1]) {
        const a = ang + side * 0.75 * s * (side === 1 ? 1 : 1) + (side === 1 ? 0 : 0);
        const tx = x + Math.cos(ang - side * 0.9) * len, ty = y + Math.sin(ang - side * 0.9) * len;
        const mx = (x + tx) / 2, my = (y + ty) / 2, nx = -(ty - y) / len * w, ny = (tx - x) / len * w;
        leaves += `M${r(x)} ${r(y)}Q${r(mx + nx)} ${r(my + ny)} ${r(tx)} ${r(ty)}Q${r(mx - nx)} ${r(my - ny)} ${r(x)} ${r(y)}`;
        void a;
      }
    }
    return ink(stem, "", s > 0 ? 0 : 0.1) + ink(leaves, "thin", s > 0 ? 0.3 : 0.4);
  };
  return svg("dd-laurel rv", "0 0 200 200", branch(1) + branch(-1));
}

/** Outside finance: a paper plane at the end of a looping flight path. */
export const plane = () => svg("dd-plane rv", "0 0 320 150",
  ink("M10 132C60 124 92 76 140 92C182 106 172 142 140 134C108 126 150 62 232 54") +
  ink("M236 58L304 26L270 70ZM304 26L262 54L270 70M262 54L254 66", "", 0.9));

/** Outside finance: a pencil and the line it just drew. */
export const pencil = () => svg("dd-pencil rv", "0 0 140 46",
  ink("M30 12H106L124 18L106 24H30ZM38 12V24M44 12V24M118 16L124 18L118 20") + ink("M6 38C30 30 52 42 78 34C96 29 108 36 120 34", "mark", 0.6));

/* ---------- project covers (for the projects without a screenshot) ---------- */

const cover = (body) => `<svg class="dd dd-cover" viewBox="0 0 400 300" aria-hidden="true" focusable="false">${body}</svg>`;

export const covers = {
  // a morning brief: header, text lines, a small chart, one item circled
  "research-terminal": () => cover(
    ink("M40 36H360M40 50H200", "") + ink("M40 82H300M40 98H270M40 114H310M40 130H250", "thin") +
    ink("M40 170H190M40 186H170M40 202H196M40 218H150", "thin") +
    ink("M220 160H360V250H220Z", "") + ink("M232 236L260 214L282 222L308 190L330 198L350 176", "mark") +
    ink("M30 92C30 74 120 70 170 72C230 74 316 76 318 92C320 108 220 112 160 110C90 108 30 108 30 92Z", "mark")),
  // the case's loop: a match makes a card, a friend installs to answer, which makes another match
  matiks: () => cover(
    ink("M110 70h56v56h-56zM129 70v56M147 70v56M110 89h56M110 107h56", "") +
    ink("M262 74h48v60h-48zM272 90h28M272 102h20", "") +
    ink("M204 210a14 14 0 1 0 0.1 0M180 252c4 -20 44 -20 48 0", "") +
    ink("M176 96C200 70 232 70 252 92", "mark") + ink("M244 78L254 92L238 96", "mark") +
    ink("M288 146C286 194 260 222 232 226", "mark") + ink("M248 218L232 226L242 240", "mark") +
    ink("M176 226C130 220 108 184 120 140", "mark") + ink("M108 154L120 140L132 152", "mark") +
    `<text x="186" y="150" class="hand">k → 1</text>`),
  // a spread scored against its rolling band; the fair zone marked
  remitright: () => cover(
    ink("M40 40V250H360", "thin") +
    ink("M40 110C100 96 150 120 210 104C270 90 320 112 360 100", "thin") + ink("M40 190C100 176 150 198 210 184C270 170 320 192 360 180", "thin") +
    ink("M40 150C70 120 90 176 120 140C150 106 170 186 200 150C226 122 244 160 268 146C292 132 318 150 360 132", "") +
    ink("M268 146C292 132 318 150 360 132", "mark") + ink("M356 132a4 4 0 1 0 0.1 0", "mark") +
    ink("M90 262V272M170 262V272M250 262V272M330 262V272", "thin")),
  // a draft note with its sources checked; one claim struck out
  "ai-research-assistant": () => cover(
    ink("M70 30H270L300 60V270H70Z", "") + ink("M270 30V60H300", "thin") +
    ink("M96 82H250M96 110H262M96 138H232M96 166H256M96 194H220M96 222H244", "thin") +
    ink("M270 106L278 114L292 96M270 162L278 170L292 152M270 218L278 226L292 208", "") +
    ink("M90 138H240", "mark") +
    ink("M300 190a40 40 0 1 0 0.1 0M330 222L360 252", "")),
  // a plain-language entry becoming a structured row
  "ai-expense-tracker": () => cover(
    ink("M60 30h120a16 16 0 0 1 16 16v208a16 16 0 0 1 -16 16h-120a16 16 0 0 1 -16 -16v-208a16 16 0 0 1 16 -16zM104 44H136", "") +
    ink("M78 120h84a10 10 0 0 1 10 10v20a10 10 0 0 1 -10 10h-76l-12 10v-40a10 10 0 0 1 4 -10z", "mark") +
    `<text x="90" y="147" class="hand">180 Uber</text>` +
    ink("M206 140C230 130 250 130 270 140", "") + ink("M260 130L272 140L260 150", "") +
    ink("M282 110H372V170H282ZM294 128H330M294 148H318", "") + `<text x="336" y="150" class="hand sm">₹180</text>`),
};
