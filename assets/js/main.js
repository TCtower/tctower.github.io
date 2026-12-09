/* Small progressive enhancements. The page is fully readable without JS. */
(function () {
  "use strict";

  // Dark mode: the site is light by default. The switch in the header toggles the
  // dark theme and remembers the choice in this browser (the <head> script in
  // _includes/head.html re-applies it before the page is painted).
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    var isDark = function () { return root.getAttribute("data-theme") === "dark"; };
    var setDark = function (dark) {
      if (dark) { root.setAttribute("data-theme", "dark"); } else { root.removeAttribute("data-theme"); }
      themeToggle.setAttribute("aria-pressed", String(dark));
    };
    themeToggle.hidden = false;
    themeToggle.setAttribute("aria-pressed", String(isDark()));
    themeToggle.addEventListener("click", function () {
      var dark = !isDark();
      setDark(dark);
      try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) { /* private mode */ }
    });
    // A page brought back by the Back button is not reloaded, so re-apply the saved choice.
    window.addEventListener("pageshow", function (e) {
      if (!e.persisted) return;
      try { var saved = localStorage.getItem("theme"); if (saved) setDark(saved === "dark"); } catch (err) { /* private mode */ }
    });
  }

  // News: collapse everything after the first few items behind a toggle.
  // All items stay in the HTML, so crawlers and no-JS visitors see the full list.
  var list = document.getElementById("news-list");
  var toggle = document.getElementById("news-toggle");
  if (list && toggle && list.querySelector(".is-extra")) {
    list.classList.add("is-collapsed");
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      var collapsed = list.classList.toggle("is-collapsed");
      toggle.textContent = collapsed ? toggle.dataset.more : toggle.dataset.less;
      toggle.setAttribute("aria-expanded", String(!collapsed));
    });
  }

  // Navigation: highlight the home-page section currently in view.
  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href*="#"]'));
  var targets = [];
  links.forEach(function (link) {
    var id = link.getAttribute("href").split("#")[1];
    var el = id && document.getElementById(id);
    if (el) targets.push({ el: el, link: link });
  });
  if (targets.length && "IntersectionObserver" in window) {
    var visible = {};
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      var current = null;
      targets.forEach(function (t) { if (visible[t.el.id]) current = t; });
      targets.forEach(function (t) { t.link.classList.toggle("is-active", t === current); });
    }, { rootMargin: "-30% 0px -60% 0px" });
    targets.forEach(function (t) { observer.observe(t.el); });
  }
})();
