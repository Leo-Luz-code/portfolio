// Runs synchronously in <head> to prevent theme flash.
// Defaults to "dark" to match the midnight obsidian-to-navy palette.
(() => {
  const STORAGE_KEY = "ll-portfolio-theme";
  const root = document.documentElement;

  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Private browsing or blocked storage: keep default dark theme.
  }

  const initial = saved === "light" ? "light" : "dark";
  root.dataset.theme = initial;

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;

    const sync = () => {
      const isDark = root.dataset.theme === "dark";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    };

    sync();

    toggle.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Storage unavailable; keep theme for current view.
      }
      sync();
    });
  });
})();
