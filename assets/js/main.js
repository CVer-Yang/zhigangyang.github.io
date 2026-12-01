/* Zhigang Yang — homepage interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------- theme ---------------- */
  var THEME_KEY = "zy-theme";
  var stored = null;
  try { stored = localStorage.getItem(THEME_KEY); } catch (e) { /* private mode */ }
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", stored || (prefersDark ? "dark" : "light"));

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
      themeBtn.setAttribute("aria-label", next === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  /* ---------------- mobile menu ---------------- */
  var menuBtn = document.getElementById("menu-btn");
  var nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------------- progress + scroll spy ---------------- */
  var progress = document.getElementById("progress");
  var sections = [].slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = [].slice.call(document.querySelectorAll("#nav a"));

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";

    var current = null, probe = y + 140;
    sections.forEach(function (s) { if (s.offsetTop <= probe) current = s.id; });
    navLinks.forEach(function (a) {
      a.classList.toggle("is-current", a.getAttribute("href") === "#" + current);
    });
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(function () { onScroll(); ticking = false; });
    }
  }, { passive: true });
  onScroll();

  /* ---------------- rotating headline ---------------- */
  var rotator = document.getElementById("rotator");
  if (rotator) {
    var phrases = [
      "remote sensing vision–language models",
      "captioning for satellite imagery",
      "referring segmentation",
      "cross-modal retrieval",
      "low-light image enhancement"
    ];
    if (reduced) {
      rotator.textContent = phrases[0];
    } else {
      var idx = 0;
      setInterval(function () {
        rotator.classList.add("is-out");
        window.setTimeout(function () {
          idx = (idx + 1) % phrases.length;
          rotator.textContent = phrases[idx];
          rotator.classList.remove("is-out");
        }, 340);
      }, 3600);
    }
  }

  /* ---------------- count-up statistics ---------------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var start = null, dur = 1300;

    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) window.requestAnimationFrame(tick);
    }
    if (reduced) { el.textContent = target + suffix; return; }
    window.requestAnimationFrame(tick);
  }

  var counters = [].slice.call(document.querySelectorAll("[data-count]"));
  if (counters.length && "IntersectionObserver" in window && !reduced) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* ---------------- reveal on scroll ---------------- */
  if ("IntersectionObserver" in window && !reduced) {
    var targets = [].slice.call(document.querySelectorAll(
      ".section-head, .prose, .panel, .card, .pub, .patents li, .tl-item, .contact-card, .photo-wrap, .facts, .ticker"
    ));
    targets.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i % 6, 5) * 55 + "ms";
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });

    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- photo tilt ---------------- */
  var wrap = document.getElementById("photo");
  if (wrap && fine && !reduced) {
    var bounds = null;
    wrap.addEventListener("pointerenter", function () { bounds = wrap.getBoundingClientRect(); });
    wrap.addEventListener("pointermove", function (e) {
      if (!bounds) bounds = wrap.getBoundingClientRect();
      var px = (e.clientX - bounds.left) / bounds.width - 0.5;
      var py = (e.clientY - bounds.top) / bounds.height - 0.5;
      wrap.style.transform = "rotateY(" + (px * 11).toFixed(2) + "deg) rotateX(" +
        (-py * 9).toFixed(2) + "deg) translateZ(0)";
    });
    wrap.addEventListener("pointerleave", function () {
      wrap.style.transform = "";
      bounds = null;
    });
  }

  /* ---------------- spotlight on cards ---------------- */
  if (fine && !reduced) {
    var spots = [].slice.call(document.querySelectorAll(".spotlight"));
    spots.forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left) + "px");
        el.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ---------------- publication filter ---------------- */
  var filters = [].slice.call(document.querySelectorAll(".filters .chip"));
  var pubs = [].slice.call(document.querySelectorAll("#pub-list .pub"));

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-filter");
      filters.forEach(function (b) { b.classList.toggle("is-active", b === btn); });

      pubs.forEach(function (p) {
        var tags = (p.getAttribute("data-tags") || "").split(/\s+/);
        var keep = key === "all" || tags.indexOf(key) !== -1;
        p.classList.toggle("is-hidden", !keep);
      });

      var list = document.getElementById("pub-list");
      if (list) {
        var visible = pubs.filter(function (p) { return !p.classList.contains("is-hidden"); }).length;
        list.style.display = visible ? "" : "none";
      }
    });
  });

  /* ---------------- footer year ---------------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
