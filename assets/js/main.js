/* Tejas Garg · portfolio V2 · interaction layer.
   Everything here is an enhancement: the pages read and work without it. */
(function () {
  "use strict";
  window.__tg = true; // tells the inline failsafe that scripts are running
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };

  /* ---- navigation: clear over the cover, paper once past it; menu sheet on phones ---- */
  var nav = $("[data-nav]"), burger = $("[data-burger]"), cover = $(".cover"), main = $("#main");
  if (nav && cover && "IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { nav.classList.toggle("on-cover", e[0].isIntersecting); }, { rootMargin: "-72px 0px 0px 0px" }).observe(cover);
  }
  function setMenu(open) {
    nav.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.textContent = open ? "Close" : "Menu";
    root.style.overflow = open ? "hidden" : "";
    if (main) main.inert = open;
  }
  if (nav && burger) {
    burger.addEventListener("click", function () { setMenu(!nav.classList.contains("menu-open")); });
    $$(".menu a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("menu-open")) { setMenu(false); burger.focus(); } });
    window.matchMedia("(min-width: 900px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  /* ---- things arrive once, as they enter the window ---- */
  var rv = $$(".rv");
  $$(".bars").forEach(function (b) { $$(".bar-fill", b).forEach(function (f, i) { f.style.setProperty("--b", i); }); });
  if (!("IntersectionObserver" in window)) {
    rv.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting && en.boundingClientRect.top > 0) return; // still below the window
        en.target.style.setProperty("--i", en.isIntersecting ? Math.min(n++, 5) : 0);
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    rv.forEach(function (el) { io.observe(el); });
  }

  /* ---- the cover portrait prints in through an ordered dither, like a halftone plate ---- */
  var BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
    3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
  function printPortrait(box) {
    var img = $("img", box);
    var done = function () { box.classList.add("inked"); };
    if (!img || reduce) return done();
    var ready = img.complete && img.naturalWidth ? Promise.resolve() : new Promise(function (r) { img.addEventListener("load", r, { once: true }); img.addEventListener("error", r, { once: true }); });
    ready.then(function () {
      if (!img.naturalWidth) return done();
      var w = Math.min(540, img.naturalWidth), h = Math.round(w * img.naturalHeight / img.naturalWidth);
      var off = doc.createElement("canvas"); off.width = w; off.height = h;
      var src;
      try { var o = off.getContext("2d"); o.drawImage(img, 0, 0, w, h); src = o.getImageData(0, 0, w, h); } catch (e) { return done(); }
      var c = doc.createElement("canvas"); c.width = w; c.height = h; c.setAttribute("aria-hidden", "true");
      var ctx = c.getContext("2d"), out = ctx.createImageData(w, h), a = src.data, d = out.data;
      d.set(a);
      for (var k = 3; k < d.length; k += 4) d[k] = 0;
      box.appendChild(c);
      var t0 = performance.now(), DUR = 1150, CELL = 3;
      (function frame(now) {
        var p = Math.min(1, (now - t0) / DUR);
        for (var y = 0; y < h; y++) {
          var level = p * 1.6 - (y / h) * 0.6, by = ((y / CELL) | 0) & 7;
          for (var x = 0; x < w; x++) {
            var i = (y * w + x) * 4 + 3;
            d[i] = level > (BAYER[by * 8 + (((x / CELL) | 0) & 7)] + 0.5) / 64 ? a[i] : 0;
          }
        }
        ctx.putImageData(out, 0, 0);
        if (p < 1) requestAnimationFrame(frame);
        else { done(); setTimeout(function () { c.remove(); }, 320); }
      })(t0);
    });
  }
  var plate = $("[data-print]");
  if (plate) printPortrait(plate);

  /* ---- the back cover's TG: drawn in with a pen when it scrolls into view,
     and drawn again when the pointer rests on it ---- */
  $$(".seal").forEach(function (svg) {
    if (reduce || !("IntersectionObserver" in window)) return; // stays fully drawn
    var g = $(".seal-g", svg), t = $(".seal-t", svg), nib = $(".nib", svg);
    var len = g.getTotalLength(), busy = false;
    var ease = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    var clamp01 = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
    var set = function (p, q) {
      g.style.strokeDashoffset = String(1 - p); t.style.strokeDashoffset = String(1 - q);
      var pt = g.getPointAtLength(len * p); nib.setAttribute("cx", pt.x); nib.setAttribute("cy", pt.y);
    };
    function draw() {
      if (busy) return; busy = true;
      var t0 = performance.now(), A = 1350, B0 = 230, B = 520, END = 1700;
      (function frame(now) {
        var e = now - t0;
        set(ease(clamp01(e / A)), ease(clamp01((e - B0) / B)));
        // the nib shows while the pen moves, then lifts off
        nib.style.opacity = String(e < A ? Math.min(1, e / 120) : Math.max(0, 1 - (e - A) / 260));
        if (e < END) requestAnimationFrame(frame);
        else { nib.style.opacity = "0"; svg.classList.add("stamped"); setTimeout(function () { svg.classList.remove("stamped"); busy = false; }, 520); }
      })(t0);
    }
    if (!svg.getClientRects().length) return; // hidden on phones
    set(0, 0);
    var seen = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { seen.disconnect(); setTimeout(draw, 250); }
    }, { threshold: 0.6 });
    seen.observe(svg);
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      svg.addEventListener("pointerenter", function () { if (!busy) { set(0, 0); draw(); } });
    }
  });

  /* ---- the "tg" sticker covers the photo's cut sleeve; on window shapes where it
     would touch the intro text, it steps aside instead ---- */
  var tgS = $(".stk-tg"), intro = $(".cover-a");
  // the sticker's left outline, row by row (fraction of its width), measured from the image
  var TG_EDGE = [0.119,0.096,0.09,0.09,0.09,0.104,0.188,0.19,0.192,0.192,0.05,0.015,0.002,0.002,0.002,0.01,0.196,0.198,0.198,0.198,0.198,0.198,0.198,0.204,0.21,0.219,0.233,0.252,0.277,0.313,0.492,0.492,0.492,0.492,0.5,0.51,0.525,0.546,0.579,0.633];
  function fitTg() {
    if (!tgS || !intro || getComputedStyle(tgS).display === "none") return;
    var host = tgS.offsetParent; if (!host) return;
    var h = host.getBoundingClientRect();
    var L = h.left + tgS.offsetLeft, T = h.top + tgS.offsetTop, W = tgS.offsetWidth, H = tgS.offsetHeight;
    var lines = [], walk = doc.createTreeWalker(intro, NodeFilter.SHOW_TEXT), n;
    while ((n = walk.nextNode())) { var rg = doc.createRange(); rg.selectNodeContents(n); lines = lines.concat([].slice.call(rg.getClientRects())); }
    var hit = lines.some(function (r) {
      for (var i = 0; i < TG_EDGE.length; i++) {
        var y0 = T + i * H / TG_EDGE.length, y1 = y0 + H / TG_EDGE.length;
        if (y1 > r.top && y0 < r.bottom && r.right + 12 > L + TG_EDGE[i] * W) return true;
      }
      return false;
    });
    tgS.style.visibility = hit ? "hidden" : "";
  }
  fitTg(); window.addEventListener("resize", fitTg);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTg);

  /* ---- copy the email address, with a plain confirmation ---- */
  if (navigator.clipboard && window.isSecureContext) {
    $$("[data-copy]").forEach(function (btn) {
      btn.hidden = false;
      btn.addEventListener("click", function () {
        navigator.clipboard.writeText(btn.getAttribute("data-copy")).then(function () {
          btn.textContent = "Copied"; btn.classList.add("done");
          setTimeout(function () { btn.textContent = "Copy email"; btn.classList.remove("done"); }, 1800);
        });
      });
    });
  }

  /* ---- the desk: photo prints you can pick up and move (mouse and pen only) ---- */
  var desk = $("[data-desk]");
  if (desk && window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 900px)").matches) {
    desk.classList.add("can-drag");
    var top = 3;
    $$(".print", desk).forEach(function (p) {
      var sx = 0, sy = 0, ox = 0, oy = 0, held = false;
      p.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return;
        held = true; sx = e.clientX; sy = e.clientY;
        p.setPointerCapture(e.pointerId); p.classList.add("held"); p.style.zIndex = String(++top);
        var hint = $(".desk-hint", desk); if (hint) hint.style.opacity = "0";
      });
      p.addEventListener("pointermove", function (e) {
        if (!held) return;
        var lim = desk.getBoundingClientRect();
        var dx = Math.max(-lim.width * 0.5, Math.min(lim.width * 0.5, ox + e.clientX - sx));
        var dy = Math.max(-140, Math.min(140, oy + e.clientY - sy));
        p.style.setProperty("--dx", dx + "px"); p.style.setProperty("--dy", dy + "px");
        p._dx = dx; p._dy = dy;
      });
      var drop = function () { if (!held) return; held = false; ox = p._dx || ox; oy = p._dy || oy; p.classList.remove("held"); };
      p.addEventListener("pointerup", drop); p.addEventListener("pointercancel", drop);
    });
  }

  /* ---- projects page: filter the list, and show a preview beside the row in focus ---- */
  var filters = $("[data-filters]"), rows = $("[data-rows]"), preview = $("[data-preview]"), count = $("[data-count]");
  function show(slug) {
    if (!preview) return;
    $$(".pv", preview).forEach(function (pv) { pv.classList.toggle("on", pv.getAttribute("data-for") === slug); });
  }
  if (rows) {
    $$("li", rows).forEach(function (li) {
      var slug = li.getAttribute("data-slug");
      li.addEventListener("pointerenter", function () { show(slug); });
      li.addEventListener("focusin", function () { show(slug); });
    });
  }
  if (filters && rows) {
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]"); if (!btn) return;
      var key = btn.getAttribute("data-filter");
      var apply = function () {
        $$("[data-filter]", filters).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        var shown = [];
        $$("li", rows).forEach(function (li) {
          var on = key === "all" || li.getAttribute("data-group") === key;
          li.hidden = !on; if (on) shown.push(li);
        });
        if (shown[0]) show(shown[0].getAttribute("data-slug"));
        if (count) count.textContent = shown.length + (shown.length === 1 ? " project shown" : " projects shown");
      };
      if (doc.startViewTransition && !reduce) doc.startViewTransition(apply); else apply();
    });
  }
})();
