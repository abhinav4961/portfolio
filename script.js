/* Static portfolio interactions: sorting, info view, theme, viewport height. */
(function () {
  "use strict";

  var body = document.body;

  /* Keep a CSS-friendly viewport unit for mobile browsers. */
  function setViewportHeight() {
    document.documentElement.style.setProperty("--vh", (window.innerHeight / 100) + "px");
  }
  setViewportHeight();
  window.addEventListener("resize", setViewportHeight);

  /* Remove the no-transition boot class once the page is ready. */
  window.addEventListener("load", function () {
    requestAnimationFrame(function () { body.classList.remove("init"); });
  });

  /* ── theme ─────────────────────────────────────────── */
  var themes = ["mono", "dark", "light"];
  try {
    var savedTheme = localStorage.getItem("akr-theme");
    if (themes.indexOf(savedTheme) !== -1) {
      body.classList.remove("mono", "dark", "light");
      body.classList.add(savedTheme);
    }
  } catch (e) {}

  document.querySelector(".js-theme").addEventListener("click", function () {
    var current = themes.find(function (t) { return body.classList.contains(t); }) || "mono";
    var next = themes[(themes.indexOf(current) + 1) % themes.length];
    body.classList.remove("mono", "dark", "light");
    body.classList.add(next);
    try { localStorage.setItem("akr-theme", next); } catch (e) {}
  });

  /* ── sorting ───────────────────────────────────────── */
  var entries = Array.prototype.slice.call(document.querySelectorAll(".entry"));
  var list = document.getElementById("entries");
  var sortButtons = document.querySelectorAll(".js-sort");

  function sort(mode) {
    entries.slice().sort(function (a, b) {
      if (mode === "az") {
        return a.dataset.title.localeCompare(b.dataset.title);
      }
      return Number(b.dataset.date) - Number(a.dataset.date);
    }).forEach(function (entry) { list.appendChild(entry); });

    sortButtons.forEach(function (button) {
      button.classList.toggle("is-active", button.dataset.sort === mode);
    });
    try { localStorage.setItem("akr-sort", mode); } catch (e) {}
  }

  sortButtons.forEach(function (button) {
    button.addEventListener("click", function () { sort(button.dataset.sort); });
  });

  try {
    var savedSort = localStorage.getItem("akr-sort");
    if (savedSort === "az" || savedSort === "date") sort(savedSort);
  } catch (e) {}

  /* ── info view ─────────────────────────────────────── */
  var infoView = document.getElementById("info-view");

  function showInfo() {
    body.classList.add("is-info");
    infoView.hidden = false;
  }

  function showIndex() {
    body.classList.remove("is-info");
    infoView.hidden = true;
  }

  document.querySelector(".js-info").addEventListener("click", showInfo);
  document.querySelector(".js-close").addEventListener("click", showIndex);
  document.querySelector(".js-home").addEventListener("click", function (event) {
    event.preventDefault();
    showIndex();
    window.scrollTo(0, 0);
  });

  document.querySelectorAll("[data-open-info]").forEach(function (entry) {
    entry.addEventListener("click", function (event) {
      event.preventDefault();
      showInfo();
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && body.classList.contains("is-info")) showIndex();
  });
})();
