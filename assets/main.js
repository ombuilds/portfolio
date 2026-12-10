/* =========================================================
   Om Ingle — portfolio interactions
   No dependencies.
   ========================================================= */

(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var body = document.body;

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  var applyTheme = function (mode, persist) {
    root.setAttribute("data-theme", mode);
    var dark = mode === "dark";
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
      var label = dark ? "Switch to light theme" : "Switch to dark theme";
      themeBtn.setAttribute("aria-label", label);
      themeBtn.setAttribute("title", label);
    }
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#131312" : "#FBFAF9");
    if (persist) {
      try { localStorage.setItem("om-theme", mode); } catch (e) {}
    }
  };

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light", false);

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
  }

  /* ---------- year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- IST clock ---------- */
  var clock = document.getElementById("clock");
  if (clock) {
    var tick = function () {
      var t = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date());
      clock.textContent = t;
    };
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- intro ---------- */
  var ready = function () {
    body.classList.add("is-ready");
  };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      requestAnimationFrame(ready);
    });
    setTimeout(ready, 900);
  } else {
    window.addEventListener("load", ready);
  }

  /* ---------- nav background ---------- */
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 14);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- scroll spy ---------- */
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll("[data-spy]"));
  var sections = [
    { id: "work", key: "work" },
    { id: "toolkit", key: "work" },
    { id: "story", key: "story" },
    { id: "contact", key: null }
  ].map(function (s) {
    return { key: s.key, el: document.getElementById(s.id) };
  }).filter(function (s) { return s.el; });

  var setSpy = function (key) {
    spyLinks.forEach(function (link) {
      var active = link.getAttribute("data-spy") === key;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  if (spyLinks.length) {
    var spy = function () {
      var line = window.scrollY + window.innerHeight * 0.34;
      var current = null;
      sections.forEach(function (s) {
        if (s.el.offsetTop <= line) current = s.key;
      });
      if (sections.length && line < sections[0].el.offsetTop) current = "work";
      setSpy(current);
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  if (reduce.matches || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    reveals.forEach(function (el) {
      var siblings = Array.prototype.slice
        .call(el.parentElement.children)
        .filter(function (c) { return c.hasAttribute("data-reveal"); });
      var i = siblings.indexOf(el);
      if (i > 0) el.style.transitionDelay = Math.min(i * 70, 280) + "ms";
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });

    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- copy email ---------- */
  var copyBtn = document.querySelector("[data-copy]");
  if (copyBtn) {
    var label = copyBtn.querySelector(".copy-hint");
    var textEl = copyBtn.querySelector(".copy-text");
    var original = label ? label.textContent : "";
    var timer = null;
    var mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

    var selectEmail = function () {
      if (!textEl) return;
      var range = document.createRange();
      range.selectNodeContents(textEl);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    };

    var flash = function (text, ok) {
      copyBtn.classList.toggle("is-copied", ok);
      if (label) label.textContent = text;
      clearTimeout(timer);
      timer = setTimeout(function () {
        copyBtn.classList.remove("is-copied");
        if (label) label.textContent = original;
      }, 2200);
    };

    copyBtn.addEventListener("click", function () {
      var value = copyBtn.getAttribute("data-copy") || "";

      var done = function () { flash("Copied", true); };
      var fail = function () {
        selectEmail();
        flash(mac ? "Press ⌘C" : "Press Ctrl+C", false);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(done).catch(fail);
        return;
      }

      var ta = document.createElement("textarea");
      ta.value = value;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch (err) {
        fail();
      }
      document.body.removeChild(ta);
    });
  }

  /* ---------- pointer glow in hero ---------- */
  var hero = document.querySelector(".hero");
  var fine = window.matchMedia("(pointer: fine)");

  if (hero && fine.matches && !reduce.matches) {
    var queued = false;
    var mx = 0;
    var my = 0;

    var paint = function () {
      queued = false;
      hero.style.setProperty("--mx", mx + "px");
      hero.style.setProperty("--my", my + "px");
    };

    hero.addEventListener("pointermove", function (e) {
      var rect = hero.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      hero.classList.add("is-pointer");
      if (queued) return;
      queued = true;
      requestAnimationFrame(paint);
    });

    hero.addEventListener("pointerleave", function () {
      hero.classList.remove("is-pointer");
    });
  }

  window.__omReady = true;
})();
