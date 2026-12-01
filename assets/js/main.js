/* Zhigang Yang — homepage interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_KEY = "zy-theme";

  /* ---------------- theme ---------------- */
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
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------------- reading progress + scrollspy ---------------- */
  var progress = document.getElementById("progress");
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("#nav a"));

  function onScroll() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var height = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (height > 0 ? Math.min(100, (scrollTop / height) * 100) : 0) + "%";

    var current = null;
    var probe = scrollTop + 120;
    sections.forEach(function (s) {
      if (s.offsetTop <= probe) current = s.id;
    });

    navLinks.forEach(function (a) {
      a.classList.toggle("is-current", a.getAttribute("href") === "#" + current);
    });
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () { onScroll(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* ---------------- publication filter ---------------- */
  var filters = document.querySelectorAll(".filters .chip");
  var pubs = Array.prototype.slice.call(document.querySelectorAll("#pub-list .pub"));

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-filter");
      filters.forEach(function (b) { b.classList.toggle("is-active", b === btn); });

      var shown = 0;
      pubs.forEach(function (p) {
        var tags = (p.getAttribute("data-tags") || "").split(/\s+/);
        var keep = key === "all" || tags.indexOf(key) !== -1;
        p.classList.toggle("is-hidden", !keep);
        if (keep) shown++;
      });

      var list = document.getElementById("pub-list");
      if (list) list.style.display = shown ? "" : "none";
    });
  });

  /* ---------------- reveal on scroll ---------------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      ".section-head, .prose, .panel, .card, .pub, .patents li, .tl-item, .contact-card"
    );
    targets.forEach(function (el) { el.classList.add("reveal"); });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- footer year ---------------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
