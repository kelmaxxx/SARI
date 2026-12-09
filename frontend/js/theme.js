// Light/dark theme. Loaded in <head> so the saved theme paints before first render.
(function () {
  "use strict";

  var KEY = "sari.theme";
  var root = document.documentElement;
  var transitionTimer;

  function apply(theme) {
    root.dataset.theme = theme;
  }

  // Crossfade surfaces for one beat while the theme flips. The class keeps
  // the page's own transitions untouched the rest of the time.
  function crossfade() {
    root.classList.add("is-theme-switching");
    clearTimeout(transitionTimer);
    transitionTimer = setTimeout(function () {
      root.classList.remove("is-theme-switching");
    }, 420);
  }

  function saved() {
    try {
      return localStorage.getItem(KEY);
    } catch (err) {
      return null;
    }
  }

  var choice = saved();
  if (choice !== "light" && choice !== "dark") {
    choice = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  apply(choice);

  function paint(button) {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    button.innerHTML =
      '<i data-lucide="' + (next === "light" ? "sun" : "moon") + '" aria-hidden="true"></i>';
    button.setAttribute("aria-label", "Switch to " + next + " mode");
    button.title = "Switch to " + next + " mode";
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function bind() {
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      paint(button);
      button.addEventListener("click", function () {
        var next = root.dataset.theme === "dark" ? "light" : "dark";
        crossfade();
        apply(next);
        try {
          localStorage.setItem(KEY, next);
        } catch (err) {
          // Private mode can refuse storage; the theme still applies for this page.
        }
        document.querySelectorAll("[data-theme-toggle]").forEach(paint);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
