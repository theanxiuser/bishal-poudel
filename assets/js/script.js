/* ==========================================================
   script.js: theme toggle, top-bar reveal, section rail, copy email
   ========================================================== */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var behavior = reduceMotion ? "auto" : "smooth";

  /* ---------- 1. THEME ---------- */
  var toggles = document.querySelectorAll("[data-theme-toggle]");
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    toggles.forEach(function (b) {
      b.setAttribute("aria-label", "Switch to " + (t === "dark" ? "light" : "dark") + " theme");
    });
  }
  applyTheme(root.getAttribute("data-theme"));
  toggles.forEach(function (b) {
    b.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  });

  /* ---------- 2. STICKY NAME BAR (appears once the hero <h1> is above the viewport) ---------- */
  var bar = document.getElementById("topbar");
  var name = document.getElementById("hero-name");
  function setBar(show) {
    bar.classList.toggle("is-visible", show);
    bar.setAttribute("aria-hidden", show ? "false" : "true");
    bar.querySelectorAll("a, button").forEach(function (el) { el.tabIndex = show ? 0 : -1; });
  }
  new IntersectionObserver(function (entries) {
    var e = entries[0];
    setBar(!e.isIntersecting && e.boundingClientRect.top < 0);
  }, { rootMargin: "-48px 0px 0px 0px", threshold: 0 }).observe(name);

  /* ---------- 3. BACK TO TOP ---------- */
  document.querySelectorAll("[data-top]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: behavior });
      history.replaceState(null, "", "#hero");
    });
  });

  /* ---------- 4. RIGHT RAIL ---------- */
  var rail = document.getElementById("rail");
  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-rail]"));
  var items = {};

  sections.forEach(function (sec) {
    var label = sec.getAttribute("data-rail");
    var a = document.createElement("a");
    a.href = "#" + sec.id;
    a.setAttribute("aria-label", label);
    a.innerHTML = '<span class="rail-label" aria-hidden="true">' + label + '</span>';
    a.addEventListener("click", function (e) {
      e.preventDefault();
      sec.scrollIntoView({ behavior: behavior, block: "start" }); // honours scroll-margin-top
      history.replaceState(null, "", "#" + sec.id);
    });
    rail.appendChild(a);
    items[sec.id] = a;
  });

  var activeId = null;
  function setActive(id) {
    if (id === activeId) return;
    activeId = id;
    Object.keys(items).forEach(function (k) {
      var on = k === id;
      items[k].classList.toggle("is-active", on);
      if (on) items[k].setAttribute("aria-current", "true"); else items[k].removeAttribute("aria-current");
    });
  }

  // Active section = last one whose top has crossed ~35% down the viewport
  var ticking = false;
  function update() {
    ticking = false;
    var line = window.innerHeight * 0.35;
    var current = sections[0].id;
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= line) current = s.id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1].id;
    }
    setActive(current);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();

  /* ---------- 5. COPY EMAIL (keeps the address assembled outside plain HTML) ---------- */
  document.querySelectorAll("[data-copy-user][data-copy-domain], [data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (!text) {
        text = btn.getAttribute("data-copy-user") + "@" + btn.getAttribute("data-copy-domain");
      }
      var original = btn.getAttribute("aria-label");
      function done() {
        btn.classList.add("is-copied");
        btn.setAttribute("aria-label", "Email address copied");
        setTimeout(function () {
          btn.classList.remove("is-copied");
          btn.setAttribute("aria-label", original);
        }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var input = document.createElement("textarea");
        input.value = text;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        try {
          if (document.execCommand("copy")) done();
        } finally {
          document.body.removeChild(input);
        }
      }
    });
  });
})();
