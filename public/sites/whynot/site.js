/* WhyNot Interior Design: the only script on the page (~2 KB).
   1) Swaps the hero poster for the looping video once the page has loaded.
   2) Lightbox for the makeover renders and the book spreads. */
(function () {
  "use strict";
  var mq = function (q) { return window.matchMedia && window.matchMedia(q).matches; };

  // 1. Hero video, loaded after the page so it never delays the first paint.
  var hero = document.querySelector("[data-hero-video]");
  function startVideo() {
    if (!hero || mq("(prefers-reduced-motion: reduce)")) return;
    var c = navigator.connection;
    if (c && (c.saveData || /2g/.test(c.effectiveType || ""))) return;
    var img = hero.querySelector("img");
    var v = document.createElement("video");
    v.className = img.className;
    v.muted = true; v.autoplay = true; v.loop = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.preload = "auto";
    v.poster = img.currentSrc || img.src;
    v.setAttribute("aria-label", img.alt);
    var srcs = mq("(max-width: 600px)")
      ? [[hero.dataset.mobile, "video/mp4"]]
      : [[hero.dataset.webm, "video/webm"], [hero.dataset.mp4, "video/mp4"]];
    srcs.forEach(function (s) { var e = document.createElement("source"); e.src = s[0]; e.type = s[1]; v.appendChild(e); });
    // Keep the poster image until the first video frame is ready: no flash, no layout shift.
    v.addEventListener("loadeddata", function () { img.parentNode.replaceWith(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); }, { once: true });
    v.load();
  }
  function whenIdle(fn) { if ("requestIdleCallback" in window) requestIdleCallback(fn, { timeout: 3000 }); else setTimeout(fn, 1500); }
  if (document.readyState === "complete") whenIdle(startVideo);
  else window.addEventListener("load", function () { whenIdle(startVideo); }, { once: true });

  // 2. Floating contact bar: visible once the hero has scrolled out of view.
  var bar = document.getElementById("floating-contact");
  var heroSection = document.getElementById("top");
  if (bar && heroSection && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      var past = !entries[0].isIntersecting;
      if (past) bar.setAttribute("data-visible", ""); else bar.removeAttribute("data-visible");
    }, { rootMargin: "-80px 0px 0px 0px" }).observe(heroSection);
  } else if (bar) {
    bar.setAttribute("data-visible", "");
  }
  var toTop = bar && bar.querySelector("[data-to-top]");
  if (toTop) toTop.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: mq("(prefers-reduced-motion: reduce)") ? "auto" : "smooth" });
    history.replaceState(null, "", location.pathname + location.search);
    var first = document.querySelector("header a");
    if (first) first.focus({ preventScroll: true });
  });

  // 3. Lightbox
  var dlg = document.getElementById("lightbox");
  var dataEl = document.getElementById("lightbox-data");
  if (!dlg || !dataEl || !dlg.showModal) return;
  var sets = JSON.parse(dataEl.textContent);
  var srcAvif = dlg.querySelector("source");
  var big = dlg.querySelector("img");
  var prev = dlg.querySelector("[data-prev]");
  var next = dlg.querySelector("[data-next]");
  var list = [], index = 0, opener = null, touchX = null;

  function render() {
    var it = list[index];
    srcAvif.srcset = it.avif; big.src = it.webp; big.alt = it.alt;
    prev.hidden = next.hidden = list.length < 2;
  }
  function go(step) { if (list.length < 2) return; index = (index + step + list.length) % list.length; render(); }
  function close() { dlg.close(); }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-lightbox]");
    if (!b) return;
    list = sets[b.dataset.lightbox] || []; index = +b.dataset.index || 0; opener = b;
    if (!list.length) return;
    render(); dlg.showModal();
  });
  dlg.addEventListener("close", function () { if (opener) opener.focus(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.hasAttribute("data-backdrop")) close(); });
  dlg.querySelector("[data-close]").addEventListener("click", close);
  prev.addEventListener("click", function () { go(-1); });
  next.addEventListener("click", function () { go(1); });
  dlg.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
  dlg.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  });
})();
